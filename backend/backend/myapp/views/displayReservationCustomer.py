from django.http import JsonResponse
from myapp.models import Reservation

def DisplayReservationCustomer(request):
    customer_id = request.GET.get("customer_id")
    
    if not customer_id:
        return JsonResponse({"error": "customer_id is required"}, status=400)

    reservations = (
        Reservation.objects
        .filter(customer_id=customer_id)
        .select_related("customer_id", "restaurant_id", "table_id")
    )

    data = [
        {
            "reservation_id": str(res.reservation_id),
            "customer_name": res.customer_id.customer_name,
            "restaurant_name": res.restaurant_id.restaurant_name,
            "table_number": res.table_id.table_number,
            "reservation_date_time": res.reservation_date_time.isoformat(),
            "number_of_persons": res.reservation_number_of_person,
        }
        for res in reservations
    ]

    return JsonResponse(data, safe=False)
