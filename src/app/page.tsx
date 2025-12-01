"use client";

import { useState, FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentWeather, fetchForecastWeather, clearError } from "../store/weatherSlice";
import { AppDispatch, RootState } from "../store/store";
import { ForecastData } from "../types/weather";

export default function Home() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const weather = useSelector((state: RootState) => state.weather);
  const { currentWeather, forecastWeather, loading, error } = weather;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!city.trim()) return;

    dispatch(clearError());
    await dispatch(fetchCurrentWeather(city.trim()));
    await dispatch(fetchForecastWeather(city.trim()));
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Weather Forecast App
        </h1>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name (e.g., London, New York)"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent text-lg"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !city.trim()}
              className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg"
            >
              {loading ? "Loading..." : "Get Weather"}
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {/* Current Weather */}
        {currentWeather && (
          <div className="bg-white rounded-xl shadow-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  {currentWeather.name}, {currentWeather.sys.country}
                </h2>
                <p className="text-gray-600">{formatDate(currentWeather.dt)}</p>
              </div>
              <div className="text-right">
                <img
                  src={`https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`}
                  alt={currentWeather.weather[0].description}
                  className="w-20 h-20"
                />
                <p className="text-gray-600 capitalize">
                  {currentWeather.weather[0].description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center">
                <p className="text-5xl font-bold text-blue-600">
                  {Math.round(currentWeather.main.temp)}°
                </p>
                <p className="text-gray-600 text-sm">Temperature</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-gray-800">
                  {Math.round(currentWeather.main.feels_like)}°
                </p>
                <p className="text-gray-600 text-sm">Feels Like</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-gray-800">
                  {currentWeather.main.humidity}%
                </p>
                <p className="text-gray-600 text-sm">Humidity</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-gray-800">
                  {currentWeather.wind.speed} m/s
                </p>
                <p className="text-gray-600 text-sm">Wind Speed</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <p className="text-gray-600 text-sm">Min / Max</p>
                <p className="text-lg font-semibold text-gray-800">
                  {Math.round(currentWeather.main.temp_min)}° / {Math.round(currentWeather.main.temp_max)}°
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Pressure</p>
                <p className="text-lg font-semibold text-gray-800">
                  {currentWeather.main.pressure} hPa
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Sunrise</p>
                <p className="text-lg font-semibold text-gray-800">
                  {formatTime(currentWeather.sys.sunrise)}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Sunset</p>
                <p className="text-lg font-semibold text-gray-800">
                  {formatTime(currentWeather.sys.sunset)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Forecast Weather */}
        {forecastWeather && (
          <div className="bg-white rounded-xl shadow-2xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              5-Day Forecast for {forecastWeather.city.name}
            </h2>
            <div className="space-y-4">
              {forecastWeather.list.slice(0, 5).map((item: ForecastData["list"][0], index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                      alt={item.weather[0].description}
                      className="w-12 h-12"
                    />
                    <div>
                      <p className="font-semibold text-gray-800">
                        {new Date(item.dt_txt).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-gray-600 capitalize">
                        {item.weather[0].description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-800">
                        {Math.round(item.main.temp)}°
                      </p>
                      <p className="text-sm text-gray-600">
                        {Math.round(item.main.temp_min)}° / {Math.round(item.main.temp_max)}°
                      </p>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>Humidity: {item.main.humidity}%</p>
                      <p>Wind: {item.wind.speed} m/s</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!currentWeather && !loading && !error && (
          <div className="bg-white rounded-xl shadow-xl p-8 text-center">
            <p className="text-gray-600 text-lg">
              Enter a city name above to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
