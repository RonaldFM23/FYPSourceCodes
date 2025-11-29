import uuid
from django.db import models
from .ownerModels import Owner

class Restaurant(models.Model):
    restaurant_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    restaurant_name = models.CharField(max_length=255)
    restaurant_starting_time = models.TimeField()
    restaurant_ending_time = models.TimeField()
    restaurant_contact_number = models.CharField(max_length=20)
    restaurant_address = models.TextField()
    owner_id = models.ForeignKey(Owner, on_delete=models.CASCADE)
