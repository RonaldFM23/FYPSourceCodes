import { useState } from "react";
import styled from "styled-components";
import { loginCustomer } from "../api/loginCustomerApi"; // Import API function
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import logo from "../assets/r-food-high-resolution-logo.png";
import "react-toastify/dist/ReactToastify.css";
import { MDBContainer, MDBRow, MDBCard, MDBCardBody } from "mdb-react-ui-kit";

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
  padding: 50px;
  padding-right: 60px;
  border-radius: 10px;
  width: 470px;
  max-width: 470px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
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
  margin-bottom: 15px;
`;

const InputLabel = styled.label`
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 5px;
  text-align: left;
`;

const FormInput = styled.input`
  height: 45px;
  font-size: 16px;
  padding: 10px;
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const LoginButton = styled.button`
  width: 105%;
  height: 45px;
  background-color: #eb5b00;
  color: white;
  font-size: 18px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  margin-top: 15px;
  cursor: pointer;
  outline: none;
  box-shadow: none;

  &:hover {
    background-color: #c94a00;
    color: #f7f7f7;
  }

  &:focus {
    outline: none;
    box-shadow: none;
  }

  &:active {
    transform: none;
    padding: 10px !important;
    height: 45px;
  }
`;

function LoginCustomer() {
  const [formData, setFormData] = useState({
    customer_username: "",
    customer_password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginCustomer(formData);
      toast.success(response.message, { position: "top-right" });

      // Redirect user after successful login
      setTimeout(() => navigate("/customer/dashboard"), 2000);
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
            <NavItem>
              <Link to="/customer/register">Customer register</Link>
            </NavItem>
            <NavItem>
              <Link to="/staff/login">Staff Login</Link>
            </NavItem>
            <NavItem>
              <Link to="/owner/login">Owner Login</Link>
            </NavItem>
          </NavList>
        </Nav>
      </Header>

      <MainContainer fluid>
        <ToastContainer position="top-right" autoClose={3000} />
        <MDBRow>
          <FormCard>
            <MDBCardBody>
              <Title>Customer Login</Title>
              <form onSubmit={handleSubmit}>
                <InputContainer>
                  <InputLabel htmlFor="customer_username">Username</InputLabel>
                  <FormInput
                    id="customer_username"
                    name="customer_username"
                    type="text"
                    value={formData.customer_username}
                    onChange={handleChange}
                    required
                  />
                </InputContainer>
                <br></br>

                <InputContainer>
                  <InputLabel htmlFor="customer_password">Password</InputLabel>
                  <FormInput
                    id="customer_password"
                    name="customer_password"
                    type="password"
                    value={formData.customer_password}
                    onChange={handleChange}
                    required
                  />
                </InputContainer>
                <br></br>

                <LoginButton type="submit">Login</LoginButton>
              </form>
            </MDBCardBody>
          </FormCard>
        </MDBRow>
      </MainContainer>
    </>
  );
}

export default LoginCustomer;
