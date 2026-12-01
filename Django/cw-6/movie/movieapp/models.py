from django.db import models  # pyright: ignore[reportMissingModuleSource]
# Create your models here.
class Customer(models.Model):
    email = models.CharField(max_length=100)
    password = models.CharField(max_length=50)
