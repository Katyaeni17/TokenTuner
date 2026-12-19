import { describe, expect, it } from "vitest";
import {
  annualizeMonthlyCost,
  applySequentialSavings,
  calculateCost,
  calculateUsage,
} from "./cost-engine";

describe("calculateCost", () => {
  it("calculates a normal monthly estimate from daily requests and token prices", () => {
    const result = calculateCost(
      {
        requestsPerDay: 1_000,
        inputTokensPerRequest: 2_000,
        outputTokensPerRequest: 500,
      },
      { inputPricePerMillion: 1, outputPricePerMillion: 3 }
    );

    expect(result.monthlyCost).toBe(105);
  });

  it("returns the input and output cost breakdown", () => {
    const result = calculateCost(
      {
        requestsPerDay: 1_000,
        inputTokensPerRequest: 2_000,
        outputTokensPerRequest: 500,
      },
      { inputPricePerMillion: 1, outputPricePerMillion: 3 }
    );

    expect(result.inputCost).toBe(60);
    expect(result.outputCost).toBe(45);
    expect(result.monthlyCost).toBe(result.inputCost + result.outputCost);
    expect(result.costPerRequest).toBe(0.0035);
  });

  it("calculates daily, 30-day monthly, and 365-day annual estimates", () => {
    const result = calculateCost(
      {
        requestsPerDay: 1_000,
        inputTokensPerRequest: 2_000,
        outputTokensPerRequest: 500,
      },
      { inputPricePerMillion: 1, outputPricePerMillion: 3 }
    );

    expect(result.dailyCost).toBe(3.5);
    expect(result.monthlyCost).toBe(result.dailyCost * 30);
    expect(result.annualCost).toBe(result.dailyCost * 365);
  });

  it.each([
    { requestsPerDay: 1, expectedMonthlyCost: 0.105 },
    { requestsPerDay: 10, expectedMonthlyCost: 1.05 },
    { requestsPerDay: 10_000, expectedMonthlyCost: 1_050 },
  ])("scales monthly cost with $requestsPerDay requests per day", ({ requestsPerDay, expectedMonthlyCost }) => {
    const result = calculateCost(
      {
        requestsPerDay,
        inputTokensPerRequest: 2_000,
        outputTokensPerRequest: 500,
      },
      { inputPricePerMillion: 1, outputPricePerMillion: 3 }
    );

    expect(result.monthlyCost).toBeCloseTo(expectedMonthlyCost, 12);
    expect(result.monthlyRequests).toBe(requestsPerDay * 30);
  });

  it("supports zero input tokens", () => {
    const result = calculateCost(
      { requestsPerDay: 100, inputTokensPerRequest: 0, outputTokensPerRequest: 1_000 },
      { inputPricePerMillion: 2, outputPricePerMillion: 4 }
    );

    expect(result.monthlyInputTokens).toBe(0);
    expect(result.inputCost).toBe(0);
    expect(result.outputCost).toBe(12);
    expect(result.monthlyCost).toBe(12);
  });

  it("supports zero output tokens", () => {
    const result = calculateCost(
      { requestsPerDay: 100, inputTokensPerRequest: 1_000, outputTokensPerRequest: 0 },
      { inputPricePerMillion: 4, outputPricePerMillion: 2 }
    );

    expect(result.monthlyOutputTokens).toBe(0);
    expect(result.outputCost).toBe(0);
    expect(result.inputCost).toBe(12);
    expect(result.monthlyCost).toBe(12);
  });

  it("supports zero input pricing", () => {
    const result = calculateCost(
      { requestsPerDay: 100, inputTokensPerRequest: 1_000, outputTokensPerRequest: 1_000 },
      { inputPricePerMillion: 0, outputPricePerMillion: 2 }
    );

    expect(result.inputCost).toBe(0);
    expect(result.outputCost).toBe(6);
    expect(result.monthlyCost).toBe(6);
  });

  it("supports zero output pricing", () => {
    const result = calculateCost(
      { requestsPerDay: 100, inputTokensPerRequest: 1_000, outputTokensPerRequest: 1_000 },
      { inputPricePerMillion: 2, outputPricePerMillion: 0 }
    );

    expect(result.inputCost).toBe(6);
    expect(result.outputCost).toBe(0);
    expect(result.monthlyCost).toBe(6);
  });

  it("returns a zero cost when both token counts are zero", () => {
    const result = calculateCost(
      { requestsPerDay: 100, inputTokensPerRequest: 0, outputTokensPerRequest: 0 },
      { inputPricePerMillion: 2, outputPricePerMillion: 4 }
    );

    expect(result.inputCost).toBe(0);
    expect(result.outputCost).toBe(0);
    expect(result.dailyCost).toBe(0);
    expect(result.monthlyCost).toBe(0);
    expect(result.annualCost).toBe(0);
  });

  it.each([
    { label: "requests per day", workload: { requestsPerDay: -1, inputTokensPerRequest: 1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: 1 } },
    { label: "input tokens", workload: { requestsPerDay: 1, inputTokensPerRequest: -1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: 1 } },
    { label: "output tokens", workload: { requestsPerDay: 1, inputTokensPerRequest: 1, outputTokensPerRequest: -1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: 1 } },
    { label: "input price", workload: { requestsPerDay: 1, inputTokensPerRequest: 1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: -1, outputPricePerMillion: 1 } },
    { label: "output price", workload: { requestsPerDay: 1, inputTokensPerRequest: 1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: -1 } },
  ])("rejects negative $label", ({ workload, pricing }) => {
    expect(() => calculateCost(workload, pricing)).toThrow();
  });

  it("rejects zero requests per day", () => {
    expect(() =>
      calculateCost(
        { requestsPerDay: 0, inputTokensPerRequest: 1, outputTokensPerRequest: 1 },
        { inputPricePerMillion: 1, outputPricePerMillion: 1 }
      )
    ).toThrow("Invalid workload values.");
  });

  it("rejects fractional requests per day", () => {
    expect(() =>
      calculateCost(
        { requestsPerDay: 1.5, inputTokensPerRequest: 1, outputTokensPerRequest: 1 },
        { inputPricePerMillion: 1, outputPricePerMillion: 1 }
      )
    ).toThrow("Invalid workload values.");
  });

  it("rejects calculations whose monthly token volume exceeds safe integer precision", () => {
    expect(() =>
      calculateCost(
        {
          requestsPerDay: 10_000_000,
          inputTokensPerRequest: 1_000_000_000,
          outputTokensPerRequest: 0,
        },
        { inputPricePerMillion: 1, outputPricePerMillion: 0 }
      )
    ).toThrow("Monthly input token count exceeds safe calculation limits.");
  });

  it("rejects costs beyond safe dollar precision", () => {
    expect(() =>
      calculateCost(
        { requestsPerDay: 1, inputTokensPerRequest: 100_000, outputTokensPerRequest: 0 },
        { inputPricePerMillion: Number.MAX_SAFE_INTEGER, outputPricePerMillion: 0 }
      )
    ).toThrow("Input cost exceeds safe calculation limits.");
  });

  it("annualizes a monthly amount using 365 days over the 30-day month", () => {
    expect(annualizeMonthlyCost(30)).toBe(365);
  });

  it("applies savings assumptions sequentially and returns correct annual savings", () => {
    const result = applySequentialSavings(100, [20, 15, 10, 5]);

    expect(result.stages).toEqual([80, 68, 61.2, 58.14]);
    expect(result.optimizedMonthlyCost).toBeCloseTo(58.14, 12);
    expect(result.monthlySavings).toBeCloseTo(41.86, 12);
    expect(result.annualSavings).toBeCloseTo((41.86 / 30) * 365, 12);
    expect(result.savingsPercentage).toBeCloseTo(41.86, 12);
  });

  it("supports zero monthly cost and zero reductions in a savings scenario", () => {
    const result = applySequentialSavings(0, [0, 0]);

    expect(result.stages).toEqual([0, 0]);
    expect(result.optimizedMonthlyCost).toBe(0);
    expect(result.monthlySavings).toBe(0);
    expect(result.annualSavings).toBe(0);
    expect(result.savingsPercentage).toBe(0);
  });

  it("rejects invalid savings assumptions", () => {
    expect(() => applySequentialSavings(100, [-1])).toThrow(
      "Savings reductions must be between 0 and 100 percent."
    );
    expect(() => applySequentialSavings(100, [Number.NaN])).toThrow(
      "Savings reductions must be between 0 and 100 percent."
    );
  });

  it.each([
    { label: "NaN requests", workload: { requestsPerDay: Number.NaN, inputTokensPerRequest: 1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: 1 } },
    { label: "infinite requests", workload: { requestsPerDay: Number.POSITIVE_INFINITY, inputTokensPerRequest: 1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: 1 } },
    { label: "NaN input tokens", workload: { requestsPerDay: 1, inputTokensPerRequest: Number.NaN, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: 1 } },
    { label: "infinite output tokens", workload: { requestsPerDay: 1, inputTokensPerRequest: 1, outputTokensPerRequest: Number.POSITIVE_INFINITY }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: 1 } },
    { label: "NaN input price", workload: { requestsPerDay: 1, inputTokensPerRequest: 1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: Number.NaN, outputPricePerMillion: 1 } },
    { label: "infinite output price", workload: { requestsPerDay: 1, inputTokensPerRequest: 1, outputTokensPerRequest: 1 }, pricing: { inputPricePerMillion: 1, outputPricePerMillion: Number.POSITIVE_INFINITY } },
  ])("rejects non-finite values ($label)", ({ workload, pricing }) => {
    expect(() => calculateCost(workload, pricing)).toThrow(
      "All workload and pricing values must be finite numbers."
    );
  });
});

describe("calculateUsage", () => {
  it("uses the shared 30-day convention for monthly request and token totals", () => {
    expect(
      calculateUsage({
        requestsPerDay: 2,
        inputTokensPerRequest: 10,
        outputTokensPerRequest: 5,
      })
    ).toEqual({
      monthlyRequests: 60,
      monthlyInputTokens: 600,
      monthlyOutputTokens: 300,
    });
  });

  it("rejects monthly usage totals beyond safe calculation limits", () => {
    expect(() =>
      calculateUsage({
        requestsPerDay: 10_000_000,
        inputTokensPerRequest: 1_000_000_000,
        outputTokensPerRequest: 0,
      })
    ).toThrow("Monthly input token count exceeds safe calculation limits.");
  });
});
