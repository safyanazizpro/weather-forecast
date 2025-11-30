import { WeatherData } from "@/lib/types";
import { GlassCard } from "../ui/GlassCard";
import { Droplets, Wind, Eye, Gauge, Sunrise, Sunset } from "lucide-react";

interface WeatherDetailsProps {
    data: WeatherData;
}

export function WeatherDetails({ data }: WeatherDetailsProps) {
    const {
        main: { humidity, pressure },
        wind: { speed },
        visibility,
        sys: { sunrise, sunset },
    } = data;

    const formatTime = (timestamp: number) => {
        return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const details = [
        {
            icon: Droplets,
            label: "Humidity",
            value: `${humidity}%`,
        },
        {
            icon: Wind,
            label: "Wind Speed",
            value: `${Math.round(speed)} m/s`,
        },
        {
            icon: Eye,
            label: "Visibility",
            value: `${(visibility / 1000).toFixed(1)} km`,
        },
        {
            icon: Gauge,
            label: "Pressure",
            value: `${pressure} hPa`,
        },
        {
            icon: Sunrise,
            label: "Sunrise",
            value: formatTime(sunrise),
        },
        {
            icon: Sunset,
            label: "Sunset",
            value: formatTime(sunset),
        },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
            {details.map((item, index) => (
                <GlassCard
                    key={index}
                    className="flex flex-col items-center justify-center p-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                >
                    <item.icon className="w-6 h-6 text-white/70 mb-2" />
                    <span className="text-sm text-white/60 mb-1">{item.label}</span>
                    <span className="text-lg font-semibold text-white">{item.value}</span>
                </GlassCard>
            ))}
        </div>
    );
}
