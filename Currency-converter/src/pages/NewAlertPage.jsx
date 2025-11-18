import React, { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { fetchCurrencySymbols } from "../api/currencyService";

function NewAlertPage() {
  const { handleAddAlert } = useOutletContext();
  const [currency1, setCurrency1] = useState("USD");
  const [currency2, setCurrency2] = useState("EUR");
  const [targetRate, setTargetRate] = useState("");
  const [currencySymbols, setCurrencySymbols] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getCurrencySymbols = async () => {
      try {
        const symbols = await fetchCurrencySymbols();
        setCurrencySymbols(Object.keys(symbols));
      } catch (error) {
        console.error("Failed to fetch currency symbols:", error);
        setError("Failed to fetch currency symbols. Please try again later.");
      }
    };

    getCurrencySymbols();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (targetRate) {
      const newAlert = {
        id: Date.now(),
        currency: `${currency1}/${currency2}`,
        targetRate: parseFloat(targetRate),
        status: "active",
      };
      handleAddAlert(newAlert);
      navigate("/alerts");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Create New Alert
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="currency"
              className="block text-sm font-medium text-gray-700"
            >
              From Currency
            </label>
            {error ? (
              <p className="text-red-500">{error}</p>
            ) : (
              <select
                id="currency1"
                value={currency1}
                onChange={(e) => setCurrency1(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              >
                {currencySymbols.map((symbol) => (
                  <option key={symbol} value={symbol}>
                    {symbol}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div>
            <label
              htmlFor="currency2"
              className="block text-sm font-medium text-gray-700"
            >
              To Currency
            </label>
            {error ? (
              <p className="text-red-500">{error}</p>
            ) : (
              <select
                id="currency2"
                value={currency2}
                onChange={(e) => setCurrency2(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              >
                {currencySymbols.map((symbol) => (
                  <option key={symbol} value={symbol}>
                    {symbol}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div>
            <label
              htmlFor="targetRate"
              className="block text-sm font-medium text-gray-700"
            >
              Target Rate
            </label>
            <input
              type="number"
              id="targetRate"
              value={targetRate}
              onChange={(e) => setTargetRate(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              placeholder="Enter target rate"
            />
          </div>
          <button
            type="submit"
            className="flex w-full justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Create Alert
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewAlertPage;
