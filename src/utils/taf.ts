import type { ForecastType } from "../types";

export function describeForecastType(code: ForecastType | null): string {
  if (code === null) return "brak danych";
  const forecastTypeMap: Record<ForecastType, string> = {
    FROM: "od",
    BECMG: "stopniowa zmiana",
    TEMPO: "przejściowo",
    INTER: "okresowo",
  };
  return forecastTypeMap[code];
}
