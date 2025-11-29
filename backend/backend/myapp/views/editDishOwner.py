import json
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from myapp.models.dishModels import Dish
from myapp.models.dishSizeModels import DishSize
from myapp.models.sizeModels import Size

@require_http_methods(["GET"])
def GetDishOwner(request, dish_id):
    try:
        # Fetch the dish by its ID
        dish = get_object_or_404(Dish, pk=dish_id)

        # Fetch the single dish size entry for this dish
        dish_size = DishSize.objects.filter(dish_id=dish).first()  # Get first matching entry

        if not dish_size:
            return JsonResponse({"error": "Dish size not found"}, status=404)

        # Construct response
        dish_details = {
            "dish_id": str(dish.dish_id),
            "dish_name": dish.dish_name,
            "dish_description": dish.dish_description,
            "dish_status": dish.dish_status,
            "size_name": dish_size.size_id.size_name,  # Fetch Size Name in Size model
            "dish_price": float(dish_size.dish_price),  # Get Dish Price
        }

        return JsonResponse(dish_details, status=200)

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)

@csrf_exempt  
@require_http_methods(["PUT"])
def EditDishOwner(request, dish_id):
    try:
        dish = get_object_or_404(Dish, pk=dish_id)

        # Parse request body
        body = json.loads(request.body.decode("utf-8"))

        # Validate required fields
        required_fields = ["dish_name", "dish_price", "dish_description", "dish_size", "dish_status"]
        for field in required_fields:
            if field not in body or not body[field]:
                return JsonResponse({"error": f"{field} is required"}, status=400)

        # Validate dish_price (must be a valid number)
        try:
            dish_price = float(body["dish_price"])
            if dish_price <= 0:
                return JsonResponse({"error": "Dish price must be a positive number"}, status=400)
        except ValueError:
            return JsonResponse({"error": "Invalid dish price format"}, status=400)

        # Validate and retrieve the Size model using size_name
        size = get_object_or_404(Size, size_name=body["dish_size"])

        # Update dish fields
        dish.dish_name = body["dish_name"]
        dish.dish_description = body["dish_description"]
        dish.dish_status = body["dish_status"]
        dish.save()

        # Update DishSize (ensure the dish has one size only)
        dish_size, created = DishSize.objects.get_or_create(dish_id=dish)
        dish_size.dish_price = dish_price
        dish_size.size_id = size  # Ensure size_id is correctly updated
        dish_size.save()

        print("Type of dish.restaurant_id:", type(str(dish.restaurant_id)))

        return JsonResponse({
            "message": "Dish updated successfully!",
            "dish_id": str(dish.dish_id),
            "dish_name": dish.dish_name,
            "dish_description": dish.dish_description,
            "dish_status": dish.dish_status,
            "dish_size": size.size_name,
            "dish_price": dish_price,
            "restaurant_id": str(dish.restaurant_id.restaurant_id)
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON data"}, status=400)
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)
