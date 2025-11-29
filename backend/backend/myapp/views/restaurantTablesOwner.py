import uuid
from rest_framework import serializers
from myapp.models import Table, Reservation
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.utils.timezone import now

class TableSerializer(serializers.ModelSerializer):
    id = serializers.UUIDField(source='table_id', read_only=True)
    is_reserved = serializers.SerializerMethodField()  # New field

    class Meta:
        model = Table
        fields = ['id', 'table_number', 'restaurant_id', 'is_reserved']

    def get_is_reserved(self, obj):
        reservations = Reservation.objects.filter(
            table_id=obj, 
            restaurant_id=obj.restaurant_id
        )
        print(f"Checking reservations for Table {obj.table_number}: {reservations}")
        return reservations.exists()
    
@api_view(['GET'])
def DisplayTablesByOwner(request, restaurant_id):
    try:
        restaurant_id = uuid.UUID(restaurant_id)
    except ValueError:
        return Response({'error': 'Invalid UUID'}, status=400)
    
    tables = Table.objects.filter(restaurant_id=restaurant_id)
    serializer = TableSerializer(tables, many=True)
    print(serializer.data)
    return Response(serializer.data)

@api_view(['POST'])
def AddTablesOwner(request, restaurant_id):
    try:
        restaurant_id = uuid.UUID(restaurant_id)
    except ValueError:
        return Response({'error': 'Invalid UUID'}, status=400)
    
    data = request.data.copy()
    data['restaurant_id'] = restaurant_id  

    # Check if table_number already exists for this restaurant
    existing_table = Table.objects.filter(
        restaurant_id=restaurant_id, 
        table_number=data.get("table_number")
    ).exists()

    if existing_table:
        return Response({"error": "Table number already exists for this restaurant"}, status=400)

    serializer = TableSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)