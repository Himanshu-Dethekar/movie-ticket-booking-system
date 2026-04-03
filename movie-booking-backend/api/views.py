from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.db import transaction
from rest_framework import status
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi

from .models import Movie, Show, Booking, Seat
from .serializers import (
    SignupSerializer,
    MovieSerializer,
    ShowSerializer,
    BookingSerializer,
    SeatSerializer,
    MyTokenObtainPairSerializer,
    UserSerializer
)
from rest_framework_simplejwt.views import TokenObtainPairView

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

# ------------------------------------------------------------
# SWAGGER SCHEMA FOR BOOKING
# ------------------------------------------------------------

seat_request_schema = openapi.Schema(
    type=openapi.TYPE_OBJECT,
    required=['seat_ids'],
    properties={
        'seat_ids': openapi.Schema(
            type=openapi.TYPE_ARRAY,
            items=openapi.Items(type=openapi.TYPE_INTEGER),
            description="List of seat IDs to book"
        )
    }
)

# ------------------------------------------------------------
# SIGNUP
# ------------------------------------------------------------

@api_view(['POST'])
@permission_classes([AllowAny])
def signup(request):
    serializer = SignupSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "User registered successfully"},
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ------------------------------------------------------------
# CURRENT USER GET
# ------------------------------------------------------------

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


# ------------------------------------------------------------
# LIST MOVIES
# ------------------------------------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def list_movies(request):
    movies = Movie.objects.all()
    serializer = MovieSerializer(movies, many=True)
    return Response(serializer.data)


# ------------------------------------------------------------
# SHOWS FOR MOVIE
# ------------------------------------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def movie_detail(request, movie_id):
    movie = get_object_or_404(Movie, id=movie_id)
    serializer = MovieSerializer(movie)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def movie_shows(request, movie_id):
    city = request.GET.get('city')
    shows = Show.objects.filter(movie_id=movie_id)

    if city:
        shows = shows.filter(screen__city__iexact=city)

    serializer = ShowSerializer(shows, many=True)
    return Response(serializer.data)


# ------------------------------------------------------------
# SEATS FOR SHOW
# ------------------------------------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def show_seats(request, show_id):
    show = get_object_or_404(Show, id=show_id)

    seats = Seat.objects.filter(screen=show.screen)

    serializer = SeatSerializer(
        seats,
        many=True,
        context={'show': show}
    )

    return Response(serializer.data)


# ------------------------------------------------------------
# BOOK SEATS
# ------------------------------------------------------------

@swagger_auto_schema(method='post', request_body=seat_request_schema)
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def book_seats(request, id):

    show = get_object_or_404(Show, id=id)
    seat_ids = request.data.get("seat_ids")

    if not seat_ids or not isinstance(seat_ids, list):
        return Response(
            {"error": "seat_ids must be a non-empty list"},
            status=400
        )

    seats = Seat.objects.filter(id__in=seat_ids, screen=show.screen)

    if seats.count() != len(seat_ids):
        return Response(
            {"error": "Invalid seat selection"},
            status=400
        )

    # Check if seat already booked for this show
    for seat in seats:
        already_booked = Booking.objects.filter(
            show=show,
            seats=seat
        ).exists()

        if already_booked:
            return Response(
                {"error": f"Seat {seat.row}{seat.number} already booked"},
                status=400
            )

    booking = Booking.objects.create(
        user=request.user,
        show=show
    )

    booking.seats.set(seats)

    return Response(
        {
            "message": "Booking successful",
            "booking_id": booking.id
        },
        status=201
    )

# ------------------------------------------------------------
# CANCEL BOOKING
# ------------------------------------------------------------

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def cancel_booking(request, id):

    booking = get_object_or_404(Booking, id=id)

    if booking.user != request.user:
        return Response(
            {"error": "Unauthorized"},
            status=status.HTTP_403_FORBIDDEN
        )

    with transaction.atomic():
        # Seat availability is computed via bookings; deleting the booking is enough.
        booking.delete()

    return Response(
        {"message": "Booking cancelled successfully"},
        status=status.HTTP_200_OK
    )


# ------------------------------------------------------------
# MY BOOKINGS
# ------------------------------------------------------------

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_bookings(request):

    bookings = Booking.objects.filter(user=request.user)
    serializer = BookingSerializer(bookings, many=True)

    return Response(serializer.data)