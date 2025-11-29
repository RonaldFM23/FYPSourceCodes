import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import styled from "styled-components";
import { useCart } from "../context/cartContext";
import { FaPlus, FaClipboardList } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { createGlobalStyle } from "styled-components";
import { displayDishCustomer } from "../api/displayDishCustomerApi";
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
  background-color: ${(props) => (props.isAvailable ? "white" : "#d3d3d3")};
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: left;
  font-weight: bold;
  transition: background-color 0.3s ease, transform 0.2s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  opacity: ${(props) => (props.isAvailable ? "1" : "0.5")};
  cursor: ${(props) => (props.isAvailable ? "pointer" : "not-allowed")};

  &:hover {
    background-color: ${(props) => (props.isAvailable ? "#fcd9b8" : "#d3d3d3")};
    transform: ${(props) => (props.isAvailable ? "translateY(-3px)" : "none")};
  }
`;

const DishInfo = styled.div`
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
`;

const AddIcon = styled(FaPlus)`
  color: #28a745;
  cursor: pointer;
  align-self: flex-end;
  visibility: ${(props) => (props.isAvailable ? "visible" : "hidden")};

  &:hover {
    color: #218838;
  }
`;

const DisplayDishCustomer = () => {
  const { restaurantId } = useParams();
  const [dishes, setDishes] = useState([]);

  const { addToCart } = useCart(); // Use cart context
  const { clearCart } = useCart();

  const handleAddToCart = (dish) => {
    if (dish.dish_status.toLowerCase() === "available") {
      addToCart(dish);
      toast.success(`${dish.dish_name} added to cart`);
    }
  };

  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    const loadDishes = async () => {
      try {
        const dishes = await displayDishCustomer(restaurantId);
        if (isMounted.current) {
          setDishes(dishes || []); // Ensure dishes is an array
        }
      } catch (err) {
        console.error("Error fetching dishes:", err);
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
            <Link
              to={`/customer/restaurant/order`}
              style={{ marginLeft: "1100px" }}
            >
              <FaClipboardList /> Order
            </Link>
          </NavItem>
        </Nav>
        <Nav>
          <NavItem>
            <Link
              to={`/customer/restaurant/${restaurantId}/tables`}
              onClick={clearCart}
            >
              Back
            </Link>
          </NavItem>
        </Nav>
      </Header>

      <DishGrid>
        {dishes.map((dish) => (
          <DishCard
            key={dish.dish_id}
            isAvailable={dish.dish_status.toLowerCase() === "available"}
          >
            <DishInfo>
              <strong>Name:</strong> {dish.dish_name}
            </DishInfo>
            <DishInfo>
              <strong>Size:</strong> {dish.dish_size}
            </DishInfo>
            <DishInfo>
              <strong>Price:</strong> ${dish.dish_price}
            </DishInfo>
            <DishInfo>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    dish.dish_status.toLowerCase() === "available"
                      ? "green"
                      : "red",
                  fontWeight: "bold",
                }}
              >
                {dish.dish_status}
              </span>
            </DishInfo>
            <AddIcon
              isAvailable={dish.dish_status.toLowerCase() === "available"}
              onClick={() => handleAddToCart(dish)}
            />
          </DishCard>
        ))}
      </DishGrid>
    </PageWrapper>
  );
};

export default DisplayDishCustomer;
