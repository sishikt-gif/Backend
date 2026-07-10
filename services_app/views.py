
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def service_list(request):
    services = [
        {"id": 1, "title": "Electrician", "price": 499},
        {"id": 2, "title": "AC Repair", "price": 999},
    ]
    return Response(services)
