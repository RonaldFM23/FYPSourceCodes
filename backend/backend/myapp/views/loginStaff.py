from django.http import JsonResponse
from django.contrib.auth.hashers import check_password
from myapp.models import Staff
from django.views.decorators.csrf import csrf_exempt
from rest_framework_simplejwt.tokens import RefreshToken
import json
import jwt
from django.conf import settings
from jwt.exceptions import ExpiredSignatureError, InvalidTokenError

@csrf_exempt
def LoginStaff(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            username = data.get("staff_username")
            password = data.get("staff_password")

            # Retrieve staff from the database
            staff = Staff.objects.filter(staff_username=username).first()

            if not staff:
                return JsonResponse({"message": "Staff not found!", "status": "error"}, status=400)

            if not check_password(password, staff.staff_password):
                return JsonResponse({"message": "Invalid password!", "status": "error"}, status=400)

            # ✅ Generate JWT tokens manually (no .for_user())
            refresh = RefreshToken()
            refresh["staff_id"] = str(staff.staff_id)
            refresh["role"] = "staff"

            access_token = str(refresh.access_token)

            # ✅ Decode token payload safely for debugging
            try:
                token_payload = jwt.decode(access_token, settings.SECRET_KEY, algorithms=["HS256"])
                print("Token Payload:", token_payload)
            except ExpiredSignatureError:
                print("Error: Token expired")
            except InvalidTokenError:
                print("Error: Invalid token")

            return JsonResponse({
                "message": "Login successful!",
                "status": "success",
                "access_token": access_token,
                "refresh_token": str(refresh),
                "staff_id": str(staff.get_username()),
            }, status=200)

        except Exception as e:
            print(f"Server error: {e}")
            return JsonResponse({"message": f"Server error: {str(e)}", "status": "error"}, status=500)

    return JsonResponse({"message": "Method Not Allowed", "status": "error"}, status=405)
