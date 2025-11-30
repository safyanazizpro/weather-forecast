"use client";

import { useEffect, useState } from "react";
import { useWeather } from "@/hooks/useWeather";
import { SearchBar } from "@/components/search/SearchBar";
import { CurrentWeather } from "@/components/weather/CurrentWeather";
import { WeatherDetails } from "@/components/weather/WeatherDetails";
import { ForecastRow } from "@/components/weather/ForecastRow";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { weather, forecast, loading, error, fetchWeather } = useWeather();
  const [bgClass, setBgClass] = useState("bg-weather-sunny");

  useEffect(() => {
    if (weather) {
      const main = weather.weather[0].main.toLowerCase();
      const isNight =
        weather.dt > weather.sys.sunset || weather.dt < weather.sys.sunrise;

      if (isNight) {
        setBgClass("bg-weather-night");
      } else if (main.includes("rain") || main.includes("drizzle")) {
        setBgClass("bg-weather-rainy");
      } else if (main.includes("cloud")) {
        setBgClass("bg-weather-cloudy");
      } else if (main.includes("snow")) {
        setBgClass("bg-weather-snowy");
      } else {
        setBgClass("bg-weather-sunny");
      }
    }
  }, [weather]);

  return (
    <main
      className={cn(
        "min-h-screen w-full transition-all duration-1000 ease-in-out flex flex-col items-center p-4 md:p-8",
        bgClass
      )}
    >
      <div className="w-full max-w-4xl space-y-8">
        <SearchBar onSearch={fetchWeather} />

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-[60vh] text-white"
            >
              <Loader2 className="w-12 h-12 animate-spin mb-4" />
              <p className="text-xl font-medium animate-pulse">
                Fetching weather data...
              </p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center justify-center h-[60vh]"
            >
              <div className="bg-red-500/20 backdrop-blur-md border border-red-500/30 p-6 rounded-2xl text-white text-center">
                <p className="text-lg font-semibold">{error}</p>
              </div>
            </motion.div>
          ) : (
            weather &&
            forecast && (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <CurrentWeather data={weather} />
                <ForecastRow data={forecast} />
                <WeatherDetails data={weather} />
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
