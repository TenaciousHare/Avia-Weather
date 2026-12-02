import { describe, it, expect } from "vitest";

import { describeForecastType } from "./taf";

describe("describeForecastType", () => {
  it("dla kodu FROM zwraca od", () => {
    expect(describeForecastType("FROM")).toBe("od");
  });
  it("dla kodu TEMPO zwraca przejściowo", () => {
    expect(describeForecastType("TEMPO")).toBe("przejściowo");
  });
  it("gdy typu brak, zwraca »brak danych«", () => {
    expect(describeForecastType(null)).toBe("brak danych");
  });
});
