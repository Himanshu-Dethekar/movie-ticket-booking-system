from datetime import timedelta

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from django.utils import timezone

from api.models import Booking, Movie, Screen, Seat, Show


class Command(BaseCommand):
    help = "Seed demo data for development (movies, screens, seats, shows)"

    def add_arguments(self, parser):
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Delete existing demo data before seeding",
        )

    def handle(self, *args, **options):
        if options["reset"]:
            Booking.objects.all().delete()
            Show.objects.all().delete()
            Seat.objects.all().delete()
            Screen.objects.all().delete()
            Movie.objects.all().delete()
            User.objects.filter(username__in=["admin", "john_doe"]).delete()

        # Users (optional for viewing; used for login/signup flows)
        User.objects.get_or_create(
            username="admin",
            defaults={"is_staff": True, "is_superuser": True},
        )
        User.objects.get_or_create(username="john_doe", defaults={"is_staff": False})

        # Passwords: for create_user we need it hashed; this keeps seeding simple.
        # If users already exist, we don't overwrite password hashes.
        for username in ["admin", "john_doe"]:
            user = User.objects.get(username=username)
            if not user.password:
                user.set_password("password123")
                user.save(update_fields=["password"])

        # Movies
        movies_data = [
            (
                "Interstellar",
                "A team of explorers travel through a wormhole in search of a new home for humanity.",
                169,
            ),
            ("Inception", "A thief steals corporate secrets through the use of dream-sharing technology.", 148),
            ("The Dark Knight", "Batman faces the Joker, a criminal mastermind who wants to change Gotham forever.", 152),
        ]

        screens = [Screen.objects.get_or_create(name="Screen 1")[0], Screen.objects.get_or_create(name="Screen 2")[0]]

        for title, description, duration in movies_data:
            movie = Movie.objects.get_or_create(
                title=title,
                defaults={"description": description, "duration_minutes": duration},
            )[0]

            # Create a couple of shows per movie
            show_times = [
                timezone.now() + timedelta(days=1, hours=18),
                timezone.now() + timedelta(days=2, hours=20),
            ]
            for idx, show_time in enumerate(show_times):
                screen = screens[idx % len(screens)]
                Show.objects.get_or_create(
                    movie=movie,
                    screen=screen,
                    show_time=show_time,
                )

        # Seats: generate for each screen
        rows = ["A", "B", "C", "D", "E", "F"]
        numbers = range(1, 11)  # 10 seats per row

        for screen in screens:
            for row in rows:
                for number in numbers:
                    Seat.objects.get_or_create(screen=screen, row=row, number=number)

        self.stdout.write(self.style.SUCCESS("Demo data seeded successfully."))

