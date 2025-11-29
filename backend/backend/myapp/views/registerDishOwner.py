import uuid
import json
from decimal import Decimal
from django.http import JsonResponse
from django.views import View
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from myapp.models import Dish, DishSize, Size, Restaurant

@method_decorator(csrf_exempt, name='dispatch')
class RegisterDishOwner(View):
    def post(self, request, *args, **kwargs):
        try:
            data = json.loads(request.body)

            # Extract fields from request
            dish_name = data.get("dish_name")
            dish_description = data.get("dish_description", "")
            dish_price = data.get("dish_price")
            dish_size_name = data.get("dish_size")
            dish_status = data.get("dish_status", "Available")
            restaurant_id = data.get("restaurant_id")

            if not dish_name or not dish_price or not dish_size_name or not restaurant_id or not dish_description or not dish_status:
                return JsonResponse({"error": "All fields are required"}, status=400)

            # Validate and convert dish_price to Decimal with two decimal places
            try:
                dish_price = round(Decimal(dish_price), 2)
            except (ValueError, TypeError):
                return JsonResponse({"error": "Invalid dish price format"}, status=400)

            # Check if restaurant exists
            try:
                restaurant = Restaurant.objects.get(restaurant_id=uuid.UUID(restaurant_id))
            except Restaurant.DoesNotExist:
                return JsonResponse({"error": "Restaurant not found"}, status=404)
            
            # Get the Size instance using size_name
            try:
                size_instance = Size.objects.get(size_name=dish_size_name)
            except Size.DoesNotExist:
                return JsonResponse({"error": "Size not found"}, status=404)

            # Get or create the dish
            dish, created = Dish.objects.get_or_create(
                dish_name=dish_name,
                restaurant_id=restaurant,
                defaults={"dish_id": uuid.uuid4(), "dish_description": dish_description, "dish_status": dish_status}
            )

            # Create DishSize entry
            dish_size = DishSize.objects.create(
                dish_size_id=uuid.uuid4(),
                dish_id=dish,  # Corrected: Passing the Dish instance instead of its ID
                size_id=size_instance,  # Passing the Size instance instead of its ID
                dish_price=Decimal(dish_price)  # Ensuring it's stored as a Decimal
            )

            return JsonResponse(
                {
                    "message": "Dish registered successfully",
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
            return JsonResponse({"error": str(e)}, status=400)
