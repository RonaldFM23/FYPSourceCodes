const BASE_URL = "http://127.0.0.1:8000"; // Move this to an env file in production

export const registerRestaurant = async (restaurantData) => {
  const token = localStorage.getItem("access_token");

  if (!token) throw new Error("Authentication required. Please log in.");

  try {
    const response = await fetch(`${BASE_URL}/api/owner/restaurant/register/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(restaurantData),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage =
        data.detail ||
        Object.values(data).flat().join(", ") ||
        "Restaurant registration has failed failed";
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    console.error("Error registering restaurant:", error);

    if (error.name === "TypeError") {
      throw new Error("Network error. Please check your internet connection.");
    }

    throw new Error(error.message || "Something went wrong");
  }
};
