import uuid
from django.db import models
from .restaurantModels import Restaurant

class Table(models.Model):
    table_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    table_number = models.IntegerField()
    restaurant_id = models.ForeignKey(Restaurant, on_delete=models.CASCADE)
    