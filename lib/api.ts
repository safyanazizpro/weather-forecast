import axios from "axios";
import { WeatherData, ForecastData } from "./types";

export const getCurrentWeather = async (city: string): Promise<WeatherData> => {
    const response = await axios.get<WeatherData>(`/api/weather?city=${city}`);
    return response.data;
};

export const getForecast = async (city: string): Promise<ForecastData> => {
    const response = await axios.get<ForecastData>(`/api/forecast?city=${city}`);
    return response.data;
};

export const getWeatherByCoords = async (
    lat: number,
    lon: number
): Promise<WeatherData> => {
    const response = await axios.get<WeatherData>(`/api/weather?lat=${lat}&lon=${lon}`);
    return response.data;
};

export const getForecastByCoords = async (
    lat: number,
    lon: number
): Promise<ForecastData> => {
    const response = await axios.get<ForecastData>(`/api/forecast?lat=${lat}&lon=${lon}`);
    return response.data;
};
