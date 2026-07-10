
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def booking_dashboard(request):
    return Response({
        "total_bookings": 120,
        "pending": 18,
        "completed": 90
    })
