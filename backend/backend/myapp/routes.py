from django.urls import path
from myapp.views.loginCustomer import LoginCustomer
from myapp.views.registerCustomer import RegisterCustomer
from myapp.views.dashboardCustomer import DashboardCustomer
from myapp.views.displayDishCustomer import DisplayDishCustomer
from myapp.views.displayReservationCustomer import DisplayReservationCustomer
from myapp.views.displayReservationDishCustomer import DisplayReservationDishCustomer
from myapp.views.placeOrderAndReservationCustomer import PlaceOrderAndReservationCustomer
from myapp.views.registerOwner import RegisterOwner
from myapp.views.loginOwner import LoginOwner
from myapp.views.dashboardOwner import DashboardOwner
from myapp.views.registerRestaurant import RegisterRestaurant
from myapp.views.registerStaff import RegisterStaff
from myapp.views.loginStaff import LoginStaff
from myapp.views.restaurantTablesOwner import DisplayTablesByOwner, AddTablesOwner
from myapp.views.restaurantTablesStaff import DisplayTablesByStaff, AddTablesStaff
from myapp.views.restaurantTablesCustomer import DisplayTablesByCustomer
from myapp.views.registerDishOwner import RegisterDishOwner
from myapp.views.registerDishStaff import RegisterDishStaff
from myapp.views.displayDishOwner import DisplayDishOwner
from myapp.views.displayDishStaff import DisplayDishStaff
from myapp.views.editDishOwner import EditDishOwner, GetDishOwner
from myapp.views.editDishStaff import EditDishStaff, GetDishStaff
from myapp.views.displayOrderAndReservationByTablesOwner import DisplayOrderAndReservationByTablesOwner
from myapp.views.completedOrderAndReservationOwner import CompletedOrderAndReservationOwner
from myapp.views.displayOrderAndReservationByTablesStaff import DisplayOrderAndReservationByTablesStaff
from myapp.views.completedOrderAndReservationStaff import CompletedOrderAndReservationStaff
from myapp.views.displaySalesAndReportingOwner import DisplaySalesAndReportingOwner

urlpatterns = [
    # For customer
    path('customer/register/', RegisterCustomer, name='RegisterCustomer'),
    path('customer/login/', LoginCustomer, name='LoginCustomer'),
    path('customer/dashboard/', DashboardCustomer.as_view(), name='DashboardCustomer'),
    path('customer/login/', LoginCustomer, name='LoginCustomer'),
    path('customer/tables/display/<str:restaurant_id>/', DisplayTablesByCustomer, name="DisplayTablesByCustomer"),
    path('customer/dish/display/<str:restaurant_id>/', DisplayDishCustomer, name="DisplayDishCustomer"),
    path('customer/order/reservation/place/', PlaceOrderAndReservationCustomer, name="PlaceOrderAndReservationCustomer"),
    path('customer/reservation/display/', DisplayReservationCustomer, name="DisplayReservationCustomer"),
    path('customer/reservation/dish/<str:reservation_id>/', DisplayReservationDishCustomer, name="DisplayReservationDishCustomer"),

    # For staff
    path('staff/register/', RegisterStaff, name='RegisterStaff'),
    path('staff/login/', LoginStaff, name='LoginStaff'),
    path('staff/tables/display/<str:staff_id>/', DisplayTablesByStaff, name="DisplayTablesByStaff"),
    path('staff/tables/add/<str:staff_id>/', AddTablesStaff, name="AddTablesStaff"),
    path('staff/dish/register/', RegisterDishStaff.as_view(), name="RegisterDishStaff"),
    path('staff/dish/display/', DisplayDishStaff, name="DisplayDishStaff"),
    path('staff/dish/edit/<str:dish_id>/', EditDishStaff, name="EditDishStaff"),
    path('staff/dish/get/<str:dish_id>/', GetDishStaff, name="GetDishStaff"),
    path('staff/order/reservation/<str:table_id>/', DisplayOrderAndReservationByTablesStaff, name="DisplayOrderAndReservationByTablesStaff"),
    path('staff/order/reservation/completed/<str:reservation_id>/', CompletedOrderAndReservationStaff, name="CompletedOrderAndReservationStaff"),

    # For owner
    path('owner/register/', RegisterOwner, name='RegisterOwner'),
    path('owner/login/', LoginOwner, name='LoginOwner'),
    path('owner/restaurant/register/', RegisterRestaurant, name='RegisterRestaurant'),
    path('owner/dashboard/', DashboardOwner.as_view(), name='DashboardOwner'),
    path('owner/tables/display/<str:restaurant_id>/', DisplayTablesByOwner, name="DisplayTablesByOwner"),
    path('owner/tables/add/<str:restaurant_id>/', AddTablesOwner, name="AddTablesOwner"),
    path('owner/dish/register/', RegisterDishOwner.as_view(), name="RegisterDishOwner"),
    path('owner/dish/display/<str:restaurant_id>/', DisplayDishOwner, name="DisplayDishOwner"),
    path('owner/dish/edit/<str:dish_id>/', EditDishOwner, name="EditDishOwner"),
    path('owner/dish/get/<str:dish_id>/', GetDishOwner, name="GetDishOwner"),
    path('owner/order/reservation/<str:restaurant_id>/<str:table_id>/', DisplayOrderAndReservationByTablesOwner, name="DisplayOrderAndReservationByTablesOwner"),
    path('owner/order/reservation/completed/', CompletedOrderAndReservationOwner, name="CompletedOrderAndReservationOwner"),
    path('owner/sales/reporting/display/<str:restaurant_id>/<str:period>/', DisplaySalesAndReportingOwner, name="DisplaySalesAndReportingOwner"),
]