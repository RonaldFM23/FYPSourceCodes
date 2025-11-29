import axios from "axios";

const BASE_URL = "http://localhost:8000"; // change if needed

export const dashboardCustomerApi = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/customer/dashboard/`);
    return response.data;
  } catch (error) {
    throw error; // Handle in your component
  }
};
