import { describe, it, expect } from "vitest";
import { MetarSchema } from "../types";
import { flightRuleColor, describeFlightRules } from "./flightRules";

describe("flightRuleColor", () => {
  it("zwraca kolor dla znanej kategorii", () => {
    expect(flightRuleColor("VFR")).toBe("green");
  });

  it("zwraca gray, gdy reguł brak", () => {
    expect(flightRuleColor(null)).toBe("gray");
  });
});

describe("describeFlightRules", () => {
  it("dla kodu VFR zwraca dobre warunki", () => {
    expect(describeFlightRules("VFR")).toBe("dobre warunki");
  });
  it("dla kodu IFR zwraca trudne warunki", () => {
    expect(describeFlightRules("IFR")).toBe("trudne warunki");
  });
  it("gdy reguł brak, zwraca >>brak danych<<", () => {
    expect(describeFlightRules(null)).toBe("brak danych");
  });
});

describe("MetarSchema", () => {
  const metar = {
    station: "EPKT",
    flight_rules: "VFR",
    raw: "EPKT 261200Z 27010KT 9999 FEW030 08/02 Q1015",
    temperature: { value: 8 },
    wind_direction: { value: 270, repr: "270" },
    wind_speed: { value: 10 },
    wind_gust: null,
    clouds: [{ type: "FEW", altitude: 30, repr: "FEW030" }],
    time: { dt: "2026-11-26T12:00:00Z" },
    visibility: { repr: "9999", value: 9999 },
    dewpoint: { value: 2 },
    altimeter: { value: 1015 },
    units: { altimeter: "hPa" },
  };

  it("przepuszcza poprawną depeszę", () => {
    expect(MetarSchema.parse(metar).flight_rules).toBe("VFR");
  });

  it("reguły spoza listy zamienia na null", () => {
    expect(
      MetarSchema.parse({ ...metar, flight_rules: "XXX" }).flight_rules,
    ).toBe(null);
  });

  it("odrzuca depeszę bez temperatury", () => {
    expect(() => MetarSchema.parse({ ...metar, temperature: null })).toThrow();
  });
});
