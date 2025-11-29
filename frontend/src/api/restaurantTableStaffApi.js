const BASE_URL = "http://127.0.0.1:8000";

export const DisplayTablesByStaffId = async (staffId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/staff/tables/display/${staffId}/`
    );
    if (!response.ok) throw new Error("Failed to fetch tables");

    const data = await response.json();
    return data.map((table) => ({
      ...table,
      status: table.status,
    }));
  } catch (error) {
    console.error("Error fetching tables:", error);
    return [];
  }
};

// POST to add a table using staff ID
export const AddTables = async (staffId, tableNumber) => {
  const newTable = {
    table_number: tableNumber,
  };

  try {
    const response = await fetch(
      `${BASE_URL}/api/staff/tables/add/${staffId}/`,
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
