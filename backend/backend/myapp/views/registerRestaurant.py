import json
import re
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from myapp.models import Restaurant, Owner


@csrf_exempt
def RegisterRestaurant(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)  # Load request data
            
            # Extract data from request
            name = data.get("restaurant_name", "").strip()
            start_time = data.get("restaurant_start_time", "").strip()
            end_time = data.get("restaurant_end_time", "").strip()
            contact_number = data.get("restaurant_contact_number", "").strip()
            address = data.get("restaurant_address", "").strip()
            owner_id = data.get("owner_id", "").strip()
            
            # Validation checks
            if not all([name, start_time, end_time, contact_number, address, owner_id]):
                return JsonResponse({"error": "All fields are required"}, status=400)

            # Allow restaurant names with letters, numbers, spaces, hyphens, commas, and dots
            if not re.match(r"^(?=.*[A-Za-z0-9])[A-Za-z0-9 ,.-]+$", name):
                return JsonResponse({"error": "Invalid restaurant name"}, status=400)

            # Validate time format (assuming frontend sends HH:MM:SS)
            time_pattern = r"^([01]?[0-9]|2[0-3]):[0-5][0-9]$"
            if not re.match(time_pattern, start_time) or not re.match(time_pattern, end_time):
                return JsonResponse({"error": "Invalid time format. Use HH:MM:SS (24-hour format)"}, status=400)
            
            if not re.match(r"^\d+$", contact_number):
                return JsonResponse({"error": "Contact number must contain only numbers"}, status=400)
            
            owner = Owner.objects.filter(owner_id=owner_id).first()
            if not owner:
                return JsonResponse({"error": "Invalid owner ID"}, status=400)

            # Save restaurant to the database
            Restaurant.objects.create(
                restaurant_name=name,
                restaurant_starting_time=start_time,
                restaurant_ending_time=end_time, 
                restaurant_contact_number=contact_number,
                restaurant_address=address,
                owner_id=owner  # Use correct field name
            )

            return JsonResponse({"message": "Restaurant registered successfully"}, status=201)

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON format"}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Invalid request method"}, status=405)
