const BASE_URL = "http://127.0.0.1:8000"; // Django backend URL

export async function registerDishStaff(dishData) {
  try {
    const response = await fetch(`${BASE_URL}/api/staff/dish/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dishData),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("API Error:", data);
      throw new Error(data.error || "Dish registration failed");
    }

    return data;
  } catch (error) {
    console.error("Fetch Error:", error.message);
    throw new Error("Failed to register dish. Please try again.");
  }
}
