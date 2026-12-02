import { z } from "zod";

export const FlightRulesSchema = z.enum(["VFR", "MVFR", "IFR", "LIFR"]);
export type FlightRules = z.infer<typeof FlightRulesSchema>;
// wartość spoza listy (albo brak pola) nie psuje całej karty, tylko zamienia się w null
const flightRules = FlightRulesSchema.nullable().catch(null);

export const ForecastTypeSchema = z.enum(["FROM", "BECMG", "TEMPO", "INTER"]);

export type ForecastType = z.infer<typeof ForecastTypeSchema>;

const forecastType = ForecastTypeSchema.nullable().catch(null);

export const MetarSchema = z.object({
  station: z.string(),
  flight_rules: flightRules,
  raw: z.string(),
  temperature: z.object({ value: z.number() }),
  wind_direction: z
    .object({ value: z.number().nullable(), repr: z.string() })
    .nullable(),
  wind_speed: z.object({ value: z.number() }),
  wind_gust: z.object({ value: z.number() }).nullable(),
  clouds: z.array(
    z.object({ type: z.string(), altitude: z.number(), repr: z.string() }),
  ),
  time: z.object({ dt: z.string() }),
  visibility: z.object({ repr: z.string(), value: z.number() }),
  dewpoint: z.object({ value: z.number() }),
  altimeter: z.object({ value: z.number() }),
  units: z.object({ altimeter: z.string() }),
});

export type Metar = z.infer<typeof MetarSchema>;
export const StationSchema = z.object({
  name: z.string(),
  city: z.string(),
  country: z.string(),
  elevation_ft: z.number(),
  latitude: z.number(),
  longitude: z.number(),
});

export type Station = z.infer<typeof StationSchema>;

const AvwxTimeSchema = z.object({
  dt: z.string(), // ISO: "2026-10-03T12:00:00Z"
  repr: z.string(), // kod surowy "0312"
});
export type AvwxTime = z.infer<typeof AvwxTimeSchema>;

const TafPeriodSchema = z.object({
  type: forecastType,
  probability: z
    .object({ value: z.number(), repr: z.string(), spoken: z.string() })
    .nullable(), // dla grup PROB30/40
  start_time: AvwxTimeSchema,
  end_time: AvwxTimeSchema,
  flight_rules: flightRules,
  wind_direction: z
    .object({ value: z.number().nullable(), repr: z.string() })
    .nullable(),
  wind_speed: z.object({ value: z.number() }).nullable(),
  wind_gust: z.object({ value: z.number() }).nullable(),
  visibility: z.object({ repr: z.string(), value: z.number() }).nullable(),
  clouds: z.array(
    z.object({ type: z.string(), altitude: z.number(), repr: z.string() }),
  ),
  raw: z.string(),
});
export type TafPeriod = z.infer<typeof TafPeriodSchema>;

export const TafSchema = z.object({
  raw: z.string(),
  start_time: AvwxTimeSchema,
  end_time: AvwxTimeSchema,
  forecast: z.array(TafPeriodSchema),
});
export type Taf = z.infer<typeof TafSchema>;
