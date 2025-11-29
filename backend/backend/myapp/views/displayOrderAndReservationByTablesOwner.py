import uuid
from rest_framework.decorators import api_view
from rest_framework.response import Response
from myapp.models import Reservation, ReservationDish, DishSize
from rest_framework import serializers

class ReservationSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source='customer_id.customer_name', read_only=True)
    restaurant_name = serializers.CharField(source='restaurant_id.restaurant_name', read_only=True)

    class Meta:
        model = Reservation
        fields = [
            "reservation_id", "customer_name", "restaurant_name",
            "reservation_date_time", "reservation_number_of_person", "table_id"
        ]

class ReservationDishSerializer(serializers.ModelSerializer):
    dish_id = serializers.UUIDField(source="dish_size_id.dish_id.dish_id", read_only=True)
    reservation_id = serializers.UUIDField(source="reservation_id.reservation_id", read_only=True)
    dish_name = serializers.CharField(source="dish_size_id.dish_id.dish_name", read_only=True)
    size_name = serializers.CharField(source="dish_size_id.size_id.size_name", read_only=True)
    dish_price = serializers.SerializerMethodField()

    class Meta:
        model = ReservationDish
        fields = ["dish_id", "reservation_id", "dish_name", "size_name", "dish_price", "reservation_description"]

    def get_dish_price(self, obj):
        return obj.dish_size_id.dish_price if obj.dish_size_id else None


@api_view(['GET'])
def DisplayOrderAndReservationByTablesOwner(request, restaurant_id, table_id):
    try:
        # Convert restaurant_id and table_id to UUID
        restaurantId = uuid.UUID(restaurant_id)
        tableId = uuid.UUID(table_id)

        # Retrieve the most recent reservation for the table
        reservation = Reservation.objects.filter(
            restaurant_id=restaurantId, table_id=tableId
        ).first()  # Fetch latest reservation

        reservation_data = {
            "reservation_id": reservation.reservation_id,
            "customer_name": reservation.customer_id.customer_name,
            "restaurant_name": reservation.restaurant_id.restaurant_name,
            "reservation_date_time": reservation.reservation_date_time,
            "reservation_number_of_person": reservation.reservation_number_of_person,
            "table_number": reservation.table_id.table_number
        }

        # Retrieve dishes using reservation_id
        reservation_dishes = ReservationDish.objects.filter(reservation_id=reservation.reservation_id)
        dish_details = ReservationDishSerializer(reservation_dishes, many=True).data

        return Response({"reservation": reservation_data, "dishes": dish_details})
    
    except ValueError:
        return Response({"error": "Invalid UUID format"}, status=400)
    
    except Reservation.DoesNotExist:
        return Response({"error": "No reservation found for this table"}, status=404)
