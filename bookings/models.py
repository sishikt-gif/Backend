
from django.db import models

class Booking(models.Model):
    customer_name = models.CharField(max_length=255)
    service_name = models.CharField(max_length=255)
    booking_date = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=50, default='pending')
