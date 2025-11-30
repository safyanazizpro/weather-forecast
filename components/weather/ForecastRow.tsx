import { ForecastData } from "@/lib/types";
import { GlassCard } from "../ui/GlassCard";
import { motion } from "framer-motion";

interface ForecastRowProps {
    data: ForecastData;
}

export function ForecastRow({ data }: ForecastRowProps) {
    // Filter to get one forecast per day (approx) or just show the next few intervals
    // For now, let's show the next 8 intervals (24 hours)
    const forecastList = data.list.slice(0, 8);

    return (
        <div className="w-full overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex space-x-4 min-w-max px-2">
                {forecastList.map((item, index) => {
                    const date = new Date(item.dt * 1000);
                    const time = date.toLocaleTimeString("en-US", {
                        hour: "numeric",
                        hour12: true,
                    });

                    return (
                        <GlassCard
                            key={item.dt}
                            className="flex flex-col items-center justify-center min-w-[100px] py-4 px-2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * index }}
                        >
                            <span className="text-sm text-white/70 mb-2">{time}</span>
                            <img
                                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                                alt={item.weather[0].description}
                                className="w-10 h-10 mb-2"
                            />
                            <span className="text-lg font-bold text-white">
                                {Math.round(item.main.temp)}°
                            </span>
                        </GlassCard>
                    );
                })}
            </div>
        </div>
    );
}
