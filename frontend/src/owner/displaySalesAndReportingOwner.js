import { useEffect, useState } from "react";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import styled, { createGlobalStyle } from "styled-components";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import logo from "../assets/r-food-high-resolution-logo.png";
import { displaySalesAndReportingOwnerApi } from "../api/displaySalesAndReportingOwnerApi";

dayjs.extend(utc);
dayjs.extend(timezone);

// Function to convert UTC time to Malaysia Time and format it
// const formatToMalaysiaTime = (dateTime) => {
//   return dayjs(dateTime).tz("Asia/Kuala_Lumpur").format("hh:mm A"); // Converts to MYT
// };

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

const ChartContainer = styled.div`
  margin-top: 100px;
  padding: 20px;
`;

const LoadingText = styled.div`
  text-align: center;
  font-size: 18px;
  margin-top: 50px;
`;

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 50px;

  label {
    font-size: 20px;
    font-weight: bold;
  }

  select {
    font-size: 18px;
    padding: 5px 10px;
  }
`;

function DisplaySalesAndReportingOwner() {
  const restaurantId = localStorage.getItem("restaurant_id");
  const [salesData, setSalesData] = useState([]);
  const [period, setPeriod] = useState("daily");
  const [loading, setLoading] = useState(false);

  // Function to format hours in a 12-hour AM/PM format
  const formatHour = (hour) => {
    const h = hour % 12 === 0 ? 12 : hour % 12;
    const suffix = hour < 12 ? "AM" : "PM";
    return `${h} ${suffix}`;
  };

  // Generate hourly labels for daily period
  const generateHourlyLabels = () =>
    Array.from({ length: 24 }, (_, i) => ({
      hour: formatHour(i),
      total: 0,
    }));

  // Generate labels for monthly period
  const generateMonthlyLabels = () => {
    const daysInMonth = dayjs().daysInMonth();
    return Array.from({ length: daysInMonth }, (_, i) => ({
      day: (i + 1).toString(),
      total: 0,
    }));
  };

  // Generate labels for yearly period
  const generateYearlyLabels = () => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return months.map((month) => ({ month, total: 0 }));
  };

  const formattedPeriodDate = () => {
    if (period === "daily") return `Date: ${dayjs().format("MMMM D, YYYY")}`;
    if (period === "monthly") return `Month: ${dayjs().format("MMMM YYYY")}`;
    if (period === "yearly") return `Year: ${dayjs().format("YYYY")}`;
    return "";
  };

  // Transform sales data based on the selected period (daily, monthly, or yearly)
  const transformedData = (() => {
    if (period === "daily") {
      const base = generateHourlyLabels();
      salesData.forEach(({ label, total }) => {
        const hour = Number(label);
        if (!isNaN(hour)) {
          const labelFormatted = formatHour(hour);
          const match = base.find((h) => h.hour === labelFormatted);
          if (match) match.total = total;
        }
      });
      return base;
    }

    if (period === "monthly") {
      const base = generateMonthlyLabels();
      salesData.forEach(({ label, total }) => {
        const index = Number(label) - 1;
        if (base[index]) base[index].total = total;
      });
      return base;
    }

    if (period === "yearly") {
      const base = generateYearlyLabels();
      salesData.forEach(({ label, total }) => {
        const index = Number(label) - 1;
        if (base[index]) base[index].total = total;
      });
      return base;
    }

    return [];
  })();

  // Fetch sales data from the backend API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await displaySalesAndReportingOwnerApi(
          restaurantId,
          period
        );
        setSalesData(data);
      } catch (err) {
        toast.error(err.message || "Failed to fetch sales data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [restaurantId, period]);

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

      <ChartContainer style={{ marginBottom: "50px" }}>
        <FilterContainer style={{ justifyContent: "space-between" }}>
          <div>
            <label htmlFor="period">Period:</label>
            <select
              id="period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              style={{ marginLeft: "10px" }}
            >
              <option value="daily">Daily</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <div
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              marginBottom: "30px",
            }}
          >
            {formattedPeriodDate()}
          </div>
        </FilterContainer>

        {loading ? (
          <LoadingText>Loading...</LoadingText>
        ) : transformedData.length === 0 ? (
          <LoadingText>No sales data available</LoadingText>
        ) : (
          <ResponsiveContainer width="100%" height={450}>
            <LineChart data={transformedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey={
                  period === "daily"
                    ? "hour"
                    : period === "monthly"
                    ? "day"
                    : "month"
                }
                interval={period === "daily" ? 0 : undefined}
                angle={period === "daily" ? -45 : 0}
                textAnchor={period === "daily" ? "end" : "middle"}
                label={{
                  value:
                    period === "daily"
                      ? "Time"
                      : period === "monthly"
                      ? "Day"
                      : "Month",
                  position: "insideBottom",
                  dy: 33,
                  style: {
                    fontSize: 16,
                    fill: "#666",
                    fontWeight: "bold", // 👈 Bold text
                  },
                }}
              />
              <YAxis
                tick={{ fontSize: 14, fill: "#444" }}
                label={{
                  value: "Sales ($)",
                  angle: -90,
                  position: "insideLeft",
                  offset: 10,
                  style: { fontSize: 16, fill: "#222", fontWeight: "bold" },
                }}
              />
              <Tooltip
                formatter={(value) => `$${value.toFixed(2)}`}
                labelFormatter={(value) => {
                  if (period === "daily") {
                    return `Time: ${value}`; // Already formatted in formatHour
                  } else if (period === "monthly") {
                    return `Day: ${value}`;
                  } else if (period === "yearly") {
                    return `Month: ${value}`;
                  }
                  return value;
                }}
              />
              <Legend
                wrapperStyle={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#333",
                  paddingTop: "10px",
                  marginBottom: "-35px",
                  marginLeft: "28px",
                }}
              />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#8884d8"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </ChartContainer>
    </>
  );
}

export default DisplaySalesAndReportingOwner;
