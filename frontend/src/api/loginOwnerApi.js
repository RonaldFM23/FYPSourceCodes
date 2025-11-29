const BASE_URL = "http://127.0.0.1:8000"; // Django backend URL

export const loginOwner = async (credentials) => {
  try {
    const response = await fetch(`${BASE_URL}/api/owner/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    // Store JWT tokens and owner_id in localStorage
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
    localStorage.setItem("owner_id", data.owner_id); // Store owner_id for restaurant registration and I have to send this to the backend if I want to use it

    console.log(localStorage.getItem("owner_id"));

    return data;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
};
