
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def vendor_dashboard(request):
    return Response({
        "vendor_name": "Demo Vendor",
        "earnings": 55000,
        "orders": 32
    })
