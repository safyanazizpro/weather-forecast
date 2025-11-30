import { WeatherData } from "@/lib/types";
import { GlassCard } from "../ui/GlassCard";
import { MapPin, ArrowUp, ArrowDown } from "lucide-react";

interface CurrentWeatherProps {
    data: WeatherData;
}

export function CurrentWeather({ data }: CurrentWeatherProps) {
    const {
        name,
        main: { temp, temp_min, temp_max },
        weather,
        sys: { country },
    } = data;

    const weatherMain = weather[0]?.main || "Clear";
    const weatherDesc = weather[0]?.description || "Clear sky";
    const iconCode = weather[0]?.icon;

    return (
        <GlassCard className="flex flex-col items-center justify-center text-center py-10">
            <div className="flex items-center space-x-2 text-white/80 mb-4">
                <MapPin className="w-5 h-5" />
                <h2 className="text-2xl font-semibold tracking-wide">
                    {name}, {country}
                </h2>
            </div>

            <div className="flex flex-col items-center my-6">
                {/* We'll replace this with a Lottie animation later */}
                <img
                    src={`https://openweathermap.org/img/wn/${iconCode}@4x.png`}
                    alt={weatherDesc}
                    className="w-32 h-32 drop-shadow-2xl"
                />
                <h1 className="text-8xl font-bold text-white tracking-tighter">
                    {Math.round(temp)}°
                </h1>
                <p className="text-xl text-white/90 font-medium capitalize mt-2">
                    {weatherDesc}
                </p>
            </div>

            <div className="flex items-center space-x-8 text-white/80 mt-4">
                <div className="flex items-center space-x-1">
                    <ArrowUp className="w-4 h-4" />
                    <span className="text-lg font-medium">{Math.round(temp_max)}°</span>
                </div>
                <div className="flex items-center space-x-1">
                    <ArrowDown className="w-4 h-4" />
                    <span className="text-lg font-medium">{Math.round(temp_min)}°</span>
                </div>
            </div>
        </GlassCard>
    );
}
