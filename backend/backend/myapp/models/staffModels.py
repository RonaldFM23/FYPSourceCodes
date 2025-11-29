import uuid
from django.db import models
from .restaurantModels import Restaurant
from django.contrib.auth.hashers import make_password

class Staff(models.Model):
    staff_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    staff_name = models.CharField(max_length=50)
    staff_date_of_birth = models.DateField()
    staff_telephone_number = models.CharField(max_length=20)
    staff_username = models.CharField(max_length=20, unique=True)
    staff_password = models.CharField(max_length=128)
    restaurant_id = models.ForeignKey(Restaurant, on_delete=models.CASCADE)

    def save(self, *args, **kwargs):
        if not self.staff_password.startswith('pbkdf2_sha256$'):  # Prevent double hashing
            self.staff_password = make_password(self.staff_password)
        super().save(*args, **kwargs)

    def get_username(self):
        return str(self.staff_id)