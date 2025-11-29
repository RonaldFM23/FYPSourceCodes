from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import serializers
from myapp.models import Restaurant

class RestaurantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Restaurant
        fields = ['restaurant_id', 'restaurant_name', 'restaurant_starting_time', 'restaurant_ending_time']

        
class DashboardCustomer(APIView):
    def get(self, request):
        restaurants = Restaurant.objects.all()
        serializer = RestaurantSerializer(restaurants, many=True)
        return Response(serializer.data)