import axios from "axios";

const BASE_URL = "http://localhost:8000"; // change if needed

export const completedOrderAndReservationStaff = async (reservationId) => {
  try {
    const response = await axios.delete(
      `${BASE_URL}/api/staff/order/reservation/completed/${reservationId}/`, // Pass ID in URL
      { headers: { "Content-Type": "application/json" } } // No need to send data in DELETE
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to complete reservation."
    );
  }
};
