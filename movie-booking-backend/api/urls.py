from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views
from .views import show_seats



urlpatterns = [
    # Auth
    path('signup/', views.signup),
    path('login/', TokenObtainPairView.as_view()),
    path('token/refresh/', TokenRefreshView.as_view()),

    # Movies
    path('movies/', views.list_movies),
    path('movies/<int:id>/shows/', views.movie_shows),

    # Seats
    path('shows/<int:show_id>/seats/', views.show_seats),

    # Booking
    path('shows/<int:id>/book/', views.book_seats),
    path('bookings/<int:id>/cancel/', views.cancel_booking),

    # User bookings
    path('my-bookings/', views.my_bookings),
]