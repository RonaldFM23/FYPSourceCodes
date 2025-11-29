import axios from "axios";

const BASE_URL = "http://localhost:8000";

// Function to retrieve dish details by ID
export const retrieveDishStaff = async (dishId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/staff/dish/get/${dishId}/`
    );
    return response.data;
  } catch (error) {
    console.error(
      "Error retrieving dish:",
      error.response?.data || error.message
    );
    throw new Error(error.response?.data?.message || "Failed to retrieve dish");
  }
};

// Function to update dish details
export const editDishStaff = async (dishId, dishData) => {
  console.log("Sending data to backend:", dishData);
  try {
    const response = await axios.put(
      `${BASE_URL}/api/staff/dish/edit/${dishId}/`,
      dishData
    );
    return response.data;
  } catch (error) {
    console.error(
      "Error updating dish:",
      error.response?.data || error.message
    );
    throw new Error(error.response?.data?.message || "Failed to update dish");
  }
};
