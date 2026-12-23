import "server-only";

// 서울 날씨 (Open-Meteo, API 키 불필요). 10분간 캐시합니다.
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.978&timezone=Asia%2FSeoul&forecast_days=1" +
  "&current=temperature_2m,apparent_temperature,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max";

// WMO 날씨 코드: [코드 상한, 아이콘, 설명]
const CODES: [number, string, string][] = [
  [0, "☀️", "맑음"],
  [2, "🌤️", "구름 조금"],
  [3, "☁️", "흐림"],
  [48, "🌫️", "안개"],
  [57, "🌦️", "이슬비"],
  [67, "🌧️", "비"],
  [77, "🌨️", "눈"],
  [82, "🌧️", "소나기"],
  [86, "🌨️", "소낙눈"],
  [99, "⛈️", "뇌우"],
];

export type Weather = { icon: string; label: string; temp: number; feels: number; min: number; max: number; rain: number };

export async function getWeather(): Promise<Weather | null> {
  try {
    const res = await fetch(URL, { next: { revalidate: 600 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(String(res.status));
    const { current, daily } = await res.json();
    const [, icon, label] = CODES.find(([max]) => current.weather_code <= max) ?? CODES[2];
    return {
      icon,
      label,
      temp: Math.round(current.temperature_2m),
      feels: Math.round(current.apparent_temperature),
      min: Math.round(daily.temperature_2m_min[0]),
      max: Math.round(daily.temperature_2m_max[0]),
      rain: daily.precipitation_probability_max[0] ?? 0,
    };
  } catch (error) {
    console.error("날씨 조회 실패:", error instanceof Error ? error.message : error);
    return null;
  }
}
