const BASE_URL = "http://127.0.0.1:8000";

// GET tables by restaurant
export const displayTablesByRestaurantId = async (restaurantId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/customer/tables/display/${restaurantId}/`
    );
    if (!response.ok) throw new Error("Failed to fetch tables");
    return await response.json(); // Now returns { tables, reserved_table_ids }
  } catch (error) {
    console.error("Error fetching tables:", error);
    return { tables: [], reserved_table_ids: [] };
  }
};
