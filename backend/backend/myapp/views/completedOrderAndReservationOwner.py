from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import status
from myapp.models import Reservation, ReservationDish, Revenue
from decimal import Decimal
from django.db import transaction
from datetime import datetime
import pytz 
from django.utils.timezone import localtime

@api_view(["DELETE"])
def CompletedOrderAndReservationOwner(request):
    reservation_id = request.data.get("reservation_id")

    if not reservation_id:
        return Response({"success": False, "message": "Reservation ID is required"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        # Retrieve the reservation and associated dishes
        reservation = Reservation.objects.filter(reservation_id=reservation_id).first()
        if not reservation:
            return Response({"success": False, "message": "Reservation not found"}, status=status.HTTP_404_NOT_FOUND)

        # Calculate the total price of the reservation (based on dishes)
        total_price = Decimal(0.0)
        reservation_dishes = ReservationDish.objects.filter(reservation_id=reservation_id)

        for dish in reservation_dishes:
            dish_size = dish.dish_size_id  # This gives you the DishSize instance
            total_price += dish_size.dish_price if dish_size else Decimal(0.0)

        restaurant = reservation.restaurant_id  # Assuming reservation links to a restaurant

        # Convert to Malaysia Time (MYT, UTC+8) using localtime
        now_utc = datetime.now(pytz.utc)  # Get current time in UTC
        now_malaysia_time = localtime(now_utc)  # Converts UTC to MYT

        print("now_malaysia_time : ", now_malaysia_time)

        with transaction.atomic():
            revenue = Revenue(
                restaurant_id=restaurant,
                total_price=total_price,
                created_at=now_malaysia_time  # Store the time in MYT
            )
            revenue.save()

        # Delete the reservation and dishes after storing revenue
        reservation_dishes.delete()
        reservation.delete()

        return Response({"success": True, "message": "Reservation completed and revenue stored"}, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({"success": False, "message": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)