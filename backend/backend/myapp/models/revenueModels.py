import uuid
import pytz
from datetime import datetime
from django.db import models
from myapp.models import Restaurant

class Revenue(models.Model):
    revenue_id = models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True)
    restaurant_id = models.ForeignKey(Restaurant, on_delete=models.CASCADE)
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField()