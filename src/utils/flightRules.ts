import type { FlightRules } from "../types";

export function flightRuleColor(rules: FlightRules | null): string {
  if (rules === null) return "gray";
  const colors: Record<FlightRules, string> = {
    VFR: "green",
    MVFR: "blue",
    IFR: "red",
    LIFR: "purple",
  };
  return colors[rules];
}

export function describeFlightRules(code: FlightRules | null): string {
  if (code === null) return "brak danych";
  const flightRulesMap: Record<FlightRules, string> = {
    VFR: "dobre warunki",
    MVFR: "umiarkowane warunki",
    IFR: "trudne warunki",
    LIFR: "bardzo trudne warunki",
  };
  return flightRulesMap[code];
}
