import React, { useEffect, useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaPencilAlt } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { createGlobalStyle } from "styled-components";
import { displayDishOwner } from "../api/displayDishOwnerApi";
import logo from "../assets/r-food-high-resolution-logo.png";

const GlobalStyle = createGlobalStyle`
  body {
    background-color: #eff3ea;
    font-family: Arial, sans-serif;
  }
`;

const PageWrapper = styled.div`
  padding-top: 80px;
  padding-left: 20px;
  padding-right: 20px;
`;

const Header = styled.div`
  background-color: #eb5b00;
  color: white;
  padding: 10px 20px;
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

const DishGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const DishCard = styled.div`
  background-color: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: left;
  font-weight: bold;
  transition: background-color 0.3s ease, transform 0.2s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    background-color: #fcd9b8;
    transform: translateY(-3px);
  }
`;

const DishInfo = styled.div`
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
`;

const EditIcon = styled(FaPencilAlt)`
  color: #eb5b00;
  cursor: pointer;
  margin-top: 5px;
  align-self: flex-end;

  &:hover {
    color: #cf4e00;
  }
`;

const DisplayDishOwner = () => {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);

  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    const loadDishes = async () => {
      try {
        const data = await displayDishOwner(
          localStorage.getItem("restaurant_id")
        );
        if (isMounted.current) {
          setDishes(data);
        }
      } catch (err) {
        if (isMounted.current) {
          toast.error("Failed to load dishes");
        }
      }
    };

    loadDishes();

    return () => {
      isMounted.current = false;
    };
  }, [restaurantId]);

  return (
    <PageWrapper>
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

      <DishGrid>
        {dishes.map((dish) => (
          <DishCard key={dish.dish_id}>
            <DishInfo>
              <strong>Name:</strong> {dish.dish_name}
            </DishInfo>
            <DishInfo>
              <strong>Size:</strong> {dish.dish_size}
            </DishInfo>
            <DishInfo>
              <strong>Price:</strong> ${dish.dish_price}
            </DishInfo>
            <EditIcon
              onClick={() => {
                localStorage.setItem("dish_id", dish.dish_id);
                navigate(`/owner/dish/edit/${dish.dish_id}`);
              }}
            />
          </DishCard>
        ))}
      </DishGrid>
    </PageWrapper>
  );
};

export default DisplayDishOwner;
