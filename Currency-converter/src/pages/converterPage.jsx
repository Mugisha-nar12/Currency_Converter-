import React from "react";
import CurrencyConverter from "../components/CurrencyConverter";
import FavoritePairs from "../components/FavoritePairs";
import { useOutletContext } from "react-router-dom";

const ConverterPage = () => {
  const { latestRates, currencySymbols } = useOutletContext();

  if (!latestRates || !currencySymbols) {
    return (
      <div className="text-center p-8">
        No currency data available. Please provide valid 'rates' and 'symbols'
        props.
      </div>
    );
  }

  return (
    <>
      <CurrencyConverter rates={latestRates} symbols={currencySymbols} />
      <FavoritePairs />
    </>
  );
};

export default ConverterPage;
