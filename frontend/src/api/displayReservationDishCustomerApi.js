import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const displayReservationDishCustomer = async (reservationId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/customer/reservation/dish/${reservationId}/`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching dishes:", error);
    throw error;
  }
};
