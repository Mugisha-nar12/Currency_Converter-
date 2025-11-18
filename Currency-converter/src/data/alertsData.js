export const initialAlerts = [
  {
    id: 'eur-usd-high',
    currencyPair: 'EUR/USD',
    type: 'high',
    targetLevel: 1.1,
    currentValue: 1.0992,
    description: 'Alert when EUR/USD goes above 1.1',
    createdDate: '2024-01-15',
    status: 'active', 
  },
  {
    id: 'gbp-weakness',
    currencyPair: 'GBP/USD',
    type: 'low',
    targetLevel: 1.25,
    currentValue: 1.2734,
    description: 'Alert when GBP/USD goes below 1.25',
    createdDate: '2024-01-14',
    status: 'active',
  },
  {
    id: 'jpy-strength',
    currencyPair: 'USD/JPY',
    type: 'high',
    targetLevel: 115,
    currentValue: 115.20, 
    description: 'Triggered when USD/JPY went above 115',
    createdDate: '2024-01-10',
    status: 'triggered',
  },

];

export const initialNotificationSettings = {
  email: true,
  push: true,
  sms: false,
};