import uuid
from django.db import models
from .dishModels import Dish
from .sizeModels import Size

class DishSize(models.Model):
    dish_size_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    dish_id = models.ForeignKey(Dish, on_delete=models.CASCADE)
    size_id = models.ForeignKey(Size, on_delete=models.CASCADE)
    dish_price = models.DecimalField(max_digits=6, decimal_places=2)
