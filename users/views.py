
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def dashboard(request):
    return Response({
        "message": "Client Dashboard API Working",
        "stats": {
            "bookings": 12,
            "active_services": 4
        }
    })
