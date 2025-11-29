import React, { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { Link } from "react-router-dom";
import logo from "../assets/r-food-high-resolution-logo.png";
import { registerDishOwner } from "../api/registerDishOwnerApi";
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

// Header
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

const NavItem = styled.div`
  margin-right: 20px;
  font-size: 18px;
  font-weight: bold;

  a {
    color: white;
    text-decoration: none;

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

const RegisterDishOwner = () => {
  const { restaurantId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    dish_name: "",
    dish_price: "",
    dish_description: "",
    dish_size: "Small",
    dish_status: "Available",
    restaurant_id: restaurantId,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "dish_price") {
      // Allow only numbers and a single decimal point
      if (!/^\d*\.?\d{0,2}$/.test(value)) {
        return; // Stop invalid input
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
      const response = await registerDishOwner(formData);
      toast.success(response.message, { position: "top-right" });

      setFormData({
        dish_name: "",
        dish_price: "",
        dish_description: "",
        dish_size: "Small",
        dish_status: "Available",
        restaurant_id: restaurantId,
      });

      // Redirect after a short delay
      setTimeout(() => {
        navigate(`/owner/restaurant/${restaurantId}/tables`);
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
          <NavItem>
            <Link to={`/owner/restaurant/${restaurantId}/tables`}>Back</Link>
          </NavItem>
        </Nav>
      </Header>

      <MainContainer fluid>
        <FormCard>
          <MDBCardBody>
            <Title>Register New Dish</Title>
            <br></br>
            <form onSubmit={handleSubmit}>
              {/* Dish Name */}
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
              <br></br>

              {/* Dish Price */}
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
              <br></br>

              {/* Dish Description */}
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
              <br></br>

              {/* Dish Size */}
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
              <br></br>

              {/* Dish Status */}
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
              <br></br>

              <RegisterButton type="submit">Register</RegisterButton>
            </form>
          </MDBCardBody>
        </FormCard>
      </MainContainer>
    </>
  );
};

export default RegisterDishOwner;
