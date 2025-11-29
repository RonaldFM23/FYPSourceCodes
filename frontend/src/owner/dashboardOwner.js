import { useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import { dashboardOwnerApi } from "../api/dashboardOwnerApi";
import styled from "styled-components";
import { FaInfoCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/r-food-high-resolution-logo.png";
import { createGlobalStyle } from "styled-components";
import "react-toastify/dist/ReactToastify.css";
import { MDBRow, MDBCard, MDBCardBody } from "mdb-react-ui-kit";

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const GlobalStyle = createGlobalStyle`
  body {
    background-color: #eff3ea; /* your desired background */
    font-family: Arial, sans-serif; /* optional reset */
  }
`;

const TimeText = styled.div`
  font-size: 14px;
  color: #666;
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

const StyledRow = styled(MDBRow)`
  margin-top: 85px;
  width: 97%;
  display: flex;
  flex-direction: column;
  gap: 20px; /* spacing between cards */
`;

const RestaurantCard = styled(MDBCard)`
  width: 100%;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  background-color: white;
`;

function DashboardOwner() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);

  const handleLogout = useCallback(
    (e) => {
      e.preventDefault();

      // Always remove tokens
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");

      // Show logout success toast
      toast.success("Successfully logged out");

      // Delay navigation to allow toast to appear
      setTimeout(() => navigate("/owner/login"), 500);
    },
    [navigate]
  );

  useEffect(() => {
    const ownerId = localStorage.getItem("owner_id");

    if (!ownerId) {
      toast.error("Owner ID not found");
      navigate("/owner/login");
      return;
    }

    dashboardOwnerApi(ownerId)
      .then((data) => setRestaurants(data))
      .catch(() => toast.error("Failed to load restaurants"));
  }, []);

  const handleViewDetails = (restaurantId) => {
    navigate(`/owner/restaurant/${restaurantId}/tables`);
  };

  return (
    <>
      <GlobalStyle />
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavList>
            <NavItem></NavItem>
            <NavItem>
              <Link to="/owner/restaurant/register">Restaurant Register</Link>
            </NavItem>
            <NavItem>
              <a href="#" onClick={handleLogout}>
                Logout
              </a>
            </NavItem>
          </NavList>
        </Nav>
      </Header>
      <StyledRow>
        {restaurants.map((rest) => {
          console.log(rest); // This will log each restaurant object
          return (
            <RestaurantCard key={rest.restaurant_id}>
              <MDBCardBody>
                <CardHeader>
                  <div>
                    <h5>{rest.restaurant_name}</h5>
                    <TimeText>
                      {rest.restaurant_starting_time} -{" "}
                      {rest.restaurant_ending_time}
                    </TimeText>
                  </div>
                  <FaInfoCircle
                    size={24}
                    color="#eb5b00"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      localStorage.setItem("restaurant_id", rest.restaurant_id);
                      console.log(localStorage.getItem("restaurant_id"));
                      handleViewDetails(rest.restaurant_id);
                    }}
                  />
                </CardHeader>
              </MDBCardBody>
            </RestaurantCard>
          );
        })}
      </StyledRow>
      ;
    </>
  );
}

export default DashboardOwner;
