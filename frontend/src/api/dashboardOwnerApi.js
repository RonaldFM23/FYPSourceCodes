import axios from "axios";

const BASE_URL = "http://localhost:8000"; // change if needed

export const dashboardOwnerApi = async (ownerId) => {
  try {
    const response = await axios.get(`${BASE_URL}/api/owner/dashboard/`, {
      params: { owner_id: ownerId },
    });
    return response.data;
  } catch (error) {
    throw error; // Handle in your component
  }
};
