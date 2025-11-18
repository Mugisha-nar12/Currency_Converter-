import React from "react";
import { useOutletContext, Link } from "react-router-dom";
import AlertList from "../components/AlertsComponents/AlertList";

function AlertsDashboard() {
  const { alerts, latestRates, handleToggleStatus, onDeleteAlert } =
    useOutletContext();
  const activeAlerts = alerts.filter((alert) => alert.status === "active");
  const inactiveAlerts = alerts.filter((alert) => alert.status !== "active");

  return (
    <div className="container mx-auto p-8 m-8 bg-gray-800 text-white min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Alerts Dashboard</h1>
        <Link
          to="/alerts/new"
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
        >
          New Alert
        </Link>
      </div>
      <AlertList
        title="Active Alerts"
        alerts={activeAlerts}
        latestRates={latestRates}
        handleToggleStatus={handleToggleStatus}
        onDeleteAlert={onDeleteAlert}
      />
      <AlertList
        title="Inactive Alerts"
        alerts={inactiveAlerts}
        latestRates={latestRates}
        handleToggleStatus={handleToggleStatus}
        onDeleteAlert={onDeleteAlert}
      />
    </div>
  );
}

export default AlertsDashboard;
