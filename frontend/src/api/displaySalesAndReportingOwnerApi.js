import axios from "axios";

const BASE_URL = "http://localhost:8000";

// Function to fetch sales data based on restaurantId and period
export const displaySalesAndReportingOwnerApi = async (
  restaurantId,
  period
) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/owner/sales/reporting/display/${restaurantId}/${period}/`
    );
    return response.data; // Return the data from the API
  } catch (err) {
    throw new Error("Failed to fetch sales data."); // Throw an error if it fails
  }
};
