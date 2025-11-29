import axios from "axios";

const BASE_URL = "http://localhost:8000"; // Update if different

export const displayReservationCustomer = async (customerId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/customer/reservation/display/`,
      {
        params: { customer_id: customerId },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
