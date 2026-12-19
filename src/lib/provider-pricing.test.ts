import { describe, expect, it } from "vitest";
import { PROVIDER_PRICE_PRESETS } from "./provider-pricing";

describe("provider price presets", () => {
  it("uses unique preset identifiers", () => {
    const ids = PROVIDER_PRICE_PRESETS.map((preset) => preset.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has non-negative finite prices and a dated official source for each preset", () => {
    for (const preset of PROVIDER_PRICE_PRESETS) {
      expect(Number.isFinite(preset.inputPricePerMillion)).toBe(true);
      expect(preset.inputPricePerMillion).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(preset.outputPricePerMillion)).toBe(true);
      expect(preset.outputPricePerMillion).toBeGreaterThanOrEqual(0);
      expect(preset.sourceUrl).toMatch(/^https:\/\//);
      expect(preset.checkedAt).toBe("2026-12-19");
    }
  });

  it("includes the requested provider families and hosted open-weight options", () => {
    expect(new Set(PROVIDER_PRICE_PRESETS.map((preset) => preset.provider))).toEqual(
      new Set([
        "OpenAI",
        "Anthropic",
        "Google Gemini API",
        "Mistral",
        "DeepSeek",
        "Groq (hosted open-weight)",
      ])
    );
  });
});
