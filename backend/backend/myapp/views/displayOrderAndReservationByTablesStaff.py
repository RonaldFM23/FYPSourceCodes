import uuid
from rest_framework.decorators import api_view
from rest_framework.response import Response
from myapp.models import Reservation, ReservationDish
from rest_framework import serializers

# Serializers
class ReservationSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source='customer_id.customer_name', read_only=True)
    restaurant_name = serializers.CharField(source='restaurant_id.restaurant_name', read_only=True)
    table_number = serializers.CharField(source='table_id.table_number', read_only=True)

    class Meta:
        model = Reservation
        fields = [
            "reservation_id", "customer_name", "restaurant_name",
            "reservation_date_time", "reservation_number_of_person", "table_number"
        ]

class ReservationDishSerializer(serializers.ModelSerializer):
    dish_id = serializers.UUIDField(source="dish_size_id.dish_id.dish_id", read_only=True)
    reservation_id = serializers.UUIDField(source="reservation_id.reservation_id", read_only=True)
    dish_name = serializers.CharField(source='dish_size_id.dish_id.dish_name', read_only=True)
    size_name = serializers.CharField(source='dish_size_id.size_id.size_name', read_only=True)
    dish_price = serializers.SerializerMethodField()

    class Meta:
        model = ReservationDish
        fields = ["dish_id", "reservation_id", "dish_name", "size_name", "dish_price", "reservation_description"]

    def get_dish_price(self, obj):
        return obj.dish_size_id.dish_price if obj.dish_size_id else None

# API View
@api_view(['GET'])
def DisplayOrderAndReservationByTablesStaff(request, table_id):
    try:
        # Convert table_id to UUID
        tableId = uuid.UUID(table_id)

        # Retrieve the reservation for the table
        reservation = Reservation.objects.filter(table_id=tableId).first()

        if not reservation:
            return Response({"error": "No reservation found for this table"}, status=404)

        # Serialize reservation data
        reservation_data = ReservationSerializer(reservation).data

        # Retrieve dishes for this reservation
        reservation_dishes = ReservationDish.objects.filter(reservation_id=reservation.reservation_id)
        dish_details = ReservationDishSerializer(reservation_dishes, many=True).data

        return Response({"success": True, "reservation": reservation_data, "dishes": dish_details})

    except ValueError:
        return Response({"error": "Invalid UUID format"}, status=400)