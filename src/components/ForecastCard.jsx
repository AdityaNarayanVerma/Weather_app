import React from "react";

export default function ForecastCard({ day }) {
  const date = new Date(day.date).toLocaleDateString("en-US", {
    weekday: "short",
  });
  return (
    <div className="forecast-card text-center mx-2 p-3 rounded">
      <p className="fw-bold mb-1">{date}</p>
      <img src={day.day.condition.icon} alt="icon" />
      <p className="mb-0">{day.day.avgtemp_c}°C</p>
    </div>
  );
}
