import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { CartProvider } from "./context/cartContext";
import RegisterCustomer from "./customer/registerCustomer";
import LoginCustomer from "./customer/loginCustomer";
import DashboardCustomer from "./customer/dashboardCustomer";
import DisplayReservationDishCustomer from "./customer/displayReservationDishCustomer";
import RegisterStaff from "./staff/registerStaff";
import LoginStaff from "./staff/loginStaff";
import DashboardStaff from "./staff/dashboardStaff";
import RegisterRestaurant from "./owner/registerRestaurant";
import RegisterOwner from "./owner/registerOwner";
import LoginOwner from "./owner/loginOwner";
import DashboardOwner from "./owner/dashboardOwner";
import RestaurantTableOwner from "./owner/restaurantTableOwner";
import RegisterDishOwner from "./owner/registerDishOwner";
import RestaurantTableCustomer from "./customer/restaurantTableCustomer";
import RegisterDishStaff from "./staff/registerDishStaff";
import DisplayDishOwner from "./owner/displayDishOwner";
import DisplayDishStaff from "./staff/displayDishStaff";
import EditDishOwner from "./owner/editDishOwner";
import EditDishStaff from "./staff/editDishStaff";
import DisplayDishCustomer from "./customer/displayDishCustomer";
import DisplayOrderCustomer from "./customer/displayOrderCustomer";
import DisplayReservationCustomer from "./customer/displayReservationCustomer";
import DisplayOrderAndReservationByTablesOwner from "./owner/displayOrderAndReservationByTablesOwner";
import DisplayOrderAndReservationByTablesStaff from "./staff/displayOrderAndReservationByTablesStaff";
import DisplaySalesAndReportingOwner from "./owner/displaySalesAndReportingOwner";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <CartProvider>
    {" "}
    {/* ✅ Wrap everything with CartProvider */}
    <Router>
      <Routes>
        {/* Default route redirects to customer login */}
        <Route path="/" element={<Navigate to="/customer/login" />} />

        {/* Customer */}
        <Route path="/customer/register" element={<RegisterCustomer />} />
        <Route path="/customer/login" element={<LoginCustomer />} />
        <Route path="/customer/dashboard" element={<DashboardCustomer />} />
        <Route
          path="/customer/restaurant/order"
          element={<DisplayOrderCustomer />}
        />
        <Route
          path="/customer/restaurant/:restaurantId/tables"
          element={<RestaurantTableCustomer />}
        />
        <Route
          path="/customer/dish/display/:restaurantId/:tableId"
          element={<DisplayDishCustomer />}
        />
        <Route
          path="/customer/restaurant/order"
          element={<DisplayOrderCustomer />}
        />
        <Route
          path="/customer/reservation/display"
          element={<DisplayReservationCustomer />}
        />
        <Route
          path="/customer/reservation/dish/:reservationId"
          element={<DisplayReservationDishCustomer />}
        />

        {/* Staff */}
        <Route path="/staff/register" element={<RegisterStaff />} />
        <Route path="/staff/login" element={<LoginStaff />} />
        <Route path="/staff/dashboard" element={<DashboardStaff />} />
        <Route path="/staff/dish/register/" element={<RegisterDishStaff />} />
        <Route path="/staff/dish/display/" element={<DisplayDishStaff />} />
        <Route path="/staff/dish/edit/:dishId" element={<EditDishStaff />} />
        <Route
          path="/staff/order/reservation/display/:tableId"
          element={<DisplayOrderAndReservationByTablesStaff />}
        />

        {/* Owner */}
        <Route path="/owner/register" element={<RegisterOwner />} />
        <Route path="/owner/login" element={<LoginOwner />} />
        <Route path="/owner/dashboard" element={<DashboardOwner />} />
        <Route
          path="/owner/restaurant/register"
          element={<RegisterRestaurant />}
        />
        <Route
          path="/owner/restaurant/:restaurantId/tables"
          element={<RestaurantTableOwner />}
        />
        <Route
          path="/owner/dish/register/:restaurantId"
          element={<RegisterDishOwner />}
        />
        <Route
          path="/owner/dish/display/:restaurantId"
          element={<DisplayDishOwner />}
        />
        <Route path="/owner/dish/edit/:dishId" element={<EditDishOwner />} />
        <Route
          path="/owner/order/reservation/display/:restaurantId/:tableId"
          element={<DisplayOrderAndReservationByTablesOwner />}
        />
        <Route
          path="/owner/sales/reporting/display"
          element={<DisplaySalesAndReportingOwner />}
        />
      </Routes>
    </Router>
  </CartProvider>
);
