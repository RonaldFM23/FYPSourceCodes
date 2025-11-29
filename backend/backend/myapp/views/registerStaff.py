import json
import re
import uuid 
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.hashers import make_password
from myapp.models import Staff, Restaurant 

@csrf_exempt
def RegisterStaff(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)  # Load request data

            # Extracting fields from the request
            name = data.get("staff_name", "").strip()
            dob = data.get("staff_date_of_birth", "").strip()
            phone = data.get("staff_telephone_number", "").strip()
            username = data.get("staff_username", "").strip()
            password = data.get("staff_password", "").strip()
            confirm_password = data.get("confirmPassword", "").strip()
            restaurant_id = data.get("restaurant_id", "").strip()

            # Validation checks
            if not all([name, dob, phone, username, password, confirm_password, restaurant_id]):
                return JsonResponse({"error": "All fields are required"}, status=400)

            if not re.match("^[A-Za-z ]+$", name):
                return JsonResponse({"error": "Name must contain only letters"}, status=400)
            
            if not re.match(r"^\d+$", phone):
                return JsonResponse({"error": "Phone number must contain only numbers"}, status=400)
            
            if len(username) < 8:
                return JsonResponse({"error": "Username must be at least 8 characters long"}, status=400)
            
            if Staff.objects.filter(staff_username=username).exists():
                return JsonResponse({"error": "Username already exists"}, status=400)

            if password != confirm_password:
                return JsonResponse({"error": "Passwords do not match"}, status=400)

            if len(password) < 8:
                return JsonResponse({"error": "Password must be at least 8 characters long"}, status=400)
            
            if not re.search(r"[A-Za-z]", password) or not re.search(r"\d", password) or not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
                return JsonResponse({"error": "Password must contain at least one letter, one number, and one special character"}, status=400)

            # ✅ Convert restaurant_id to UUID if the field is a UUIDField
            try:
                restaurant_uuid = uuid.UUID(restaurant_id)  # Convert string to UUID
            except ValueError:
                return JsonResponse({"error": "Invalid restaurant ID format"}, status=400)

            # ✅ Validate if the restaurant_id exists
            restaurant = Restaurant.objects.filter(restaurant_id=restaurant_uuid).first()
            if not restaurant:
                return JsonResponse({"error": "Invalid working restaurant code"}, status=400)

            # SAVE TO DATABASE
            staff = Staff.objects.create(
                staff_name=name,
                staff_date_of_birth=dob,
                staff_telephone_number=phone,
                staff_username=username,
                staff_password=make_password(password),
                restaurant_id=restaurant  # Associate staff with a valid restaurant
            )
            staff.save()

            return JsonResponse({"message": "Registration successful"}, status=201)

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON format"}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Invalid request method"}, status=405)
