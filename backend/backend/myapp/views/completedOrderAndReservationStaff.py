from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import status
from myapp.models import Reservation, ReservationDish, Revenue
from decimal import Decimal
from django.db import transaction
import uuid
from datetime import datetime
import pytz 

@api_view(["DELETE"])
def CompletedOrderAndReservationStaff(request, reservation_id):
    if not reservation_id:
        return Response({"success": False, "message": "Reservation ID is required"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        reservation_uuid = uuid.UUID(reservation_id)

        reservation = Reservation.objects.filter(reservation_id=reservation_uuid).first()
        if not reservation:
            return Response({"success": False, "message": "Reservation not found"}, status=status.HTTP_404_NOT_FOUND)

        reservation_dishes = ReservationDish.objects.filter(reservation_id=reservation_uuid)

        # Calculate total price from the dishes
        total_price = Decimal(0.0)
        for dish in reservation_dishes:
            dish_size = dish.dish_size_id
            total_price += dish_size.dish_price if dish_size else Decimal(0.0)

        restaurant = reservation.restaurant_id  # Assuming this FK exists in your Reservation model

        # Convert to Malaysia Time (MYT, UTC+8)
        malaysia_tz = pytz.timezone('Asia/Kuala_Lumpur')
        now_malaysia_time = datetime.now(malaysia_tz)

        with transaction.atomic():
            # Save to Revenue
            revenue = Revenue(
                restaurant_id=restaurant,
                total_price=total_price,
                created_at=now_malaysia_time 
            )
            revenue.save()

            # Remove related dishes and reservation
            reservation_dishes.delete()
            reservation.delete()

        return Response({"success": True, "message": "Reservation completed and revenue stored"}, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({"success": False, "message": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
