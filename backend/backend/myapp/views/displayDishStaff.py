from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from myapp.models.dishModels import Dish
from myapp.models.dishSizeModels import DishSize
from myapp.models.sizeModels import Size
from myapp.models.restaurantModels import Restaurant
from myapp.models.staffModels import Staff  # Ensure you import the Staff model

def DisplayDishStaff(request):
    try:
        # Get staff_id from query parameters
        staff_id = request.GET.get("staff_id")

        if not staff_id:
            return JsonResponse({"error": "Staff ID is required"}, status=400)

        # Retrieve staff details and their associated restaurant
        staff = get_object_or_404(Staff, pk=staff_id)
        restaurant = get_object_or_404(Restaurant, pk=staff.restaurant_id.pk)  # Get restaurant using staff's restaurant_id

        # Fetch all dishes linked to this restaurant
        dishes = Dish.objects.filter(restaurant_id=restaurant)

        # Fetch all dish sizes & prices related to the restaurant's dishes
        dish_list = []

        for dish in dishes:
            dish_sizes = DishSize.objects.filter(dish_id=dish)
            for dish_size in dish_sizes:
                size = get_object_or_404(Size, pk=dish_size.size_id.pk)  # Fetch size details
                
                dish_list.append({
                    "dish_id": str(dish.dish_id),
                    "dish_name": dish.dish_name,
                    "dish_size": size.size_name,  # Assuming 'size_name' exists in Size model
                    "dish_price": float(dish_size.dish_price),
                })

        return JsonResponse({"dishes": dish_list}, status=200)

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)
