import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import styled from "styled-components";
import { createGlobalStyle } from "styled-components";
import { displayOrderAndReservationByTablesOwner } from "../api/displayOrderAndReservationByTablesOwnerApi";
import logo from "../assets/r-food-high-resolution-logo.png";
import { completedOrderAndReservationOwner } from "../api/completedOrderAndReservationOwnerApi";

const GlobalStyle = createGlobalStyle`
  body {
    background-color: #eff3ea;
    font-family: Arial, sans-serif;
  }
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

const ReservationCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  background: white;
  border-radius: 10px;
  margin-bottom: 20px;
  max-width: "80%";
`;

const CartContainer = styled.div`
  background-color: white;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
  max-width: "90%";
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

const TotalPrice = styled.div`
  font-size: 20px;
  font-weight: bold;
  text-align: right;
  margin-top: 15px;
  padding-right: 15px;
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

function DisplayOrderAndReservationByTablesOwner() {
  const { restaurantId, tableId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const getReservation = async () => {
      try {
        const response = await displayOrderAndReservationByTablesOwner(
          restaurantId,
          tableId
        );
        setData(response);
      } catch (err) {
        setError(err.message || "An error occurred while fetching data.");
      }
    };
    getReservation();
  }, [restaurantId, tableId]);

  const handleDoneClick = () => {
    setShowPopup(true);
  };

  const handleConfirmDone = async () => {
    if (!data) return;

    try {
      await completedOrderAndReservationOwner(data.reservation.reservation_id);
      toast.success("Reservation marked as completed.");

      setTimeout(() => {
        navigate(`/owner/restaurant/${restaurantId}/tables`);
      }, 2000);
    } catch (err) {
      toast.error("Failed to complete reservation.");
    } finally {
      setShowPopup(false);
    }
  };

  return (
    <>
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

      <div style={{ marginTop: "90px", marginLeft: "45px" }}>
        <ReservationCard style={{ width: "95%" }}>
          <h2>Reservation Details</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
          {data && (
            <>
              <p>
                <strong>Reservation ID :</strong>{" "}
                {data.reservation.reservation_id}
              </p>
              <p>
                <strong>Customer Name :</strong>{" "}
                {data.reservation.customer_name}
              </p>
              <p>
                <strong>Restaurant Name :</strong>{" "}
                {data.reservation.restaurant_name}
              </p>
              <p>
                <strong>Reservation Datetime :</strong>{" "}
                {new Date(
                  data.reservation.reservation_date_time
                ).toLocaleString()}
              </p>
              <p>
                <strong>Number of People :</strong>{" "}
                {data.reservation.reservation_number_of_person}
              </p>
            </>
          )}
        </ReservationCard>

        <CartContainer style={{ width: "95%" }}>
          <h2>Order Details</h2>
          {data?.dishes.map((dish) => (
            <CartItem key={dish.dish_id}>
              <ItemHeader>
                <span>
                  <strong>Dish ID:</strong> {dish.dish_id}
                </span>
                <span>
                  {dish.dish_name} - $
                  {typeof dish.dish_price === "number"
                    ? dish.dish_price.toFixed(2)
                    : "0.00"}
                </span>
              </ItemHeader>
              <p>
                <i>{dish.reservation_description}</i>
              </p>
            </CartItem>
          ))}
          <br></br>
          <TotalPrice>
            Total: $
            {data?.dishes
              .reduce(
                (sum, dish) => sum + (parseFloat(dish.dish_price) || 0),
                0
              )
              .toFixed(2)}
          </TotalPrice>
          <br></br>
          <CheckoutButton onClick={handleDoneClick}>Done</CheckoutButton>
        </CartContainer>
      </div>

      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <p>Are you sure you want to mark this reservation as completed</p>
            <br></br>
            <button
              onClick={handleConfirmDone}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#4CA12E")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#5CB338")}
              style={{
                backgroundColor: "#5CB338",
                color: "white",
                padding: "13px",
                width: "20%",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              Yes
            </button>
            <button
              onClick={() => setShowPopup(false)}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#E63939")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#FB4141")}
              style={{
                backgroundColor: "#FB4141",
                color: "white",
                padding: "13px",
                width: "20%",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              No
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default DisplayOrderAndReservationByTablesOwner;
