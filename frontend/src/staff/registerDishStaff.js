import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import logo from "../assets/r-food-high-resolution-logo.png";
import { registerDishStaff } from "../api/registerDishStaffApi";
import "react-toastify/dist/ReactToastify.css";
import { MDBContainer, MDBCard, MDBCardBody, MDBBtn } from "mdb-react-ui-kit";

// Global Styles
const GlobalStyle = createGlobalStyle`
  body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    background-color: #eff3ea;
  }
`;

// Styled Components
const Header = styled.header`
  background-color: #eb5b00;
  color: white;
  padding: 8px 8px;
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Nav = styled.nav`
  flex-grow: 1;
  display: flex;
  justify-content: flex-end;
`;

const NavList = styled.ul`
  list-style: none;
  display: flex;
  padding: 0;
  margin: 0;
`;

const NavItem = styled.li`
  margin: 0 15px;

  a {
    color: white;
    text-decoration: none;
    font-size: 18px;
    font-weight: bold;

    &:hover {
      color: #d6c0b3;
    }
  }
`;

// Centered Container
const MainContainer = styled(MDBContainer)`
  margin-top: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  background-color: #eff3ea;
`;

// Form Card
const FormCard = styled(MDBCard)`
  background: white;
  padding: 40px;
  border-radius: 10px;
  width: 100%;
  max-width: 600px; /* Adjust max-width */
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-bottom: 20px;
`;

const InputLabel = styled.label`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const FormInput = styled.input`
  height: 50px;
  font-size: 18px;
  padding: 10px;
  width: 96%;
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
  height: 75px;
`;

// Register Button
const RegisterButton = styled(MDBBtn)`
  width: 100%;
  height: 50px;
  padding: 15px;
  background-color: #eb5b00;
  color: white;
  font-size: 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  margin-top: 20px;

  &:hover {
    background-color: #c94a00;
    color: #f7f7f7;
  }
`;

const RegisterDishStaff = () => {
  const [staffId, setStaffId] = useState(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    dish_name: "",
    dish_price: "",
    dish_description: "",
    dish_size: "Small",
    dish_status: "Available",
    staff_id: "", // Will be set after retrieving from localStorage
  });

  useEffect(() => {
    // Get the staffId from localStorage
    const storedStaffId = localStorage.getItem("staff_id");
    if (storedStaffId) {
      setStaffId(storedStaffId);
      setFormData((prevData) => ({
        ...prevData,
        staff_id: storedStaffId, // Assign to form data
      }));
    } else {
      toast.error("Staff ID not found. Please log in again.");
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "dish_price") {
      if (!/^\d*\.?\d{0,2}$/.test(value)) {
        return; // Prevent invalid input
      }
    }

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!formData.staff_id) {
        toast.error("Staff ID is missing. Please log in again.");
        return;
      }

      const response = await registerDishStaff(formData);
      toast.success(response.message, { position: "top-right" });

      setFormData({
        dish_name: "",
        dish_price: "",
        dish_description: "",
        dish_size: "Small",
        dish_status: "Available",
        staff_id: staffId, // Keep staff_id for future submissions
      });

      // Redirect after a short delay
      setTimeout(() => {
        navigate(`/staff/dashboard`);
      }, 2000);
    } catch (error) {
      toast.error(error.message || "Dish registration failed", {
        position: "top-right",
      });
    }
  };

  return (
    <>
      <GlobalStyle />
      <ToastContainer position="top-right" autoClose={3000} />
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavList>
            <NavItem>
              <Link
                to="/staff/dashboard"
                style={{ color: "white", fontSize: "18px", fontWeight: "bold" }}
              >
                Back
              </Link>
            </NavItem>
          </NavList>
        </Nav>
      </Header>

      <MainContainer fluid>
        <FormCard>
          <MDBCardBody>
            <Title>Register New Dish</Title>
            <form onSubmit={handleSubmit}>
              <InputContainer>
                <InputLabel htmlFor="dish_name">Dish Name</InputLabel>
                <FormInput
                  type="text"
                  name="dish_name"
                  value={formData.dish_name}
                  onChange={handleChange}
                  required
                />
              </InputContainer>

              <InputContainer>
                <InputLabel htmlFor="dish_price">Dish Price</InputLabel>
                <FormInput
                  type="number"
                  name="dish_price"
                  value={formData.dish_price}
                  onChange={handleChange}
                  step="0.01"
                  required
                />
              </InputContainer>

              <InputContainer>
                <InputLabel htmlFor="dish_description">
                  Dish Description
                </InputLabel>
                <FormInput
                  type="text"
                  name="dish_description"
                  value={formData.dish_description}
                  onChange={handleChange}
                  required
                />
              </InputContainer>

              <InputContainer>
                <InputLabel htmlFor="dish_size">Dish Size</InputLabel>
                <Select
                  name="dish_size"
                  value={formData.dish_size}
                  onChange={handleChange}
                  required
                >
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </Select>
              </InputContainer>

              <InputContainer>
                <InputLabel htmlFor="dish_status">Dish Status</InputLabel>
                <Select
                  name="dish_status"
                  value={formData.dish_status}
                  onChange={handleChange}
                  required
                >
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                </Select>
              </InputContainer>

              <RegisterButton type="submit">Register</RegisterButton>
            </form>
          </MDBCardBody>
        </FormCard>
      </MainContainer>
    </>
  );
};

export default RegisterDishStaff;
