import { toBanglaDigits } from "@/src/utils/banglaDate";
import { useEffect, useState } from "react";

// English to Bangla month mapping (Islamic months)
const islamicMonthsBangla: Record<string, string> = {
    Muharram: "মুহাররম",
    Safar: "সফর",
    "Rabi' al-Awwal": "রবিউল আউয়াল",
    "Rabi' al-Thani": "রবিউস সানি",
    "Jumada al-Ula": "জমাদিউল আউয়াল",
    "Jumada al-Akhirah": "জমাদিউস সানি",
    Rajab: "রজব",
    "Sha'ban": "শাবান",
    Ramadan: "রমজান",
    Shawwal: "শাওয়াল",
    "Dhu al-Qi'dah": "জিলকদ",
    "Dhu al-Hijjah": "জিলহজ্জ",
};

interface HijriDateInfo {
    day: string;
    month: string;
    year: string;
    fullDate: string;
}

export function useHijriDate(date: Date | undefined) {
    const [hijriDate, setHijriDate] = useState<HijriDateInfo | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!date) return;

        const fetchHijriDate = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // Format date as DD-MM-YYYY
                const day = date.getDate().toString().padStart(2, "0");
                const month = (date.getMonth() + 1).toString().padStart(2, "0");
                const year = date.getFullYear();
                const dateStr = `${day}-${month}-${year}`;

                const response = await fetch(
                    `http://api.aladhan.com/v1/gToH?date=${dateStr}`
                );
                const data = await response.json();

                if (data.code === 200 && data.data && data.data.hijri) {
                    const { day, month, year } = data.data.hijri;

                    // Map English month to Bangla
                    const banglaMonth = islamicMonthsBangla[month.en] || month.en;
                    const banglaDay = toBanglaDigits(parseInt(day));
                    const banglaYear = toBanglaDigits(parseInt(year));

                    setHijriDate({
                        day: banglaDay,
                        month: banglaMonth,
                        year: banglaYear,
                        fullDate: `${banglaDay} ${banglaMonth} ${banglaYear}`,
                    });
                }
            } catch (err) {
                console.error("Error fetching Hijri date:", err);
                setError("হিজরি তারিখ লোড করা যায়নি");
            } finally {
                setIsLoading(false);
            }
        };

        fetchHijriDate();
    }, [date]);

    return { hijriDate, isLoading, error };
}

export function useHijriMonth(month: number, year: number) {
    const [hijriMonthData, setHijriMonthData] = useState<Record<
        string,
        HijriDateInfo
    > | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchHijriMonth = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(
                    `http://api.aladhan.com/v1/gToHCalendar/${month}/${year}`
                );
                const data = await response.json();

                if (data.code === 200 && data.data) {
                    const monthMap: Record<string, HijriDateInfo> = {};

                    // API returns data array where each item has 'gregorian' and 'hijri' objects
                    data.data.forEach((item: any) => {
                        const gDay = parseInt(item.gregorian.day).toString(); // "01" -> "1"
                        const { day, month, year } = item.hijri;

                        const banglaMonth = islamicMonthsBangla[month.en] || month.en;
                        const banglaDay = toBanglaDigits(parseInt(day));
                        const banglaYear = toBanglaDigits(parseInt(year));

                        monthMap[gDay] = {
                            day: banglaDay,
                            month: banglaMonth,
                            year: banglaYear,
                            fullDate: `${banglaDay} ${banglaMonth} ${banglaYear}`,
                        };
                    });

                    setHijriMonthData(monthMap);
                }
            } catch (err) {
                console.error("Error fetching Hijri month data:", err);
                setError("হিজরি তারিখ লোড করা যায়নি");
            } finally {
                setIsLoading(false);
            }
        };

        fetchHijriMonth();
    }, [month, year]);

    return { hijriMonthData, isLoading, error };
}
