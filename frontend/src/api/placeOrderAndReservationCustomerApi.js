import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const placeOrderAndReservationCustomer = async (orderData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/api/customer/order/reservation/place/`,
      orderData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error || "An unexpected error occurred.";

    // Log the exact error from the backend
    console.error("Error placing order:", error.response?.data);

    // Return the actual backend error message
    throw new Error(errorMessage);
  }
};
