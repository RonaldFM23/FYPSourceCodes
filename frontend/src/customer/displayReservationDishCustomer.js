import React, { useEffect, useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { useParams, Link } from "react-router-dom";
import logo from "../assets/r-food-high-resolution-logo.png";
import { displayReservationDishCustomer } from "../api/displayReservationDishCustomerApi";
import { toast, ToastContainer } from "react-toastify";

const PageWrapper = styled.div`
  padding: 20px;
  margin-top: 60px;
`;

const GlobalStyle = createGlobalStyle`
    body {
      background-color: #eff3ea;
      font-family: Arial, sans-serif;
    }
  `;

const Header = styled.header`
  background-color: #eb5b00;
  color: white;
  padding: 15px;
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
  display: flex;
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

const DishCard = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 15px;
`;

const TotalPrice = styled.div`
  margin-top: 20px;
  font-size: 18px;
  font-weight: bold;
  text-align: right;
  display: flex;
  justify-content: flex-end;
  padding-right: 10px; /* Adds some spacing from the right */
`;

const DisplayReservationDishCustomer = () => {
  const { reservationId } = useParams();
  const [dishes, setDishes] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await displayReservationDishCustomer(reservationId);
        setDishes(data);

        // Calculate total price
        const total = data.reduce(
          (sum, dish) => sum + (parseFloat(dish.dish_price) || 0),
          0
        );
        setTotalPrice(total);
      } catch (error) {
        toast.error("Failed to load dishes");
      }
    };

    fetchDishes();
  }, [reservationId]);

  return (
    <>
      <GlobalStyle />
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavList>
            <NavItem>
              <Link
                to="/customer/reservation/display"
                style={{ marginRight: "10px" }}
              >
                Back
              </Link>
            </NavItem>
          </NavList>
        </Nav>
      </Header>
      <PageWrapper>
        <ToastContainer position="top-right" autoClose={3000} />
        <h2 style={{ marginLeft: "3px" }}>Reservation Dishes</h2>
        {dishes.length > 0 ? (
          <>
            {dishes.map((dish) => (
              <DishCard key={dish.reservation_dish_id}>
                <p>
                  <strong>Dish Name:</strong> {dish.dish_name}
                </p>
                <p>
                  <strong>Size:</strong> {dish.size_name}
                </p>
                <p>
                  <strong>Price:</strong> $
                  {parseFloat(dish.dish_price).toFixed(2)}
                </p>
                <p>
                  <strong>Description:</strong>{" "}
                  {dish.reservation_description
                    ? dish.reservation_description
                    : "None"}
                </p>
              </DishCard>
            ))}
            <TotalPrice>Total: ${totalPrice.toFixed(2)}</TotalPrice>
          </>
        ) : (
          <p>No dishes found for this reservation.</p>
        )}
      </PageWrapper>
    </>
  );
};

export default DisplayReservationDishCustomer;
