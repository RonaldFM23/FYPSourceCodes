import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { ToastContainer, toast } from "react-toastify";
import { createGlobalStyle } from "styled-components";
import { displayTablesByRestaurantId } from "../api/restaurantTableCustomerApi";
import logo from "../assets/r-food-high-resolution-logo.png";

// Styled Components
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

const TableGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const TableCard = styled.div`
  background-color: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  font-weight: bold;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #fcd9b8;
    transform: translateY(-3px);
  }
`;

const RestaurantTableCustomer = () => {
  const restaurant_id = localStorage.getItem("restaurant_id");
  const navigate = useNavigate();
  const [tables, setTables] = useState([]);
  const [reservedTables, setReservedTables] = useState([]);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    const loadTables = async () => {
      try {
        const data = await displayTablesByRestaurantId(restaurant_id);
        if (isMounted.current) {
          setTables(data.tables);
          setReservedTables(data.reserved_table_ids); // Store reserved table IDs
        }
      } catch (err) {
        if (isMounted.current) {
          toast.error("Failed to load tables");
        }
      }
    };

    loadTables();

    return () => {
      isMounted.current = false;
    };
  }, [restaurant_id]);

  const handleTableClick = (tableId) => {
    if (reservedTables.includes(tableId)) return; // Prevent clicking reserved tables
    localStorage.setItem("table_id", tableId);
    navigate(`/customer/dish/display/${restaurant_id}/${tableId}`);
  };

  return (
    <PageWrapper>
      <GlobalStyle />
      <ToastContainer position="top-right" autoClose={3000} />
      <Header>
        <img src={logo} alt="Logo" style={{ height: "55px", width: "130px" }} />
        <Nav>
          <NavItem>
            <Link
              to="/customer/dashboard"
              style={{
                marginLeft: "20px",
              }}
            >
              Back
            </Link>
          </NavItem>
        </Nav>
      </Header>

      <TableGrid>
        {tables.map((table) => {
          const isReserved = reservedTables.includes(table.id);
          return (
            <TableCard
              key={table.id}
              reserved={isReserved}
              onClick={() => !isReserved && handleTableClick(table.id)}
              style={{
                backgroundColor: isReserved ? "#FB4141" : "#5CB338",
                cursor: isReserved ? "not-allowed" : "pointer",
                opacity: isReserved ? 0.6 : 1,
                transition: "background-color 0.3s ease, transform 0.2s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "15px",
              }}
              onMouseEnter={(e) => {
                if (!isReserved) e.target.style.backgroundColor = "#fcd9b8";
              }}
              onMouseLeave={(e) => {
                if (!isReserved) e.target.style.backgroundColor = "#5CB338"; // Reset to default green
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "18px" }}>
                Table {table.table_number}
              </div>
              <div
                style={{
                  fontSize: "16px",
                  marginTop: "5px",
                  fontWeight: "bold",
                  color: "black",
                  textDecoration: "none", // Prevents underline
                  outline: "none", // Removes any focus outline
                }}
              >
                {isReserved ? "Booked" : "Unbooked"}
              </div>
            </TableCard>
          );
        })}
      </TableGrid>
    </PageWrapper>
  );
};

export default RestaurantTableCustomer;
