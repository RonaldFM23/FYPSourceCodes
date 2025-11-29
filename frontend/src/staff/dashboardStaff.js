import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { VscCodeOss } from "react-icons/vsc";
import styled, { createGlobalStyle } from "styled-components";
import { ToastContainer } from "react-toastify";
import logo from "../assets/r-food-high-resolution-logo.png";
import {
  DisplayTablesByStaffId,
  AddTables,
} from "../api/restaurantTableStaffApi"; // <-- new API
import { FaPlus } from "react-icons/fa";

// Styled Components
const GlobalStyle = createGlobalStyle`
  body {
    background-color: #eff3ea; /* your desired background */
    font-family: Arial, sans-serif; /* optional reset */
  }
`;

const PageWrapper = styled.div`
  padding-top: 80px; // Give space for the fixed header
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
  a,
  button {
    color: white;
    text-decoration: none;
    font-size: 18px;
    font-weight: bold;
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;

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
  background-color: ${(props) => (props.status ? "#ff6961" : "#77dd77")};
  color: black;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  font-weight: bold;
  cursor: ${(props) => (props.status ? "pointer" : "default")};
  transition: transform 0.2s ease;

  &:hover {
    transform: ${(props) => (props.status ? "translateY(-3px)" : "none")};
  }
`;

// Modal styles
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
  background: white;
  padding: 30px;
  border-radius: 12px;
  width: 300px;
  text-align: center;
`;

const Input = styled.input`
  padding: 10px;
  margin-top: 15px;
  width: 100%;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
`;

const ModalActions = styled.div`
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
`;

const ModalButton = styled.button.attrs((props) => ({
  "data-cancel": props.cancel || undefined, // avoid DOM warning
}))`
  background-color: ${(props) => (props.cancel ? "#ccc" : "#eb5b00")};
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  width: 45%;
  font-size: 14px;

  &:hover {
    background-color: ${(props) => (props.cancel ? "#aaa" : "#cf4e00")};
  }
`;

function DashboardStaff() {
  const navigate = useNavigate();
  const [tables, setTables] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [tableNumber, setTableNumber] = useState("");

  const isMounted = useRef(false);
  const [staffId, setStaffId] = useState(null); // <-- NEW

  useEffect(() => {
    isMounted.current = true;

    const id = localStorage.getItem("staff_id");

    if (!id) {
      toast.error("Unauthorized access");
      navigate("/staff/login");
      return;
    }

    setStaffId(id);

    const loadTables = async () => {
      try {
        const data = await DisplayTablesByStaffId(id);
        if (isMounted.current) {
          setTables(data);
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
  }, [navigate]);

  const handleAddTable = async () => {
    if (!tableNumber) {
      toast.error("Please enter a table number");
      return;
    }

    const existingNumbers = tables.map((t) => t.table_number);
    if (existingNumbers.includes(parseInt(tableNumber))) {
      toast.error("This table number already exists");
      return;
    }

    try {
      await AddTables(staffId, parseInt(tableNumber));

      if (isMounted.current) {
        toast.success("Table added successfully");
        const data = await DisplayTablesByStaffId(staffId);
        setTables(data);
        setShowModal(false);
        setTableNumber("");
      }
    } catch (err) {
      if (isMounted.current) {
        toast.error("Failed to add table");
      }
    }
  };

  const handleLogout = useCallback(
    (e) => {
      e.preventDefault();
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      toast.success("Successfully logged out");
      setTimeout(() => navigate("/staff/login"), 2000);
    },
    [navigate]
  );

  const handleTableClick = (table) => {
    if (table.status === "Booked") {
      navigate(`/staff/order/reservation/display/${table.id}`);
    }
  };

  return (
    <>
      <PageWrapper>
        <GlobalStyle />
        <ToastContainer position="top-right" autoClose={3000} />
        <Header>
          <img
            src={logo}
            alt="Logo"
            style={{ height: "55px", width: "130px" }}
          />
          <Nav>
            <NavItem>
              <Link
                to={`/staff/dish/display/`}
                style={{
                  marginRight: "20px", // tweak as needed
                }}
              >
                <VscCodeOss /> Show Dish
              </Link>
            </NavItem>
            <NavItem>
              <button
                onClick={() => setShowModal(true)}
                style={{
                  marginRight: "20px", // tweak as needed
                }}
              >
                <FaPlus /> Add Table
              </button>
            </NavItem>
            <NavItem>
              <Link
                to={`/staff/dish/register/`}
                style={{
                  marginRight: "20px", // tweak as needed
                }}
              >
                <FaPlus /> Add dish
              </Link>
            </NavItem>
            <NavItem>
              <a href="#" onClick={handleLogout}>
                Logout
              </a>
            </NavItem>
          </Nav>
        </Header>

        <TableGrid>
          {tables.map((table) => (
            <TableCard
              key={table.id}
              status={table.status === "Booked"}
              onClick={() => handleTableClick(table)}
            >
              Table {table.table_number}
              <div
                style={{
                  fontSize: "16px",
                  marginTop: "5px",
                  fontWeight: "bold",
                  color: "black",
                }}
              >
                {table.status === "Booked" ? "(Booked)" : "(Unbooked)"}
              </div>
            </TableCard>
          ))}
        </TableGrid>

        {/* Modal */}
        <ModalOverlay show={showModal}>
          <ModalContent>
            <h3>Enter Table Number</h3>
            <Input
              type="number"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder="e.g. 5"
            />
            <ModalActions>
              <ModalButton onClick={handleAddTable}>Add</ModalButton>
              <ModalButton cancel onClick={() => setShowModal(false)}>
                Cancel
              </ModalButton>
            </ModalActions>
          </ModalContent>
        </ModalOverlay>
      </PageWrapper>
    </>
  );
}

export default DashboardStaff;
