import { toBanglaDigits } from "@/src/utils/banglaDate";
import { useEffect, useState } from "react";

// Dhaka, Bangladesh coordinates
const DHAKA_LAT = 23.8103;
const DHAKA_LNG = 90.4125;

export interface WeatherData {
    temperature: string;
    weatherCode: number;
    humidity: string;
    windSpeed: string;
    description: string;
    icon: string;
}

interface WeatherState {
    weather: WeatherData | null;
    isLoading: boolean;
    error: string | null;
}

// WMO Weather interpretation codes (WW)
// https://open-meteo.com/en/docs
const weatherCodeMap: { [key: number]: { label: string; icon: string } } = {
    0: { label: "পরিষ্কার আকাশ", icon: "weather-sunny" },
    1: { label: "প্রধানত পরিষ্কার", icon: "weather-partly-cloudy" },
    2: { label: "আংশিক মেঘলা", icon: "weather-partly-cloudy" },
    3: { label: "মেঘলা", icon: "weather-cloudy" },
    45: { label: "কুয়াশা", icon: "weather-fog" },
    48: { label: "কুয়াশাচ্ছন্ন", icon: "weather-fog" },
    51: { label: "হালকা ঝিরি বৃষ্টি", icon: "weather-rainy" },
    53: { label: "মধ্যম ঝিরি বৃষ্টি", icon: "weather-rainy" },
    55: { label: "ঘন ঝিরি বৃষ্টি", icon: "weather-rainy" },
    61: { label: "হালকা বৃষ্টি", icon: "weather-pouring" },
    63: { label: "মধ্যম বৃষ্টি", icon: "weather-pouring" },
    65: { label: "ভারী বৃষ্টি", icon: "weather-pouring" },
    80: { label: "হালকা বৃষ্টিপাত", icon: "weather-rainy" },
    81: { label: "মধ্যম বৃষ্টিপাত", icon: "weather-rainy" },
    82: { label: "ভারী বৃষ্টিপাত", icon: "weather-pouring" },
    95: { label: "বজ্রবৃষ্টি", icon: "weather-lightning" },
    96: { label: "শিলাসহ বজ্রবৃষ্টি", icon: "weather-lightning-rainy" },
    99: { label: "ভারী শিলাসহ বজ্রবৃষ্টি", icon: "weather-lightning-rainy" },
};

function getWeatherInfo(code: number): { label: string; icon: string } {
    return weatherCodeMap[code] || { label: "অজানা আবহাওয়া", icon: "weather-cloudy" };
}

export function useWeather() {
    const [state, setState] = useState<WeatherState>({
        weather: null,
        isLoading: true,
        error: null,
    });

    const fetchWeather = async () => {
        try {
            setState((prev) => ({ ...prev, isLoading: true, error: null }));
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${DHAKA_LAT}&longitude=${DHAKA_LNG}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FDhaka`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.current) {
                const {
                    temperature_2m,
                    relative_humidity_2m,
                    weather_code,
                    wind_speed_10m,
                } = data.current;

                const { label, icon } = getWeatherInfo(weather_code);

                setState({
                    weather: {
                        temperature: toBanglaDigits(Math.round(temperature_2m)),
                        humidity: toBanglaDigits(relative_humidity_2m),
                        windSpeed: toBanglaDigits(Math.round(wind_speed_10m)),
                        weatherCode: weather_code,
                        description: label,
                        icon: icon,
                    },
                    isLoading: false,
                    error: null,
                });
            } else {
                throw new Error("Invalid data format");
            }
        } catch (error) {
            console.error("Error fetching weather:", error);
            setState((prev) => ({
                ...prev,
                isLoading: false,
                error: "আবহাওয়া তথ্য লোড করা যায়নি",
            }));
        }
    };

    useEffect(() => {
        fetchWeather();
    }, []);

    return { ...state, refetch: fetchWeather };
}
