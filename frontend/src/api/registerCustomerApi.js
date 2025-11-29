const BASE_URL = "http://127.0.0.1:8000"; // Django backend URL

export async function registerCustomer(customerData) {
  try {
    const response = await fetch(`${BASE_URL}/api/customer/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(customerData),
    });

    const data = await response.json(); // Extract JSON data

    if (!response.ok) {
      throw new Error(data.error || "Registration failed");
    }

    return data; // Return success message
  } catch (error) {
    throw new Error(error.message);
  }
}
