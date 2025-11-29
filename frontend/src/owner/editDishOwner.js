import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { Link } from "react-router-dom";
import logo from "../assets/r-food-high-resolution-logo.png";
import { editDishOwner, retrieveDishOwner } from "../api/editDishOwnerApi";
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

const Nav = styled.div`
  display: flex;
  gap: 5px;
  margin-right: 30px;
  align-items: center;
`;

const NavItem = styled.div`
  a,
  button {
    color: white;
    text-decoration: none;
    font-size: 18px;
    font-weight: bold;
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;

    &:hover {
      color: #d6c0b3;
    }
  }
`;

const MainContainer = styled(MDBContainer)`
  margin-top: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  background-color: #eff3ea;
`;

const FormCard = styled(MDBCard)`
  background: white;
  padding: 40px;
  border-radius: 10px;
  width: 100%;
  max-width: 600px;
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

const SaveButton = styled(MDBBtn)`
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

const EditDishOwner = () => {
  const { restaurantId, dishId } = useParams();
  const restaurant_id = localStorage.getItem("restaurantId");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    dish_name: "",
    dish_price: "",
    dish_description: "",
    dish_size: "Small", // Default value
    dish_status: "Available",
  });

  // Fetch dish details
  useEffect(() => {
    const fetchDishData = async () => {
      try {
        const dishData = await retrieveDishOwner(dishId);

        // Ensure dish_size exists
        setFormData({
          dish_name: dishData.dish_name || "",
          dish_price: dishData.dish_price || "",
          dish_description: dishData.dish_description || "",
          dish_size: dishData.dish_size || "Small", // Ensure a default value
          dish_status: dishData.dish_status || "Available",
        });

        setLoading(false);
      } catch (error) {
        toast.error("Failed to load dish details", { position: "top-right" });
        setLoading(false);
      }
    };

    fetchDishData();
  }, [dishId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(`Updating field: ${name}, Value: ${value}`);

    if (name === "dish_price" && !/^\d*\.?\d{0,2}$/.test(value)) {
      return;
    }

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const updatedData = {
        ...formData,
        dish_size: formData.dish_size || "Small",
      };

      console.log("Sending data to backend:", updatedData);
      const response = await editDishOwner(dishId, updatedData);
      const restaurantId = response.restaurant_id;

      toast.success("Dish updated successfully!", { position: "top-right" });

      setTimeout(() => {
        navigate(`/owner/restaurant/${restaurantId}/tables`);
      }, 2000);
    } catch (error) {
      toast.error(error.message || "Dish update failed", {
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
            <Link
              to={`/owner/dish/display/${restaurant_id}`}
              style={{
                marginLeft: "20px", // tweak as needed
              }}
            >
              Back
            </Link>
          </NavItem>
        </Nav>
      </Header>

      <MainContainer fluid>
        <FormCard>
          <MDBCardBody>
            <Title>Edit Dish</Title>
            <br />
            {loading ? (
              <p>Loading...</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <InputContainer>
                  <InputLabel>Dish Name</InputLabel>
                  <FormInput
                    type="text"
                    name="dish_name"
                    value={formData.dish_name}
                    onChange={handleChange}
                    required
                  />
                </InputContainer>

                <InputContainer>
                  <InputLabel>Dish Price</InputLabel>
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
                  <InputLabel>Dish Description</InputLabel>
                  <FormInput
                    type="text"
                    name="dish_description"
                    value={formData.dish_description}
                    onChange={handleChange}
                    required
                  />
                </InputContainer>

                <InputContainer>
                  <InputLabel>Dish Size</InputLabel>
                  <Select
                    name="dish_size"
                    value={formData.dish_size}
                    onChange={handleChange}
                  >
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </Select>
                </InputContainer>

                <InputContainer>
                  <InputLabel>Dish Status</InputLabel>
                  <Select
                    name="dish_status"
                    value={formData.dish_status}
                    onChange={handleChange}
                  >
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                  </Select>
                </InputContainer>

                <SaveButton type="submit">Edit</SaveButton>
              </form>
            )}
          </MDBCardBody>
        </FormCard>
      </MainContainer>
    </>
  );
};

export default EditDishOwner;
