import axios from "axios";

const BASE_URL = "http://localhost:8000"; // change if needed

export const completedOrderAndReservationOwner = async (reservationId) => {
  try {
    const response = await axios.delete(
      `${BASE_URL}/api/owner/order/reservation/completed/`,
      {
        headers: { "Content-Type": "application/json" }, // Explicitly set the header
        data: { reservation_id: reservationId }, // Pass data correctly
      }
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to complete reservation."
    );
  }
};
