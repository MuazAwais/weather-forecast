import axios from "axios";
import { WeatherData, ForecastData } from "../types/weather";

// Ensure the baseURL is correct (remove any trailing 'v' that might cause 404 errors)
const getBaseURL = () => {
    const url = process.env.NEXT_PUBLIC_API_URL || "https://api.openweathermap.org/data/2.5";
    // Fix common URL issues: remove trailing 'v', ensure correct path
    return url.replace(/\/data\/2\.5v/, "/data/2.5").replace(/\/$/, "");
};

export const api = axios.create({
    baseURL: getBaseURL(),
    timeout: 10000,
});

export const getCurrentWeather = async (city: string): Promise<WeatherData> => {
    const response = await api.get(
        `/weather?q=${encodeURIComponent(city)}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
    );
    return response.data;
};

export const getForecastWeather = async (city: string): Promise<ForecastData> => {
    const response = await api.get(
        `/forecast?q=${encodeURIComponent(city)}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
    );
    return response.data;
};

export const getWeatherByCoordinates = async (lat: number, lon: number): Promise<WeatherData> => {
    const response = await api.get(
        `/weather?lat=${lat}&lon=${lon}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
    );
    if (response.status === 200) {
        return response.data;
    } else {
        throw new Error("Failed to fetch weather data");
    }
};