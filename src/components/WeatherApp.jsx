import React, { useEffect, useState } from "react";
import { API_KEY, API_URL } from "../config";
import WeatherCard from "./WeatherCard";
import ForecastCard from "./ForecastCard";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (q) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/forecast.json?key=${API_KEY}&q=${q}&days=7&aqi=yes`
      );
      const data = await res.json();
      setWeather(data);
      setForecast(data.forecast.forecastday);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const getBackground = () => {
    if (!weather) return "weather-clear";
    const condition = weather.current.condition.text.toLowerCase();
    if (condition.includes("rain")) return "weather-rain";
    if (condition.includes("cloud")) return "weather-cloudy";
    if (condition.includes("snow")) return "weather-snow";
    if (condition.includes("storm")) return "weather-storm";
    return "weather-clear";
  };

  return (
    <div
      className={`weather-app d-flex align-items-center justify-content-center min-vh-100 ${getBackground()}`}
    >
      <div
        className="card shadow-lg text-white bg-transparent border-0 p-4"
        style={{ width: "28rem" }}
      >
        {/* Search */}
        <div className="input-group mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="btn btn-light" onClick={() => fetchWeather(city)}>
            Search
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-light" role="status"></div>
          </div>
        ) : weather ? (
          <>
            <WeatherCard weather={weather} />
            <h5 className="mt-4">7-Day Forecast</h5>
            <div className="d-flex overflow-auto mt-3 pb-2 forecast-scroll">
              {forecast.map((day, i) => (
                <ForecastCard key={i} day={day} />
              ))}
            </div>
          </>
        ) : (
          <p className="text-center">City not found</p>
        )}
      </div>
    </div>
  );
}
