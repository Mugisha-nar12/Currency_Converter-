import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faTrashAlt,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

const AlertItem = ({
  alert,
  latestRates,
  handleToggleStatus,
  onDeleteAlert,
}) => {
  const isTriggered = alert.status === "triggered";
  const isActive = alert.status === "active";

  const [baseCurrency, targetCurrency] = alert.currency.split("/");
  const currentRate =
    latestRates?.[targetCurrency] / latestRates?.[baseCurrency];

  return (
    <div
      className={`
      flex items-center justify-between p-4 rounded-lg
      ${isTriggered ? "bg-green-900/30 border border-green-700" : "bg-gray-800"}
      ${!isTriggered && "hover:bg-gray-700 transition-colors duration-200"}
    `}
    >
      <div className="flex items-center flex-grow">
        {isTriggered ? (
          <FontAwesomeIcon
            icon={faCheckCircle}
            className="text-green-500 text-xl mr-4"
          />
        ) : (
          <FontAwesomeIcon
            icon={faBell}
            className="text-blue-400 text-xl mr-4"
          />
        )}
        <div>
          <h4
            className={`text-lg font-semibold ${
              isTriggered ? "text-green-300" : "text-white"
            }`}
          >
            {alert.currency}{" "}
            {alert.targetRate > (currentRate || 0) ? "High" : "Low"} Alert
          </h4>
          <p
            className={`text-sm ${
              isTriggered ? "text-green-400" : "text-gray-400"
            }`}
          >
            {isTriggered
              ? alert.description
              : `Alert when ${alert.currency} goes ${
                  alert.targetRate > (currentRate || 0) ? "above" : "below"
                } ${alert.targetRate}`}
          </p>
          {!isTriggered && (
            <p className="text-xs text-gray-500 mt-1">
              Current: {currentRate ? currentRate.toFixed(4) : "N/A"} • Created:{" "}
              {new Date(alert.id).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-4 ml-4">
        {isTriggered && (
          <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            Triggered
          </span>
        )}
        {!isTriggered && (
          <div className="flex items-center">
            <span className="text-gray-400 text-sm mr-2">{alert.currency}</span>
            <label
              htmlFor={`toggle-${alert.id}`}
              className="flex items-center cursor-pointer"
            >
              <div className="relative">
                <input
                  type="checkbox"
                  id={`toggle-${alert.id}`}
                  className="sr-only peer"
                  checked={isActive}
                  onChange={() => handleToggleStatus(alert.id)}
                />
                <div className="block bg-gray-600 w-14 h-8 rounded-full peer-checked:bg-green-500"></div>
                <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-300 ease-in-out peer-checked:translate-x-full"></div>
              </div>
            </label>
          </div>
        )}
        <button
          onClick={() => onDeleteAlert(alert.id)}
          className="text-gray-500 hover:text-red-500 transition-colors duration-200"
          aria-label={`Delete ${alert.currency} alert`}
        >
          <FontAwesomeIcon icon={faTrashAlt} className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default AlertItem;
