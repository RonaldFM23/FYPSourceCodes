import uuid
from django.db import models
from .restaurantModels import Restaurant

class Dish(models.Model):
    dish_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    dish_name = models.CharField(max_length=50)
    dish_description = models.TextField()
    dish_status = models.CharField(max_length=20)
    restaurant_id = models.ForeignKey(Restaurant, on_delete=models.CASCADE)
 