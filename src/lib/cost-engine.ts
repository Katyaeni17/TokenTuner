
export type Workload = {
  requestsPerDay: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
};

export type ModelPricing = {
  inputPricePerMillion: number;
  outputPricePerMillion: number;
};

export type UsageBreakdown = {
  monthlyRequests: number;
  monthlyInputTokens: number;
  monthlyOutputTokens: number;
};

export type CostBreakdown = UsageBreakdown & {
  inputCost: number;
  outputCost: number;
  dailyCost: number;
  monthlyCost: number;
  annualCost: number;
  costPerRequest: number;
};

export const DAYS_PER_MONTH = 30;
export const DAYS_PER_YEAR = 365;
const MAX_SAFE_ESTIMATE = Number.MAX_SAFE_INTEGER;

export type SequentialSavings = {
  stages: number[];
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
};

function assertSafeEstimate(value: number, label: string): void {
  if (!Number.isFinite(value) || Math.abs(value) > MAX_SAFE_ESTIMATE) {
    throw new Error(`${label} exceeds safe calculation limits.`);
  }
}

export function annualizeMonthlyCost(monthlyCost: number): number {
  if (!Number.isFinite(monthlyCost) || monthlyCost < 0) {
    throw new Error("Monthly cost must be a finite non-negative number.");
  }

  const annualCost = (monthlyCost / DAYS_PER_MONTH) * DAYS_PER_YEAR;
  assertSafeEstimate(annualCost, "Annual cost");
  return annualCost;
}

export function applySequentialSavings(
  monthlyCost: number,
  reductions: number[]
): SequentialSavings {
  if (!Number.isFinite(monthlyCost) || monthlyCost < 0) {
    throw new Error("Monthly cost must be a finite non-negative number.");
  }
  assertSafeEstimate(monthlyCost, "Monthly cost");

  if (
    reductions.some(
      (reduction) =>
        !Number.isFinite(reduction) || reduction < 0 || reduction > 100
    )
  ) {
    throw new Error("Savings reductions must be between 0 and 100 percent.");
  }

  const stages: number[] = [];
  let remainingCost = monthlyCost;
  for (const reduction of reductions) {
    remainingCost *= 1 - reduction / 100;
    assertSafeEstimate(remainingCost, "Optimized monthly cost");
    stages.push(remainingCost);
  }

  const monthlySavings = monthlyCost - remainingCost;
  const annualSavings = annualizeMonthlyCost(monthlySavings);

  return {
    stages,
    optimizedMonthlyCost: remainingCost,
    monthlySavings,
    annualSavings,
    savingsPercentage:
      monthlyCost > 0 ? (monthlySavings / monthlyCost) * 100 : 0,
  };
}

export function calculateUsage(workload: Workload): UsageBreakdown {
  const {
    requestsPerDay,
    inputTokensPerRequest,
    outputTokensPerRequest,
  } = workload;
  const values = [requestsPerDay, inputTokensPerRequest, outputTokensPerRequest];

  if (!values.every(Number.isFinite)) {
    throw new Error("All workload values must be finite numbers.");
  }
  if (
    !Number.isSafeInteger(requestsPerDay) ||
    requestsPerDay <= 0 ||
    inputTokensPerRequest < 0 ||
    outputTokensPerRequest < 0
  ) {
    throw new Error("Invalid workload values.");
  }

  const monthlyRequests = requestsPerDay * DAYS_PER_MONTH;
  assertSafeEstimate(monthlyRequests, "Monthly request count");
  const monthlyInputTokens = monthlyRequests * inputTokensPerRequest;
  const monthlyOutputTokens = monthlyRequests * outputTokensPerRequest;
  assertSafeEstimate(monthlyInputTokens, "Monthly input token count");
  assertSafeEstimate(monthlyOutputTokens, "Monthly output token count");

  return { monthlyRequests, monthlyInputTokens, monthlyOutputTokens };
}

export function calculateCost(
  workload: Workload,
  pricing: ModelPricing
): CostBreakdown {
  const { inputPricePerMillion, outputPricePerMillion } = pricing;
  const values = [
    workload.requestsPerDay,
    workload.inputTokensPerRequest,
    workload.outputTokensPerRequest,
    inputPricePerMillion,
    outputPricePerMillion,
  ];
  if (!values.every(Number.isFinite)) {
    throw new Error("All workload and pricing values must be finite numbers.");
  }

  const usage = calculateUsage(workload);
  if (!Number.isFinite(inputPricePerMillion) || !Number.isFinite(outputPricePerMillion)) {
    throw new Error("All pricing values must be finite numbers.");
  }
  if (inputPricePerMillion < 0 || outputPricePerMillion < 0) {
    throw new Error("Invalid workload or pricing values.");
  }

  const { monthlyRequests, monthlyInputTokens, monthlyOutputTokens } = usage;

  const inputCost =
    (monthlyInputTokens * inputPricePerMillion) / 1_000_000;

  const outputCost =
    (monthlyOutputTokens * outputPricePerMillion) / 1_000_000;

  const monthlyCost = inputCost + outputCost;
  const dailyCost = monthlyCost / DAYS_PER_MONTH;
  const costPerRequest = monthlyCost / monthlyRequests;
  assertSafeEstimate(inputCost, "Input cost");
  assertSafeEstimate(outputCost, "Output cost");
  assertSafeEstimate(monthlyCost, "Monthly cost");
  assertSafeEstimate(dailyCost, "Daily cost");
  assertSafeEstimate(costPerRequest, "Cost per request");
  const annualCost = annualizeMonthlyCost(monthlyCost);

  return {
    inputCost,
    outputCost,
    dailyCost,
    monthlyCost,
    annualCost,
    monthlyRequests,
    monthlyInputTokens,
    monthlyOutputTokens,
    costPerRequest,
  };
}
