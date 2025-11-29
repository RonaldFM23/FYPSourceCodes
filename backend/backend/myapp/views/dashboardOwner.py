from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import serializers, status
from myapp.models import Restaurant

class RestaurantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Restaurant
        fields = ['restaurant_id', 'restaurant_name', 'restaurant_starting_time', 'restaurant_ending_time']

        
class DashboardOwner(APIView):
    def get(self, request):
        owner_id = request.query_params.get('owner_id')

        if not owner_id:
            return Response({'error': 'owner_id is required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            restaurants = Restaurant.objects.filter(owner_id=owner_id)
            serializer = RestaurantSerializer(restaurants, many=True)
            return Response(serializer.data)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
