from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Screen, Seat


@receiver(post_save, sender=Screen)
def create_seats_for_screen(sender, instance, created, **kwargs):
    if created:
        rows = ['A', 'B', 'C', 'D', 'E']
        seats_per_row = 10

        for row in rows:
            for number in range(1, seats_per_row + 1):
                Seat.objects.create(
                    screen=instance,
                    row=row,
                    number=number
                )