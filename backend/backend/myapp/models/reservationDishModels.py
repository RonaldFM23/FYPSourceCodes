import uuid
from django.db import models
from .reservationModels import Reservation
from .dishSizeModels import DishSize 

class ReservationDish(models.Model):
    reservation_dish_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    reservation_id = models.ForeignKey(Reservation, on_delete=models.CASCADE)
    dish_size_id = models.ForeignKey(DishSize, on_delete=models.CASCADE)
    reservation_description = models.TextField(null=True, blank=True)
