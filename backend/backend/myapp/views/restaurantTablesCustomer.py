import uuid
from rest_framework import status
from rest_framework import serializers
from myapp.models import Table, Reservation
from rest_framework.decorators import api_view
from rest_framework.response import Response

class TableSerializer(serializers.ModelSerializer):
    id = serializers.UUIDField(source='table_id', read_only=True)  # Add this line

    class Meta:
        model = Table
        fields = ['id', 'table_number', 'restaurant_id']
        extra_kwargs = {
            'restaurant_id': {'write_only': True}
        }

@api_view(['GET'])
def DisplayTablesByCustomer(request, restaurant_id):
    try:
        restaurant_id = uuid.UUID(restaurant_id)
    except ValueError:
        return Response({'error': 'Invalid UUID'}, status=400)
    
    tables = Table.objects.filter(restaurant_id=restaurant_id)

    reservations = Reservation.objects.filter(restaurant_id=restaurant_id)

    # Serialize tables
    table_serializer = TableSerializer(tables, many=True)

    # Serialize reservations
    reserved_table_ids = [str(res.table_id.table_id) for res in reservations]  # Get list of reserved table IDs

    # Append reservation data to response
    response_data = {
        "tables": table_serializer.data,
        "reserved_table_ids": reserved_table_ids
    }

    return Response(response_data)