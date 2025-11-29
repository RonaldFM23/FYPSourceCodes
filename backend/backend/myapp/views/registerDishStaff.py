import uuid
import json
from decimal import Decimal
from django.http import JsonResponse
from django.views import View
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from myapp.models import Dish, DishSize, Size, Restaurant, Staff

@method_decorator(csrf_exempt, name='dispatch')
class RegisterDishStaff(View):
    def post(self, request, *args, **kwargs):
        try:
            data = json.loads(request.body)

            # Extract fields from request
            dish_name = data.get("dish_name")
            dish_description = data.get("dish_description", "")
            dish_price = data.get("dish_price")
            dish_size_name = data.get("dish_size")
            dish_status = data.get("dish_status", "Available")
            staff_id = data.get("staff_id")

            # Validate required fields
            if not all([dish_name, dish_price, dish_size_name, staff_id, dish_description, dish_status]):
                return JsonResponse({"error": "All fields are required"}, status=400)

            # Validate and convert dish_price to Decimal
            try:
                dish_price = round(Decimal(dish_price), 2)
            except (ValueError, TypeError):
                return JsonResponse({"error": "Invalid dish price format"}, status=400)

            # Retrieve staff and associated restaurant
            try:
                staff = Staff.objects.get(staff_id=uuid.UUID(staff_id))
                restaurant = staff.restaurant_id  # This should already be a Restaurant object
                if not restaurant:
                    return JsonResponse({"error": "Staff does not belong to any restaurant"}, status=400)
            except Staff.DoesNotExist:
                return JsonResponse({"error": "Staff not found"}, status=404)

            # Get the Size instance using size_name
            try:
                size_instance = Size.objects.get(size_name=dish_size_name)
            except Size.DoesNotExist:
                return JsonResponse({"error": "Size not found"}, status=404)

            # Get or create the dish
            dish, created = Dish.objects.get_or_create(
                dish_name=dish_name,
                restaurant_id=restaurant,  # This is a Restaurant object
                defaults={"dish_id": uuid.uuid4(), "dish_description": dish_description, "dish_status": dish_status}
            )

            # Create DishSize entry
            dish_size = DishSize.objects.create(
                dish_size_id=uuid.uuid4(),
                dish_id=dish,  # Pass the Dish instance
                size_id=size_instance,  # Pass the Size instance
                dish_price=dish_price  # Ensure it's stored as Decimal
            )

            return JsonResponse(
                {
                    "message": "Dish and size registered successfully",
                    "dish_id": str(dish.dish_id),
                    "dish_name": dish.dish_name,
                    "dish_price": str(dish_price),
                    "dish_description": dish.dish_description,
                    "dish_size": size_instance.size_name,
                    "dish_status": dish.dish_status,
                },
                status=201,
            )

        except Exception as e:
            print(f"Error: {e}")  # Debugging purposes
            return JsonResponse({"error": str(e)}, status=400)
