from django.db import models
from django.conf import settings
from django.contrib.auth.models import User


# ------------------------------------------------------------
# MOVIE
# ------------------------------------------------------------
class Movie(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    duration_minutes = models.PositiveIntegerField()
    poster = models.URLField(blank=True)
    backdrop = models.URLField(blank=True)
    genre = models.CharField(max_length=100, default="Action/Drama")
    language = models.CharField(max_length=50, default="English")
    rating = models.FloatField(default=0.0)
    votes = models.IntegerField(default=0)
    release_date = models.DateField(null=True, blank=True)
    age_rating = models.CharField(max_length=10, default="UA")

    def __str__(self):
        return self.title


# ------------------------------------------------------------
# SCREEN
# ------------------------------------------------------------
class Screen(models.Model):
    name = models.CharField(max_length=100)
    city = models.CharField(max_length=100, default="Nagpur")

    def __str__(self):
        return f"{self.name} - {self.city}"


# ------------------------------------------------------------
# SEAT
# ------------------------------------------------------------
class Seat(models.Model):
    screen = models.ForeignKey(Screen, on_delete=models.CASCADE, related_name="seats")
    row = models.CharField(max_length=2)
    number = models.PositiveIntegerField()

    class Meta:
        unique_together = ('screen', 'row', 'number')

    def __str__(self):
        return f"{self.row}{self.number}"


# ------------------------------------------------------------
# SHOW
# ------------------------------------------------------------
class Show(models.Model):
    movie = models.ForeignKey(Movie, related_name="shows", on_delete=models.CASCADE)
    screen = models.ForeignKey(Screen, related_name="shows", on_delete=models.CASCADE)
    show_time = models.DateTimeField()

    def __str__(self):
        return f"{self.movie.title} - {self.screen.name} - {self.show_time}"


# ------------------------------------------------------------
# BOOKING
# ------------------------------------------------------------
class Booking(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    show = models.ForeignKey(Show, on_delete=models.CASCADE)
    seats = models.ManyToManyField(Seat)
    booked_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Booking {self.id} by {self.user.username}"