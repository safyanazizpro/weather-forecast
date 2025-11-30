import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { WEATHER_API_BASE_URL } from "@/constants/defaults";

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get("city");
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");

    if (!API_KEY) {
        return NextResponse.json(
            { error: "API Key is not configured" },
            { status: 500 }
        );
    }

    try {
        let url: string;

        if (lat && lon) {
            url = `${WEATHER_API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
        } else if (city) {
            url = `${WEATHER_API_BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`;
        } else {
            return NextResponse.json(
                { error: "Either city or lat/lon is required" },
                { status: 400 }
            );
        }

        const response = await axios.get(url);
        return NextResponse.json(response.data);
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || "Failed to fetch forecast data" },
            { status: error.response?.status || 500 }
        );
    }
}
