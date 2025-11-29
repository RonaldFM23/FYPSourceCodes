import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const displayDishStaff = async () => {
  try {
    const staffId = localStorage.getItem("staff_id");

    if (!staffId) {
      console.error("Staff ID not found in localStorage");
      throw new Error("Staff ID not found in localStorage");
    }

    const response = await axios.get(`${BASE_URL}/api/staff/dish/display/`, {
      params: { staff_id: staffId },
    });

    return response.data.dishes;
  } catch (error) {
    console.error(
      "Error fetching restaurant dishes:",
      error.response?.data || error.message
    );
    throw new Error("Failed to load dishes.");
  }
};
