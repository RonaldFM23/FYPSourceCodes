import React, { useEffect, useState, useRef } from "react";
import styled, { createGlobalStyle } from "styled-components";
import logo from "../assets/r-food-high-resolution-logo.png";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { displayReservationCustomer } from "../api/displayReservationCustomerApi";

const PageWrapper = styled.div`
  margin-top: 60px;
  padding: 20px;
  padding-top: 30px;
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

const ReservationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
`;

const ReservationCard = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  transition: transform 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-3px);
    background-color: #fcd9b8; /* Updated hover color */
  }
`;

const Info = styled.div`
  font-size: 16px;
  margin-bottom: 10px;
`;

const Label = styled.span`
  font-weight: bold;
`;

const DisplayReservationCustomer = () => {
  const navigate = useNavigate();
  const customerId = localStorage.getItem("customer_id");
  const [reservations, setReservations] = useState([]);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    const fetchReservations = async () => {
      try {
        const data = await displayReservationCustomer(customerId);
        if (isMounted.current) {
          setReservations(data || []);
        }
      } catch (error) {
        toast.error("Failed to load reservations");
        console.error("Fetch error:", error);
      }
    };

    fetchReservations();

    return () => {
      isMounted.current = false;
    };
  }, [customerId]);

  return (
    <>
      <GlobalStyle />
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavList>
            <NavItem>
              <a href="/customer/dashboard" style={{ marginRight: "10px" }}>
                Back
              </a>
            </NavItem>
          </NavList>
        </Nav>
      </Header>
      <PageWrapper>
        <ToastContainer position="top-right" autoClose={3000} />
        <h2 style={{ marginLeft: "3px" }}>Reservations</h2>
        <ReservationGrid>
          {reservations.map((res) => (
            <ReservationCard
              key={res.reservation_id}
              onClick={() =>
                navigate(`/customer/reservation/dish/${res.reservation_id}`)
              }
            >
              <Info>
                <Label>Reservation ID:</Label> {res.reservation_id}
              </Info>
              <Info>
                <Label>Customer Name:</Label> {res.customer_name}
              </Info>
              <Info>
                <Label>Restaurant Name:</Label> {res.restaurant_name}
              </Info>
              <Info>
                <Label>Table Number:</Label> {res.table_number}
              </Info>
              <Info>
                <Label>Date & Time:</Label>{" "}
                {new Date(res.reservation_date_time).toLocaleString()}
              </Info>
              <Info>
                <Label>Guests:</Label> {res.number_of_persons}
              </Info>
            </ReservationCard>
          ))}
        </ReservationGrid>
      </PageWrapper>
    </>
  );
};

export default DisplayReservationCustomer;
