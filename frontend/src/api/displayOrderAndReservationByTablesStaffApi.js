import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const displayOrderAndReservationByTablesStaff = async (tableId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/staff/order/reservation/${tableId}/`
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || "An error occurred";
  }
};
