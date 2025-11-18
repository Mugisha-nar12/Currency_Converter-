const API_KEY = import.meta.env.VITE_EXCHANGE_RATE_API_KEY;

const BASE_URL = "/api";

export const fetchLatestRates = async (baseCurrency = 'USD') => {
  try {
    const response = await fetch(`${BASE_URL}/latest?base_currency=${baseCurrency}`, {
      headers: {
        'apikey': API_KEY
      }
    });
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }
    const data = await response.json();
    if (!data || !data.data) {
      throw new Error("Invalid API response format: missing data property");
    }
    return data.data;
  } catch (error) {
    console.error("Failed to fetch latest rates:", error);
    throw error;
  }
};

export const fetchCurrencySymbols = async () => {
  try {
    const response = await fetch(`${BASE_URL}/currencies`, {
      headers: {
        'apikey': API_KEY
      }
    });
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }
    const data = await response.json();
    if (!data || !data.data) {
      throw new Error("Invalid API response format: missing data property");
    }
    return data.data;
  } catch (error) {
    console.error("Failed to fetch currency symbols:", error);
    throw error;
  }
};