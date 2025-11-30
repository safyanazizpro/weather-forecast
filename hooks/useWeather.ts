import { useState, useEffect } from "react";
import { WeatherData, ForecastData } from "@/lib/types";
import {
    getCurrentWeather,
    getForecast,
    getWeatherByCoords,
    getForecastByCoords,
} from "@/lib/api";
import { DEFAULT_CITY } from "@/constants/defaults";

export function useWeather() {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [forecast, setForecast] = useState<ForecastData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchWeather = async (city: string) => {
        try {
            setLoading(true);
            setError(null);
            const [weatherData, forecastData] = await Promise.all([
                getCurrentWeather(city),
                getForecast(city),
            ]);
            setWeather(weatherData);
            setForecast(forecastData);
        } catch (err) {
            setError("Failed to fetch weather data. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchWeatherByLocation = async (lat: number, lon: number) => {
        try {
            setLoading(true);
            setError(null);
            const [weatherData, forecastData] = await Promise.all([
                getWeatherByCoords(lat, lon),
                getForecastByCoords(lat, lon),
            ]);
            setWeather(weatherData);
            setForecast(forecastData);
        } catch (err) {
            setError("Failed to fetch weather data. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Try to get user's location first
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeatherByLocation(
                        position.coords.latitude,
                        position.coords.longitude
                    );
                },
                (err) => {
                    // If denied or error, fallback to default city
                    console.warn("Geolocation denied or failed, using default city", err);
                    fetchWeather(DEFAULT_CITY);
                }
            );
        } else {
            fetchWeather(DEFAULT_CITY);
        }
    }, []);

    return { weather, forecast, loading, error, fetchWeather };
}
