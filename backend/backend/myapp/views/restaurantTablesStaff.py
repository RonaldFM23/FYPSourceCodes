from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import serializers
from myapp.models import Table, Staff, Reservation
import uuid

# Updated Serializer
class TableSerializer(serializers.ModelSerializer):
    id = serializers.UUIDField(source='table_id', read_only=True)
    status = serializers.SerializerMethodField()  # Add status field

    class Meta:
        model = Table
        fields = ['id', 'table_number', 'restaurant_id', 'status']

    def get_status(self, obj):
        """Check if the table is reserved"""
        return "Booked" if Reservation.objects.filter(table_id=obj).exists() else "Unbooked"

# Updated API to Fetch Tables with Reservation Status
@api_view(['GET'])
def DisplayTablesByStaff(request, staff_id):
    try:
        staff_uuid = uuid.UUID(staff_id)
        staff = Staff.objects.get(staff_id=staff_uuid)
    except (ValueError, Staff.DoesNotExist):
        return Response({'error': 'Invalid or missing staff ID'}, status=400)

    restaurant = staff.restaurant_id
    tables = Table.objects.filter(restaurant_id=restaurant)
    
    serializer = TableSerializer(tables, many=True)
    return Response(serializer.data)


# POST: Add a new table via staff's restaurant
@api_view(['POST'])
def AddTablesStaff(request, staff_id):
    try:
        staff_uuid = uuid.UUID(staff_id)
        staff = Staff.objects.get(staff_id=staff_uuid)
    except (ValueError, Staff.DoesNotExist):
        return Response({'error': 'Invalid or missing staff ID'}, status=400)

    restaurant = staff.restaurant_id
    data = request.data.copy()
    data['restaurant_id'] = restaurant.restaurant_id  # Inject restaurant ID

    # Prevent duplicate table numbers
    if Table.objects.filter(
        restaurant_id=restaurant,
        table_number=data.get("table_number")
    ).exists():
        return Response(
            {"error": "Table number already exists for this restaurant"},
            status=400
        )

    serializer = TableSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)
