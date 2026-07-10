
from django.urls import path
from .views import booking_dashboard

urlpatterns = [
    path('dashboard/', booking_dashboard),
]
