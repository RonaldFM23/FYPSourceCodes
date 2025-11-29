from django.shortcuts import get_object_or_404
from django.utils.timezone import now
from django.db import transaction
from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import status
from myapp.models import Reservation, ReservationDish, Customer, Restaurant, Table, Dish, DishSize

@api_view(["POST"])
def PlaceOrderAndReservationCustomer(request):
    if request.method == "POST":
        try:
            data = request.data

            # Extract required data
            customer_id = data.get("customer_id")
            restaurant_id = data.get("restaurant_id")
            table_id = data.get("table_id")
            reservation_date_time = data.get("reservation_date_time")
            reservation_number_of_person = data.get("number_of_persons")
            dishes = data.get("dishes", [])  # List of dishes with descriptions

            # Validate required fields
            if not all([customer_id, restaurant_id, table_id, reservation_date_time, reservation_number_of_person]):
                print("All field required")
                return Response({"error": "Missing required fields."}, status=status.HTTP_400_BAD_REQUEST)

            # Convert reservation_date_time to datetime
            try:
                from datetime import datetime
                reservation_date_time = datetime.fromisoformat(reservation_date_time)
            except ValueError:
                return Response({"error": "Invalid datetime format."}, status=status.HTTP_400_BAD_REQUEST)

            # Fetch related objects
            customer = get_object_or_404(Customer, pk=customer_id)
            restaurant = get_object_or_404(Restaurant, pk=restaurant_id)
            table = get_object_or_404(Table, pk=table_id)

            # Validate reservation time
            if not (restaurant.restaurant_starting_time <= reservation_date_time.time() <= restaurant.restaurant_ending_time):
                return Response({"error": "Reservation time is outside restaurant hours."}, status=status.HTTP_400_BAD_REQUEST)
            
             # Validate dishes
            if not dishes:
                return Response({"error": "No order placed. At least one dish is required."}, status=status.HTTP_400_BAD_REQUEST)

            # Store data within a transaction
            with transaction.atomic():
                # Create Reservation
                reservation = Reservation.objects.create(
                    customer_id=customer,
                    restaurant_id=restaurant,
                    reservation_date_time=reservation_date_time,
                    table_id=table,
                    reservation_number_of_person=reservation_number_of_person,
                )

                # Save each dish into ReservationDish
                for dish_data in dishes:
                    dish_id = dish_data.get("dish_id")
                    description = dish_data.get("description", "")

                    # Get dish and its default size
                    dish = get_object_or_404(Dish, pk=dish_id)
                    # Get the first available DishSize entry for this dish
                    dish_size = DishSize.objects.filter(dish_id=dish).first()

                    if not dish_size:
                        return Response({"error": f"Dish {dish_id} has no associated size."}, status=status.HTTP_400_BAD_REQUEST)

                    ReservationDish.objects.create(
                        reservation_id=reservation,
                        dish_size_id=dish_size,
                        reservation_description=description,
                    )

            return Response({"success": True, "message": "Reservation placed successfully."}, status=status.HTTP_201_CREATED)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    return Response({"error": "Method not allowed"}, status=405)
    
 