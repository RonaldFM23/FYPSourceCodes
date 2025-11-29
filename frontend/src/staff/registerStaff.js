import { useState } from "react";
import styled from "styled-components";
import { registerStaff } from "../api/registerStaffApi"; // Use staff registration API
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
  // margin-top: 70px;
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

function RegisterStaff() {
  const [formData, setFormData] = useState({
    staff_name: "",
    staff_date_of_birth: "",
    staff_telephone_number: "",
    staff_username: "",
    staff_password: "",
    confirmPassword: "",
    restaurant_id: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.staff_password !== formData.confirmPassword) {
      toast.error("Passwords do not match!", { position: "top-right" });
      return;
    }

    try {
      const response = await registerStaff(formData); // Call staff registration API
      toast.success(response.message, { position: "top-right" });

      setTimeout(() => navigate("/staff/login"), 2000);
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
              <Link to="/staff/login">Staff Login</Link>
            </NavItem>
            <NavItem>
              <Link to="/owner/register">Owner Register</Link>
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
                <h1 className="fw-bold mb-4 text-center">Staff Registration</h1>
              </Title>
              <br />
              <form onSubmit={handleSubmit}>
                <RowContainer>
                  <InputContainer>
                    <InputLabel htmlFor="staff_name">Full Name</InputLabel>
                    <FormInput
                      id="staff_name"
                      name="staff_name"
                      type="text"
                      value={formData.staff_name}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                  <InputContainer>
                    <InputLabel htmlFor="staff_date_of_birth">
                      Date of Birth
                    </InputLabel>
                    <FormInput
                      id="staff_date_of_birth"
                      name="staff_date_of_birth"
                      type="date"
                      value={formData.staff_date_of_birth}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>

                <RowContainer>
                  <InputContainer style={{ width: "100%" }}>
                    <InputLabel htmlFor="restaurant_id">
                      Working Restaurant Code
                    </InputLabel>
                    <FormInput
                      id="restaurant_id"
                      name="restaurant_id"
                      type="text"
                      value={formData.restaurant_id}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>

                <RowContainer>
                  <InputContainer>
                    <InputLabel htmlFor="staff_telephone_number">
                      Telephone Number
                    </InputLabel>
                    <FormInput
                      id="staff_telephone_number"
                      name="staff_telephone_number"
                      type="tel"
                      value={formData.staff_telephone_number}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                  <InputContainer>
                    <InputLabel htmlFor="staff_username">Username</InputLabel>
                    <FormInput
                      id="staff_username"
                      name="staff_username"
                      type="text"
                      value={formData.staff_username}
                      onChange={handleChange}
                      required
                    />
                  </InputContainer>
                </RowContainer>

                <RowContainer>
                  <InputContainer>
                    <InputLabel htmlFor="staff_password">Password</InputLabel>
                    <FormInput
                      id="staff_password"
                      name="staff_password"
                      type="password"
                      value={formData.staff_password}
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

export default RegisterStaff;
