import React from "react";

export default function WeatherCard({ weather }) {
  return (
    <div className="text-center">
      <h2>
        {weather.location.name}, {weather.location.country}
      </h2>
      <img src={weather.current.condition.icon} alt="icon" className="mb-2" />
      <h1 className="display-1 fw-bold">{weather.current.temp_c}°</h1>
      <p className="lead">{weather.current.condition.text}</p>
      <div className="d-flex justify-content-around mt-4">
        <div>
          <p className="mb-0">🌡 Feels</p>
          <strong>{weather.current.feelslike_c}°</strong>
        </div>
        <div>
          <p className="mb-0">💨 Wind</p>
          <strong>{weather.current.wind_kph} kph</strong>
        </div>
        <div>
          <p className="mb-0">💧 Humidity</p>
          <strong>{weather.current.humidity}%</strong>
        </div>
      </div>
    </div>
  );
}
