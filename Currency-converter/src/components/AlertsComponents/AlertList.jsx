import React from "react";
import AlertItem from "./AlertItem";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faHistory,
  faExclamationCircle,
} from "@fortawesome/free-solid-svg-icons";

const AlertList = ({
  title,
  alerts,
  latestRates,
  handleToggleStatus,
  onDeleteAlert,
}) => {
  const getIcon = () => {
    switch (title) {
      case "Active Alerts":
        return faBell;
      case "Inactive Alerts":
        return faHistory;
      default:
        return faExclamationCircle;
    }
  };

  return (
    <section className="bg-gray-900 p-6 rounded-lg shadow-lg mb-8">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <FontAwesomeIcon icon={getIcon()} className="mr-3 text-blue-400" />
        {title} ({alerts.length})
      </h3>
      <div className="space-y-4">
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <AlertItem
              key={alert.id}
              alert={alert}
              latestRates={latestRates}
              handleToggleStatus={handleToggleStatus}
              onDeleteAlert={onDeleteAlert}
            />
          ))
        ) : (
          <p className="text-gray-500 text-center py-4">
            No {title.toLowerCase()} found.
          </p>
        )}
      </div>
    </section>
  );
};

export default AlertList;
