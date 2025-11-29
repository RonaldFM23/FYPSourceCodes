import uuid
from django.db import models

class Size(models.Model):
    size_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    size_name = models.CharField(max_length=100)

