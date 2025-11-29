import uuid
from django.db import models
from django.contrib.auth.hashers import make_password

class Owner(models.Model):
    owner_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    owner_name = models.CharField(max_length=50)
    owner_date_of_birth = models.DateField()
    owner_telephone_number = models.CharField(max_length=20)
    owner_username = models.CharField(max_length=20, unique=True)
    owner_password = models.CharField(max_length=128)

    def save(self, *args, **kwargs):
        if not self.owner_password.startswith('pbkdf2_sha256$'):  # Prevent double hashing
            self.owner_password = make_password(self.owner_password)
        super().save(*args, **kwargs)

    def get_username(self):  
        return str(self.owner_id)