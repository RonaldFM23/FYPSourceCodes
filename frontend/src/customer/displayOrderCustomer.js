import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaTrash } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { createGlobalStyle } from "styled-components";
import logo from "../assets/r-food-high-resolution-logo.png";
import { useCart } from "../context/cartContext";
import { placeOrderAndReservationCustomer } from "../api/placeOrderAndReservationCustomerApi";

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

const H2 = styled.h2`
  margin-left: 10px;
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

const CartContainer = styled.div`
  background-color: white;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
`;

const CartItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  border-bottom: 1px solid #ddd;
`;

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const RemoveIcon = styled(FaTrash)`
  color: red;
  cursor: pointer;

  &:hover {
    color: darkred;
  }
`;

const DescriptionInput = styled.textarea`
  width: 100%;
  padding: 8px;
  margin-top: 5px;
  border-radius: 5px;
  border: 1px solid #ccc;
  resize: vertical;
`;

const CheckoutButton = styled.button`
  background-color: #eb5b00;
  color: white;
  padding: 15px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 10px;
  font-size: 20px;
  font-weight: bold;
  text-align: center;
  width: 100%;

  &:hover {
    background-color: #d14a00;
  }
`;

const TotalPrice = styled.div`
  font-size: 20px;
  font-weight: bold;
  text-align: right;
  margin-top: 15px;
  padding-right: 15px;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: ${({ show }) => (show ? "flex" : "none")};
  align-items: center;
  justify-content: center;
  z-index: 2000;
`;

const ModalContent = styled.div`
  background: #eff3ea;
  padding: 30px;
  border-radius: 12px;
  width: 350px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #333;
  display: block;
  text-align: left;
  margin-bottom: 5px;
`;

const Input = styled.input`
  padding: 10px;
  width: 94%;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
`;

const ModalButton = styled.button.attrs((props) => ({
  "data-cancel": props.cancel || undefined, // avoid DOM warning
}))`
  background-color: ${(props) => (props.cancel ? "#ccc" : "#eb5b00")};
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  width: 100%;
  font-size: 14px;

  &:hover {
    background-color: ${(props) => (props.cancel ? "#aaa" : "#cf4e00")};
  }
`;

const DisplayOrderCustomer = () => {
  const navigate = useNavigate();
  const [restaurant_id] = useState(localStorage.getItem("restaurant_id"));
  const [table_id] = useState(localStorage.getItem("table_id"));
  const [customer_id] = useState(localStorage.getItem("customer_id"));
  const { cart, removeFromCart } = useCart();
  const [descriptions, setDescriptions] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [reservation, setReservation] = useState({ dateTime: "", persons: "" });

  const handleDescriptionChange = (dishId, value) => {
    setDescriptions((prev) => ({ ...prev, [dishId]: value }));
  };

  const handleRemoveFromCart = (dishId) => {
    removeFromCart(dishId);
    toast.success("Item removed from order.");
  };

  const handlePlaceOrder = async () => {
    try {
      const orderData = {
        customer_id,
        restaurant_id,
        table_id,
        reservation_date_time: reservation.dateTime,
        number_of_persons: reservation.persons,
        dishes: cart.map((dish) => ({
          dish_id: dish.dish_id,
          description: descriptions[dish.dish_id] || "",
        })),
      };

      const response = await placeOrderAndReservationCustomer(orderData);

      if (response.success) {
        toast.success(
          response.message || "Order and reservation placed successfully!",
          {
            position: "top-right",
          }
        );

        // ✅ Remove localStorage data
        localStorage.removeItem("restaurant_id");
        localStorage.removeItem("table_id");

        cart.forEach((dish) => removeFromCart(dish.dish_id));

        setShowModal(false);

        setTimeout(() => {
          navigate("/customer/dashboard");
        }, 2000);
      } else {
        toast.error(response.error || "Failed to place order", {
          position: "top-right",
        });
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message || // fallback to general JS error message
        "An unexpected error occurred.";

      toast.error(errorMessage, { position: "top-right" });
    }
  };

  return (
    <PageWrapper>
      <GlobalStyle />
      <ToastContainer position="top-right" autoClose={3000} />
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavItem>
            <Link to={`/customer/dish/display/${restaurant_id}/${table_id}`}>
              Back
            </Link>
          </NavItem>
        </Nav>
      </Header>

      <CartContainer>
        <H2>Order</H2>
        {cart.map((dish) => (
          <CartItem key={dish.dish_id}>
            <ItemHeader>
              <span>{dish.dish_id}</span>
              <span>
                {dish.dish_name} - ${dish.dish_price.toFixed(2)}
              </span>
              <RemoveIcon onClick={() => handleRemoveFromCart(dish.dish_id)} />
            </ItemHeader>
            <DescriptionInput
              placeholder="Add a description (optional)"
              value={descriptions[dish.dish_id] || ""}
              onChange={(e) =>
                handleDescriptionChange(dish.dish_id, e.target.value)
              }
            />
          </CartItem>
        ))}
        <TotalPrice>
          Total: $
          {cart.reduce((sum, dish) => sum + dish.dish_price, 0).toFixed(2)}
        </TotalPrice>
        <CheckoutButton onClick={() => setShowModal(true)}>
          Checkout
        </CheckoutButton>
      </CartContainer>
      <ModalOverlay show={showModal}>
        <ModalContent>
          <h3>Reservation Details</h3>
          <br></br>
          <Label>Reservation Date & Time</Label>
          <Input
            type="datetime-local"
            value={reservation.dateTime}
            onChange={(e) =>
              setReservation({ ...reservation, dateTime: e.target.value })
            }
          />
          <br></br>
          <Label>Number of Persons</Label>
          <Input
            type="number"
            value={reservation.persons}
            onChange={(e) =>
              setReservation({ ...reservation, persons: e.target.value })
            }
          />
          <br></br>
          <ModalButton onClick={handlePlaceOrder}>Place Order</ModalButton>
          <ModalButton onClick={() => setShowModal(false)}>Cancel</ModalButton>
        </ModalContent>
      </ModalOverlay>
    </PageWrapper>
  );
};

export default DisplayOrderCustomer;
