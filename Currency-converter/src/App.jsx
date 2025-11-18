import React, { useState, useEffect } from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";
import { initialAlerts } from "./data/dummyAlerts";
import Footer from "./components/Footer";
import { fetchCurrencySymbols, fetchLatestRates } from "./api/currencyService";

function App() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [currencySymbols, setCurrencySymbols] = useState(null);
  const [latestRates, setLatestRates] = useState(null);

  useEffect(() => {
    const getSymbols = async () => {
      try {
        const symbolsData = await fetchCurrencySymbols();
        setCurrencySymbols(symbolsData);
      } catch (error) {
        console.error("Error fetching currency symbols:", error);
      }
    };

    getSymbols();

    const getRates = async () => {
      try {
        const ratesData = await fetchLatestRates();
        setLatestRates(ratesData);
      } catch (error) {
        console.error("Error fetching latest rates:", error);
      }
    };

    getRates();
  }, []);

  const handleAddAlert = (newAlert) => {
    setAlerts((prevAlerts) => [newAlert, ...prevAlerts]);
  };

  const handleToggleStatus = (id) => {
    setAlerts((prevAlerts) =>
      prevAlerts.map((alert) =>
        alert.id === id
          ? {
              ...alert,
              status: alert.status === "active" ? "inactive" : "active",
            }
          : alert
      )
    );
  };

  const handleDeleteAlert = (id) => {
    setAlerts((prevAlerts) => prevAlerts.filter((alert) => alert.id !== id));
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      <Navbar />
      <main>
        <Outlet
          context={{
            alerts,
            latestRates,
            currencySymbols,
            handleAddAlert,
            handleToggleStatus,
            handleDeleteAlert,
          }}
        />
      </main>
      <Footer symbols={currencySymbols} />
    </div>
  );
}

export default App;
