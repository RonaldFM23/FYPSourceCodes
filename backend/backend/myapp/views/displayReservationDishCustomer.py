import uuid
from django.http import JsonResponse
from myapp.models import ReservationDish

def DisplayReservationDishCustomer(request, reservation_id):
    reservationId = uuid.UUID(reservation_id)

    # Get the dish size id to fetch the size id and dish id in dish size model
    dishes = ReservationDish.objects.filter(reservation_id=reservationId).select_related("dish_size_id", "dish_size_id__dish_id", "dish_size_id__size_id")

    data = []
    for dish in dishes:
        dish_size = dish.dish_size_id
        dish_obj = dish_size.dish_id
        size_obj = dish_size.size_id

        data.append({
            "reservation_dish_id": dish.reservation_dish_id,
            "dish_name": dish_obj.dish_name,
            "size_name": size_obj.size_name,
            "dish_price": dish_size.dish_price,
            "reservation_description": dish.reservation_description,
        })

    return JsonResponse(data, safe=False)