from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from myapp.models.dishModels import Dish
from myapp.models.dishSizeModels import DishSize
from myapp.models.sizeModels import Size
from myapp.models.restaurantModels import Restaurant

def DisplayDishCustomer(request, restaurant_id):
    try:
        restaurant = get_object_or_404(Restaurant, pk=restaurant_id)
        dishes = Dish.objects.filter(restaurant_id=restaurant)

        dish_list = []
        for dish in dishes:
            dish_sizes = DishSize.objects.filter(dish_id=dish)
            for dish_size in dish_sizes:
                size = get_object_or_404(Size, pk=dish_size.size_id.pk)  
                
                dish_list.append({
                    "dish_id": str(dish.dish_id),
                    "dish_name": dish.dish_name,
                    "dish_size": size.size_name,
                    "dish_price": float(dish_size.dish_price),
                    "dish_status": dish.dish_status.lower() if isinstance(dish.dish_status, str) else "unavailable"
                })

        return JsonResponse({"dishes": dish_list}, status=200)

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)
