const BASE_URL = "http://127.0.0.1:8000";

// GET tables by restaurant
export const displayTablesByRestaurantId = async (restaurantId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/owner/tables/display/${restaurantId}/`
    );
    if (!response.ok) throw new Error("Failed to fetch tables");
    return await response.json();
  } catch (error) {
    console.error("Error fetching tables:", error);
    return [];
  }
};

// POST to add a table
export const addTable = async (restaurantId, tableNumber) => {
  const newTable = {
    table_number: tableNumber, // Use the user-input value
  };

  try {
    const response = await fetch(
      `${BASE_URL}/api/owner/tables/add/${restaurantId}/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTable),
      }
    );

    if (!response.ok) throw new Error("Failed to add table");

    return await response.json();
  } catch (error) {
    console.error("Error adding table:", error);
    return null;
  }
};
