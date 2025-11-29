import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const displayOrderAndReservationByTablesOwner = async (
  restaurantId,
  tableId
) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/owner/order/reservation/${restaurantId}/${tableId}/`
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || "An error occurred";
  }
};
