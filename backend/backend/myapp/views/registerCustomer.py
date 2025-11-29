import json
import re
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.hashers import make_password
from myapp.models import Customer

@csrf_exempt
def RegisterCustomer(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)  # Load request data
            print("Received Data:", data)  # ✅ Debugging

            # Ensure correct field names from frontend
            name = data.get("customer_name", "").strip()
            dob = data.get("customer_date_of_birth", "").strip()
            phone = data.get("customer_telephone_number", "").strip()
            username = data.get("customer_username", "").strip()
            password = data.get("customer_password", "").strip()
            confirm_password = data.get("confirmPassword", "").strip()

            # Validation checks
            if not name or not dob or not phone or not username or not password or not confirm_password:
                return JsonResponse({"error": "All fields are required"}, status=400)

            if not re.match("^[A-Za-z ]+$", name):
                return JsonResponse({"error": "Name must contain only letters"}, status=400)
            
            if not re.match(r"^\d+$", phone):
                return JsonResponse({"error": "Phone number must contain only numbers"}, status=400)
            
            if len(username) < 8:
                return JsonResponse({"error": "Username must be at least 8 characters long"}, status=400)
            
            if Customer.objects.filter(customer_username=username).exists():
                return JsonResponse({"error": "Username already exists"}, status=400)

            if password != confirm_password:
                return JsonResponse({"error": "Passwords do not match"}, status=400)

            if len(password) < 8:
                return JsonResponse({"error": "Password must be at least 8 characters long"}, status=400)
            
            if not re.search(r"[A-Za-z]", password) or not re.search(r"\d", password) or not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
                return JsonResponse({"error": "Password must contain at least one letter, one number, and one special character"}, status=400)

            # SAVE TO DATABASE
            customer = Customer.objects.create(
                customer_name=name,
                customer_date_of_birth=dob,
                customer_telephone_number=phone,
                customer_username=username,
                customer_password=make_password(password)
            )
            customer.save()

            return JsonResponse({"message": "Registration successful"}, status=201)

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON format"}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Invalid request method"}, status=405)
