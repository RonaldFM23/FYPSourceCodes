import uuid
from django.db import models
from django.contrib.auth.hashers import make_password

class Customer(models.Model):
    customer_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    customer_name = models.CharField(max_length=50)
    customer_date_of_birth = models.DateField()
    customer_telephone_number = models.CharField(max_length=20)
    customer_username = models.CharField(max_length=20, unique=True)
    customer_password = models.CharField(max_length=128)

    def save(self, *args, **kwargs):
        if not self.customer_password.startswith('pbkdf2_sha256$'):  # Prevent double hashing
            self.customer_password = make_password(self.customer_password)
        super().save(*args, **kwargs)

    def get_username(self):
        return str(self.customer_id)