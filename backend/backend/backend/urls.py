from django.contrib import admin
from django.urls import include, path
from myapp.routes import urlpatterns as myapp_urls

urlpatterns = [
    # path('admin/', admin.site.urls),
    path('api/', include(myapp_urls)),  # Include all routes
]
