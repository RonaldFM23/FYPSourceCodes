const BASE_URL = "http://127.0.0.1:8000"; // Django backend URL

export const loginStaff = async (credentials) => {
  try {
    const response = await fetch(`${BASE_URL}/api/staff/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Invalid username or password");
    }

    // Store JWT tokens and staff_id in localStorage
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
    localStorage.setItem("staff_id", data.staff_id);

    console.log("Logged in staff ID:", localStorage.getItem("staff_id"));

    return data;
  } catch (error) {
    throw new Error(error.message || "Something went wrong during login");
  }
};
