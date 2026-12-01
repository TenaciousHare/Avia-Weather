import type { z } from "zod";
import { MetarSchema, StationSchema, TafSchema } from "./types";

async function fetchAvwx<T>(
  type: string,
  icao: string,
  schema: z.ZodType<T>,
): Promise<T> {
  const res = await fetch(`/api/avwx?type=${type}&icao=${icao}`);
  if (!res.ok) throw new Error(`Błąd API: ${res.status}`);
  // res.json() zwraca any; unknown zmusza do sprawdzenia, zanim dane trafią dalej
  const dane: unknown = await res.json();
  return schema.parse(dane);
}
export const fetchMetar = (icao: string) =>
  fetchAvwx("metar", icao, MetarSchema);

export const fetchTaf = (icao: string) => fetchAvwx("taf", icao, TafSchema);
export const fetchStation = (icao: string) =>
  fetchAvwx("station", icao, StationSchema);
