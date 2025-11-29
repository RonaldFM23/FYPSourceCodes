import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const displayDishCustomer = async (restaurantId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/customer/dish/display/${restaurantId}/`
    );
    return response.data.dishes;
  } catch (error) {
    console.error(
      "Error fetching restaurant dishes:",
      error.response?.data || error.message
    );
    throw new Error("Failed to load dishes.");
  }
};
