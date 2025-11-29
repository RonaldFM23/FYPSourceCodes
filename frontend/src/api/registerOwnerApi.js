const BASE_URL = "http://127.0.0.1:8000"; // Django backend URL

export async function registerOwner(ownerData) {
  try {
    const response = await fetch(`${BASE_URL}/api/owner/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ownerData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Registration failed");
    }

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
}
