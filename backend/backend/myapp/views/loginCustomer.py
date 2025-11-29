from django.http import JsonResponse
from django.contrib.auth.hashers import check_password
from myapp.models import Customer
from django.views.decorators.csrf import csrf_exempt
import json
from rest_framework_simplejwt.tokens import RefreshToken
import json
import jwt
from django.conf import settings
from jwt.exceptions import ExpiredSignatureError, InvalidTokenError

@csrf_exempt
def LoginCustomer(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            username = data.get("customer_username")
            password = data.get("customer_password")

            # Retrieve customer from the database
            customer = Customer.objects.filter(customer_username=username).first()

            if not customer:
                return JsonResponse({"message": "Customer not found!", "status": "error"}, status=400)

            if not check_password(password, customer.customer_password):
                return JsonResponse({"message": "Invalid password!", "status": "error"}, status=400)

            # Generate JWT tokens
            refresh = RefreshToken()
            refresh["customer_id"] = str(customer.customer_id)  # Custom payload
            refresh["role"] = "customer"
            access_token = str(refresh.access_token)

            # ✅ Decode token payload safely for debugging
            try:
                token_payload = jwt.decode(access_token, settings.SECRET_KEY, algorithms=["HS256"])
                print("Token Payload:", token_payload)
            except ExpiredSignatureError:
                print("Error: Token expired")
            except InvalidTokenError:
                print("Error: Invalid token")

            # ✅ Ensure `get_username()` is called properly
            return JsonResponse({
                "message": "Login successful!",
                "status": "success",
                "access_token": access_token,
                "refresh_token": str(refresh),
                "customer_id": str(customer.get_username()),
            }, status=200)

        except Exception as e:
            print(f"Server error: {e}")  # ✅ Print error for debugging
            return JsonResponse({"message": f"Server error: {str(e)}", "status": "error"}, status=500)

    return JsonResponse({"message": "Method Not Allowed", "status": "error"}, status=405)
