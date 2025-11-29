import { useState } from "react";
import styled from "styled-components";
import { registerOwner } from "../api/registerOwnerApi";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import logo from "../assets/r-food-high-resolution-logo.png";
import { createGlobalStyle } from "styled-components";
import "react-toastify/dist/ReactToastify.css";
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCard,
  MDBCardBody,
} from "mdb-react-ui-kit";

// Styled Components
const GlobalStyle = createGlobalStyle`
  body {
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
  height: 100vh;
  background-color: #eff3ea;
`;

const FormCard = styled(MDBCard)`
  background: white;
  padding: 50px;
  padding-right: 65px;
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

const InputLabel = styled.label`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const FormInput = styled.input`
  height: 50px;
  font-size: 18px;
  padding: 10px;
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const RegisterButton = styled(MDBBtn)`
  width: 923px;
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

function RegisterOwner() {
  const [formData, setFormData] = useState({
    owner_name: "",
    owner_date_of_birth: "",
    owner_telephone_number: "",
    owner_username: "",
    owner_password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.owner_password !== formData.confirmPassword) {
      toast.error("Passwords do not match!", { position: "top-right" });
      return;
    }

    try {
      const response = await registerOwner(formData);
      toast.success(response.message, { position: "top-right" });

      setTimeout(() => navigate("/owner/login"), 2000);
    } catch (error) {
      toast.error(error.message, { position: "top-right" });
    }
  };

  return (
    <>
      <GlobalStyle />
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavList>
            <NavItem>
              <Link to="/owner/login">Owner Login</Link>
            </NavItem>
            <NavItem>
              <Link to="/staff/register">Staff Register</Link>
            </NavItem>
            <NavItem>
              <Link to="/customer/register">Customer Register</Link>
            </NavItem>
          </NavList>
        </Nav>
      </Header>

      <MainContainer fluid>
        <ToastContainer position="top-right" autoClose={3000} />
        <MDBRow>
          <FormCard>
            <MDBCardBody>
              <Title>
                <h1 className="fw-bold mb-4 text-center">Owner Registration</h1>
              </Title>
              <br></br>
              <form onSubmit={handleSubmit}>
                <RowContainer>
                  <InputContainer>
                    <InputLabel htmlFor="owner_name">Full Name</InputLabel>
                    <FormInput
                      id="owner_name"
                      name="owner_name"
                      type="text"
                      value={formData.owner_name}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                  <InputContainer>
                    <InputLabel htmlFor="owner_date_of_birth">
                      Date of Birth
                    </InputLabel>
                    <FormInput
                      id="owner_date_of_birth"
                      name="owner_date_of_birth"
                      type="date"
                      value={formData.owner_date_of_birth}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>
                <br></br>

                <RowContainer>
                  <InputContainer>
                    <InputLabel htmlFor="owner_telephone_number">
                      Telephone Number
                    </InputLabel>
                    <FormInput
                      id="owner_telephone_number"
                      name="owner_telephone_number"
                      type="tel"
                      value={formData.owner_telephone_number}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                  <InputContainer>
                    <InputLabel htmlFor="owner_username">Username</InputLabel>
                    <FormInput
                      id="owner_username"
                      name="owner_username"
                      type="text"
                      value={formData.owner_username}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>
                <br></br>

                <RowContainer>
                  <InputContainer>
                    <InputLabel htmlFor="owner_password">Password</InputLabel>
                    <FormInput
                      id="owner_password"
                      name="owner_password"
                      type="password"
                      value={formData.owner_password}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                  <InputContainer>
                    <InputLabel htmlFor="confirmPassword">
                      Confirm Password
                    </InputLabel>
                    <FormInput
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>

                <RegisterButton type="submit">Register</RegisterButton>
              </form>
            </MDBCardBody>
          </FormCard>
        </MDBRow>
      </MainContainer>
    </>
  );
}

export default RegisterOwner;
