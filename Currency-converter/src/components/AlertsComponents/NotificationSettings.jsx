import React from "react";

const NotificationToggle = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-700 last:border-b-0">
    <div>
      <h4 className="text-lg font-medium text-white">{label}</h4>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
    <label
      htmlFor={`toggle-${label.replace(/\s/g, "-")}`}
      className="flex items-center cursor-pointer"
    >
      <div className="relative">
        <input
          type="checkbox"
          id={`toggle-${label.replace(/\s/g, "-")}`}
          className="sr-only"
          checked={checked}
          onChange={onChange}
        />
        <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
        <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-300 ease-in-out"></div>
      </div>
    </label>
    <style jsx>{`
      input:checked + .block {
        background-color: #22c55e; /* green-500 */
      }
      input:checked + .block + .dot {
        transform: translateX(100%);
      }
    `}</style>
  </div>
);

const NotificationSettings = ({ settings, onToggleSetting }) => {
  return (
    <section className="bg-gray-900 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold text-white mb-6">
        Notification Settings
      </h3>
      <div className="space-y-2">
        <NotificationToggle
          label="Email Notifications"
          description="Receive alerts via email"
          checked={settings.email}
          onChange={() => onToggleSetting("email")}
        />
        <NotificationToggle
          label="Push Notifications"
          description="Get instant browser notifications"
          checked={settings.push}
          onChange={() => onToggleSetting("push")}
        />
        <NotificationToggle
          label="SMS Alerts"
          description="Receive critical alerts via SMS"
          checked={settings.sms}
          onChange={() => onToggleSetting("sms")}
        />
      </div>
    </section>
  );
};

export default NotificationSettings;
