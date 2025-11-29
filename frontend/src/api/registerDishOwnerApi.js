const BASE_URL = "http://127.0.0.1:8000"; // Django backend URL

export async function registerDishOwner(dishData) {
  try {
    const response = await fetch(`${BASE_URL}/api/owner/dish/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dishData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Dish failed to be registered");
    }

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
}
