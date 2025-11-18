import React from "react";

const StatsCard = ({
  title,
  value,
  description,
  colorClass = "text-white",
}) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-start justify-center min-h-[120px]">
    <p className="text-sm text-gray-400 mb-1">{title}</p>
    <h3 className={`text-4xl font-bold ${colorClass} mb-2`}>{value}</h3>
    <p className="text-xs text-gray-500">{description}</p>
  </div>
);

const StatsCards = ({
  activeAlertsCount,
  triggeredTodayCount,
  thisMonthCount,
}) => {
  // Calculate accuracy rate (example: active alerts / total alerts)
  const totalAlerts = activeAlertsCount + triggeredTodayCount + thisMonthCount; // Simplified
  const accuracyRate =
    totalAlerts > 0 ? Math.round((activeAlertsCount / totalAlerts) * 100) : 0;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <StatsCard
        title="Active Alerts"
        value={activeAlertsCount}
        description="Currently monitoring"
        colorClass="text-blue-400"
      />
      <StatsCard
        title="Triggered Today"
        value={triggeredTodayCount}
        description="Alerts that fired today"
        colorClass="text-green-400"
      />
      <StatsCard
        title="This Month"
        value={thisMonthCount}
        description="Total alerts this month"
        colorClass="text-purple-400"
      />
      <StatsCard
        title="Accuracy Rate"
        value={`${accuracyRate}%`}
        description="Of your target levels"
        colorClass="text-yellow-400"
      />
    </section>
  );
};

export default StatsCards;
