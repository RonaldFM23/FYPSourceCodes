from django.http import JsonResponse
from django.utils.timezone import now, localtime
from collections import defaultdict
from decimal import Decimal
from myapp.models import Revenue, Restaurant
import pytz

def DisplaySalesAndReportingOwner(request, restaurant_id, period):
    if period not in ["daily", "monthly", "yearly"]:
        return JsonResponse({"error": "Invalid period"}, status=400)

    try:
        restaurant = Restaurant.objects.get(restaurant_id=restaurant_id)
    except Restaurant.DoesNotExist:
        return JsonResponse({"error": "Restaurant not found."}, status=404)

    # Get the current time in Malaysia Time (MYT)
    malaysia_tz = pytz.timezone('Asia/Kuala_Lumpur')
    now_date = localtime(now(), timezone=malaysia_tz)

    queryset = Revenue.objects.filter(restaurant_id=restaurant)

    data = defaultdict(Decimal)

    for revenue in queryset:
        # Convert the created_at timestamp of revenue to Malaysia Time (MYT)
        created = localtime(revenue.created_at, timezone=malaysia_tz)

        # Convert created time to 24-hour format for the given period
        if period == "daily" and created.date() == now_date.date():
            key = created.strftime("%H")  # Hour in 24-hour format (0-23)
            data[key] += revenue.total_price

        elif period == "monthly" and created.year == now_date.year and created.month == now_date.month:
            key = created.strftime("%d")  # Day of the month (1-31)
            data[key] += revenue.total_price

        elif period == "yearly" and created.year == now_date.year:
            key = created.strftime("%m")  # Month (01-12)
            data[key] += revenue.total_price

    # Convert Decimals to floats for JSON serialization
    response_data = [{"label": k, "total": float(v)} for k, v in sorted(data.items())]

    return JsonResponse(response_data, safe=False)

