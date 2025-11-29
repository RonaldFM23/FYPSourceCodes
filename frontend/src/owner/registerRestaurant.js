import { useState } from "react";
import styled from "styled-components";
import { registerRestaurant } from "../api/registerRestaurantApi";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import logo from "../assets/r-food-high-resolution-logo.png";
import "react-toastify/dist/ReactToastify.css";
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCard,
  MDBCardBody,
} from "mdb-react-ui-kit";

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

const MainContainer = styled(MDBContainer)`
  margin-top: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  background-color: #eff3ea;
`;

const FormCard = styled(MDBCard)`
  background: white;
  padding: 50px 70px;
  margin-top: 20px;
  margin-bottom: 20px;
  margin-right: 100px;
  border-radius: 10px;
  width: 100%;
  max-width: 900px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  text-align: center;
  font-size: 20px;
  font-weight: bold;
`;

const RowContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 60px;
  margin-bottom: 20px;
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 50%;
`;

const FullWidthContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: 20px;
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
  width: ${(props) => props.width || "100%"};
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const RegisterButton = styled(MDBBtn)`
  width: 500px;
  height: 50px;
  padding: 15px;
  background-color: #eb5b00;
  color: white;
  font-size: 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: #c94a00;
    color: #f7f7f7;
  }
`;

function RegisterRestaurant() {
  const owner_id = localStorage.getItem("owner_id");

  const [formData, setFormData] = useState({
    restaurant_name: "",
    restaurant_start_time: "",
    restaurant_end_time: "",
    restaurant_contact_number: "",
    restaurant_address: "",
    owner_id: owner_id,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { restaurant_start_time, restaurant_end_time } = formData;

    if (!restaurant_start_time || !restaurant_end_time) {
      toast.error("Both start time and end time are required!", {
        position: "top-right",
      });
      return;
    }

    // Convert times to Date objects for comparison
    const startTime = new Date(`1970-01-01T${restaurant_start_time}`);
    const endTime = new Date(`1970-01-01T${restaurant_end_time}`);

    if (startTime >= endTime) {
      toast.error("Ending time must be after starting time!", {
        position: "top-right",
      });
      return;
    }

    try {
      const response = await registerRestaurant(formData);
      toast.success(response.message, { position: "top-right" });
      setTimeout(() => navigate("/owner/dashboard"), 2000);
    } catch (error) {
      toast.error(error.message, { position: "top-right" });
    }
  };

  return (
    <>
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavList>
            <NavItem></NavItem>
            <NavItem></NavItem>
            <NavItem>
              <Link to="/owner/dashboard">Back</Link>
            </NavItem>
          </NavList>
        </Nav>
      </Header>

      <MainContainer fluid>
        <ToastContainer position="top-right" autoClose={3000} />
        <MDBRow>
          <FormCard>
            <MDBCardBody>
              <Title>Restaurant Registration</Title>
              <br></br>

              <form onSubmit={handleSubmit}>
                <RowContainer>
                  <InputContainer style={{ width: "100%" }}>
                    <InputLabel htmlFor="restaurant_name">
                      Restaurant Name
                    </InputLabel>
                    <FormInput
                      id="restaurant_name"
                      name="restaurant_name"
                      type="text"
                      value={formData.restaurant_name}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>
                <br></br>

                <RowContainer>
                  <InputContainer>
                    <InputLabel htmlFor="restaurant_start_time">
                      Starting Time
                    </InputLabel>
                    <FormInput
                      id="restaurant_start_time"
                      name="restaurant_start_time"
                      type="time"
                      step="60"
                      value={formData.restaurant_start_time}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                  <InputContainer>
                    <InputLabel htmlFor="restaurant_end_time">
                      Ending Time
                    </InputLabel>
                    <FormInput
                      id="restaurant_end_time"
                      name="restaurant_end_time"
                      type="time"
                      step="60"
                      value={formData.restaurant_end_time}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>
                <br></br>

                <RowContainer>
                  <InputContainer style={{ width: "100%" }}>
                    <InputLabel htmlFor="restaurant_contact_number">
                      Contact Number
                    </InputLabel>
                    <FormInput
                      id="restaurant_contact_number"
                      name="restaurant_contact_number"
                      type="tel"
                      value={formData.restaurant_contact_number}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>
                <br></br>

                <RowContainer>
                  <InputContainer style={{ width: "100%" }}>
                    <InputLabel htmlFor="restaurant_address">
                      Address
                    </InputLabel>
                    <FormInput
                      id="restaurant_address"
                      name="restaurant_address"
                      type="text"
                      value={formData.restaurant_address}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>
                <br></br>

                <FullWidthContainer>
                  <InputContainer style={{ marginLeft: "90px" }}>
                    <RegisterButton type="submit" style={{ width: "200px" }}>
                      Register
                    </RegisterButton>
                  </InputContainer>
                </FullWidthContainer>
              </form>
            </MDBCardBody>
          </FormCard>
        </MDBRow>
      </MainContainer>
    </>
  );
}

export default RegisterRestaurant;
