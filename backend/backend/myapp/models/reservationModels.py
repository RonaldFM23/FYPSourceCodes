import uuid
from django.db import models
from .customerModels import Customer
from .restaurantModels import Restaurant
from .tableModels import Table

class Reservation(models.Model):
    reservation_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    customer_id = models.ForeignKey(Customer, on_delete=models.CASCADE)
    restaurant_id = models.ForeignKey(Restaurant, on_delete=models.CASCADE)
    reservation_date_time = models.DateTimeField()
    table_id = models.ForeignKey(Table, on_delete=models.CASCADE)
    reservation_number_of_person = models.IntegerField()