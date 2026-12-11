import { describe, expect, it } from "vitest";
import { caratPrice, per10, perGram, TOLA_G, cityOf, fmt } from "../lib/rates";
import { normMobile } from "../lib/phone";
describe("rates", () => {
  it("derives carats from 24K", () => { expect(caratPrice(420000, 22)).toBe(385000); expect(caratPrice(420000, 21)).toBe(367500); expect(caratPrice(420000, 18)).toBe(315000); });
  it("applies the adjustment", () => { expect(caratPrice(420000, 22, 500)).toBe(385500); });
  it("converts units from per tola", () => { expect(perGram(TOLA_G * 1000)).toBeCloseTo(1000); expect(per10(TOLA_G * 1000)).toBeCloseTo(10000); });
  it("falls back to Faisalabad for unknown or lower-case cities", () => { expect(cityOf("lahore")).toBe("Lahore"); expect(cityOf("nowhere")).toBe("Faisalabad"); expect(cityOf(undefined)).toBe("Faisalabad"); });
  it("formats with grouping", () => { expect(fmt(1234567.4)).toBe("1,234,567"); });
});
describe("mobile numbers", () => {
  it.each(["03001234567", "+92 300 1234567", "0092-300-1234567", "3001234567"])("accepts %s", (v) => expect(normMobile(v)).toBe("03001234567"));
  it.each(["0300123", "02001234567", "", "abc", "041-8717508"])("rejects %s", (v) => expect(normMobile(v)).toBeNull());
});
