from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth.models import User
from .models import Movie, Show, Seat, Booking

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = {
            'id': self.user.id,
            'username': self.user.username,
            'email': self.user.email,
            'first_name': self.user.first_name,
            'last_name': self.user.last_name,
        }
        return data

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']


class SignupSerializer(serializers.ModelSerializer):
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'last_name', 'password', 'confirm_password']
        extra_kwargs = {
            'password': {'write_only': True},
            'email': {'required': True}
        }

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with that email already exists.")
        return value

    def validate(self, data):
        if data.get('password') != data.get('confirm_password'):
            raise serializers.ValidationError({"password": "Passwords do not match."})
        return data

    def create(self, validated_data):
        validated_data.pop('confirm_password')
        user = User.objects.create_user(**validated_data)
        return user


class MovieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Movie
        fields = '__all__'


class ShowSerializer(serializers.ModelSerializer):
    screen_name = serializers.CharField(source='screen.name', read_only=True)
    city = serializers.CharField(source='screen.city', read_only=True)

    class Meta:
        model = Show
        fields = ['id', 'show_time', 'movie', 'screen', 'screen_name', 'city']


class BookingSerializer(serializers.ModelSerializer):
    movie_title = serializers.CharField(source='show.movie.title', read_only=True)
    screen_name = serializers.CharField(source='show.screen.name', read_only=True)
    city = serializers.CharField(source='show.screen.city', read_only=True)
    show_time = serializers.DateTimeField(source='show.show_time', read_only=True)
    seats_details = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = ['id', 'movie_title', 'screen_name', 'city', 'show_time', 'seats_details', 'booked_at', 'show']

    def get_seats_details(self, obj):
        return [{"id": seat.id, "row": seat.row, "number": seat.number} for seat in obj.seats.all()]

class SeatSerializer(serializers.ModelSerializer):
    is_booked = serializers.SerializerMethodField()

    class Meta:
        model = Seat
        fields = ['id', 'row', 'number', 'is_booked']

    def get_is_booked(self, obj):
        show = self.context.get('show')
        if not show:
            return False

        return Booking.objects.filter(
            show=show,
            seats=obj
        ).exists()