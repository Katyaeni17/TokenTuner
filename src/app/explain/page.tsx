
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { calculateCost } from "@/lib/cost-engine";
import { useCurrencyPreferences } from "@/lib/currency-preferences";
import Link from "next/link";
import {
  ArrowLeft,
  BrainCircuit,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  Calculator,
  Activity,
} from "lucide-react";

type Priority = "cost" | "balanced" | "quality";

function ExplainPageContent() {
  const { formatCurrency: money } = useCurrencyPreferences();
  const searchParams = useSearchParams();

  const getNumber = (key: string, fallback: number) => {
    const value = searchParams.get(key);
    if (value === null) return fallback;

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const [requests, setRequests] = useState(() => getNumber("requests", 1000));
  const [inputTokens, setInputTokens] = useState(() => getNumber("inputTokens", 2000));
  const [outputTokens, setOutputTokens] = useState(() => getNumber("outputTokens", 500));

  const [currentName, setCurrentName] = useState(() => searchParams.get("currentName") || "Model A");
  const [recommendedName, setRecommendedName] = useState(() => searchParams.get("recommendedName") || "Model B");

  const [currentInputPrice, setCurrentInputPrice] = useState(() => getNumber("currentInputPrice", 1));
  const [currentOutputPrice, setCurrentOutputPrice] = useState(() => getNumber("currentOutputPrice", 3));

  const [recommendedInputPrice, setRecommendedInputPrice] = useState(() => getNumber("recommendedInputPrice", 0.5));
  const [recommendedOutputPrice, setRecommendedOutputPrice] = useState(() => getNumber("recommendedOutputPrice", 1.5));

  const selectedPriority = searchParams.get("priority");
  const [priority, setPriority] = useState<Priority>(() =>
    selectedPriority === "cost" || selectedPriority === "balanced" || selectedPriority === "quality"
      ? selectedPriority
      : "balanced"
  );

 const valuesAreValid = [
  requests,
  inputTokens,
  outputTokens,
  currentInputPrice,
  currentOutputPrice,
  recommendedInputPrice,
  recommendedOutputPrice,
].every(Number.isFinite) &&
  requests > 0 &&
  [
    inputTokens,
    outputTokens,
    currentInputPrice,
    currentOutputPrice,
    recommendedInputPrice,
    recommendedOutputPrice,
  ].every((value) => value >= 0);

  const calculateOrNull = (
    inputRate: number,
    outputRate: number
  ) => {
    if (!valuesAreValid) return null;
    try {
      return calculateCost(
      {
        requestsPerDay: requests,
        inputTokensPerRequest: inputTokens,
        outputTokensPerRequest: outputTokens,
      },
      {
        inputPricePerMillion: inputRate,
        outputPricePerMillion: outputRate,
      }
      );
    } catch {
      return null;
    }
  };

  const currentResult = calculateOrNull(
    currentInputPrice,
    currentOutputPrice
  );
  const recommendedResult = calculateOrNull(
    recommendedInputPrice,
    recommendedOutputPrice
  );

const monthlyRequests = currentResult?.monthlyRequests ?? 0;
const monthlyInputTokens = currentResult?.monthlyInputTokens ?? 0;
const monthlyOutputTokens = currentResult?.monthlyOutputTokens ?? 0;

const currentInputCost = currentResult?.inputCost ?? 0;
const currentOutputCost = currentResult?.outputCost ?? 0;
const recommendedInputCost = recommendedResult?.inputCost ?? 0;
const recommendedOutputCost = recommendedResult?.outputCost ?? 0;

const currentCost = currentResult?.monthlyCost ?? 0;
const recommendedCost = recommendedResult?.monthlyCost ?? 0;
  const savings = currentCost - recommendedCost;
  const savingsPercentage =
    currentCost > 0 ? (savings / currentCost) * 100 : 0;

  const valid = currentResult !== null && recommendedResult !== null;

  const isCheaper = recommendedCost < currentCost;
  const isEqual = Math.abs(savings) < 0.005;

  const priorityExplanation = {
    cost: "Lowest cost was selected as the priority. The comparison focuses on estimated spending. Verify that the cheaper model still meets your application's requirements.",
    balanced:
      "Balanced cost and suitability was selected. Cost is one important factor, but you should also evaluate accuracy, latency, reliability, and task suitability before switching.",
    quality:
      "Suitability first was selected. A higher suitability rating is not proof of better real-world performance. Test both models on the same representative tasks before deciding.",
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#080d25] text-white px-5 py-8 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/matchmaker"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          Back to Matchmaker
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400">
              <BrainCircuit size={28} />
            </div>
            <span className="text-sm text-purple-300 font-semibold">
              EXPLAINABLE RECOMMENDATION ENGINE
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Explain My Recommendation
          </h1>

          <p className="text-gray-400 max-w-2xl">
            Understand how the recommendation is calculated, compare
            estimated expenses, and evaluate the trade-offs before switching.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <section className="bg-[#111936] border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-5">
              Workload Configuration
            </h2>

            <div className="space-y-4">
              <label className="block text-sm text-gray-300">
                API requests per day
                <input
                  type="number"
                  step="1"
                  aria-invalid={!valid}
                  min="1"
                  value={Number.isFinite(requests) ? requests : ""}
                  onChange={(e) => setRequests(e.target.value === "" ? Number.NaN : Number(e.target.value))}
                  className="mt-2 w-full p-3 rounded-lg bg-[#080d25] border border-white/10"
                />
              </label>

              <label className="block text-sm text-gray-300">
                Average input tokens per request
                <input
                  type="number"
                  step="any"
                  aria-invalid={!valid}
                  min="0"
                  value={Number.isFinite(inputTokens) ? inputTokens : ""}
                  onChange={(e) => setInputTokens(e.target.value === "" ? Number.NaN : Number(e.target.value))}
                  className="mt-2 w-full p-3 rounded-lg bg-[#080d25] border border-white/10"
                />
              </label>

              <label className="block text-sm text-gray-300">
                Average output tokens per request
                <input
                  type="number"
                  step="any"
                  aria-invalid={!valid}
                  min="0"
                  value={Number.isFinite(outputTokens) ? outputTokens : ""}
                  onChange={(e) => setOutputTokens(e.target.value === "" ? Number.NaN : Number(e.target.value))}
                  className="mt-2 w-full p-3 rounded-lg bg-[#080d25] border border-white/10"
                />
              </label>

              <label className="block text-sm text-gray-300">
                Optimization priority
                <select
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value as Priority)
                  }
                  className="mt-2 w-full p-3 rounded-lg bg-[#080d25] border border-white/10"
                >
                  <option value="cost">Lowest cost</option>
                  <option value="balanced">Balanced cost and suitability</option>
                  <option value="quality">Suitability first</option>
                </select>
              </label>
            </div>
          </section>

          <section className="bg-[#111936] border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-5">Model Pricing</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-purple-300 font-medium mb-3">
                  Current Model
                </h3>

                <label htmlFor="explain-current-model" className="sr-only">Current model name</label>
                <input
                  id="explain-current-model"
                  value={currentName}
                  onChange={(e) => setCurrentName(e.target.value)}
                  className="w-full p-3 mb-3 rounded-lg bg-[#080d25] border border-white/10"
                  placeholder="Current model name"
                />

                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs text-gray-400">
                    Input price / 1M tokens ($)
                    <input
                      type="number"
                      step="any"
                      aria-invalid={!valid}
                      min="0"
                      value={Number.isFinite(currentInputPrice) ? currentInputPrice : ""}
                      onChange={(e) =>
                        setCurrentInputPrice(e.target.value === "" ? Number.NaN : Number(e.target.value))
                      }
                      className="w-full mt-2 p-3 rounded-lg bg-[#080d25] border border-white/10 text-white"
                    />
                  </label>

                  <label className="text-xs text-gray-400">
                    Output price / 1M tokens ($)
                    <input
                      type="number"
                      step="any"
                      aria-invalid={!valid}
                      min="0"
                      value={Number.isFinite(currentOutputPrice) ? currentOutputPrice : ""}
                      onChange={(e) =>
                        setCurrentOutputPrice(e.target.value === "" ? Number.NaN : Number(e.target.value))
                      }
                      className="w-full mt-2 p-3 rounded-lg bg-[#080d25] border border-white/10 text-white"
                    />
                  </label>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-teal-300 font-medium mb-3">
                  Recommended Model
                </h3>

                <label htmlFor="explain-recommended-model" className="sr-only">Recommended model name</label>
                <input
                  id="explain-recommended-model"
                  value={recommendedName}
                  onChange={(e) => setRecommendedName(e.target.value)}
                  className="w-full p-3 mb-3 rounded-lg bg-[#080d25] border border-white/10"
                  placeholder="Recommended model name"
                />

                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs text-gray-400">
                    Input price / 1M tokens ($)
                    <input
                      type="number"
                      step="any"
                      aria-invalid={!valid}
                      min="0"
                      value={Number.isFinite(recommendedInputPrice) ? recommendedInputPrice : ""}
                      onChange={(e) =>
                        setRecommendedInputPrice(e.target.value === "" ? Number.NaN : Number(e.target.value))
                      }
                      className="w-full mt-2 p-3 rounded-lg bg-[#080d25] border border-white/10 text-white"
                    />
                  </label>

                  <label className="text-xs text-gray-400">
                    Output price / 1M tokens ($)
                    <input
                      type="number"
                      step="any"
                      aria-invalid={!valid}
                      min="0"
                      value={Number.isFinite(recommendedOutputPrice) ? recommendedOutputPrice : ""}
                      onChange={(e) =>
                        setRecommendedOutputPrice(e.target.value === "" ? Number.NaN : Number(e.target.value))
                      }
                      className="w-full mt-2 p-3 rounded-lg bg-[#080d25] border border-white/10 text-white"
                    />
                  </label>
                </div>
              </div>
            </div>
          </section>
        </div>

        {!valid ? (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 text-red-300 mb-8" role="alert" aria-live="assertive">
            Please enter valid values. Requests must be positive, token
            counts and prices must be finite and non-negative, with a whole request count and values small enough for a safe estimate.
          </div>
        ) : (
          <>
            <section className="bg-gradient-to-r from-purple-600/20 to-teal-500/10 border border-purple-400/20 rounded-2xl p-6 mb-8">
              <div className="flex items-center gap-2 text-purple-300 mb-5">
                <Calculator size={20} />
                <h2 className="font-semibold">Cost Comparison</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                <div>
                  <p className="text-gray-400 text-sm">Current monthly cost</p>
                  <p className="text-3xl font-bold mt-2" aria-live="polite" aria-atomic="true">
                    {money(currentCost)}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    {currentName || "Current model"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Recommended monthly cost
                  </p>
                  <p className="text-3xl font-bold text-teal-300 mt-2" aria-live="polite" aria-atomic="true">
                    {money(recommendedCost)}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    {recommendedName || "Recommended model"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    {isEqual
                      ? "Estimated cost difference"
                      : isCheaper
                        ? "Estimated monthly savings"
                        : "Additional monthly cost"}
                  </p>
                  <p
                    className={`text-3xl font-bold mt-2 ${
                      isEqual
                        ? "text-gray-300"
                        : isCheaper
                          ? "text-green-400"
                          : "text-orange-300"
                    }`}
                  >
                    {money(Math.abs(savings))}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    {Math.abs(savingsPercentage).toFixed(1)}% of current cost
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-white/10">
                <div>
                  <p className="text-sm text-gray-400">Estimated daily cost</p>
                  <p className="text-xl font-semibold mt-1">
                    {money(currentResult!.dailyCost)} → {money(recommendedResult!.dailyCost)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Estimated annual cost</p>
                  <p className="text-xl font-semibold mt-1">
                    {money(currentResult!.annualCost)} → {money(recommendedResult!.annualCost)}
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#111936] border border-white/10 rounded-2xl p-6 mb-8">
              <div className="flex items-center gap-2 mb-5">
                <Lightbulb className="text-yellow-400" />
          <h2 className="text-xl font-semibold" aria-live="polite" aria-atomic="true">
                  Why This Recommendation?
                </h2>
              </div>

              <div className="space-y-5">
                <div className="flex gap-3">
                  <CheckCircle2 className="text-teal-400 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium">Cost comparison</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {isEqual
                        ? "Both models have approximately the same estimated cost."
                        : isCheaper
                          ? `${recommendedName || "The recommended model"} is estimated to cost ${money(Math.abs(savings))} less per month using the supplied prices and workload.`
                          : `${recommendedName || "The recommended model"} is estimated to cost ${money(Math.abs(savings))} more per month. Its selection should be justified by other requirements, not cost savings.`}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Activity className="text-purple-400 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium">Selected optimization priority</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {priorityExplanation[priority]}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <ShieldCheck className="text-blue-400 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium">Quality and performance checks</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      Cost calculations do not measure accuracy, response
                      quality, latency, or reliability. Test both models using
                      the same representative prompts before switching.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-[#111936] border border-white/10 rounded-2xl p-6 mb-8">
              <h2 className="text-xl font-semibold mb-5">
                Detailed Calculation Breakdown
              </h2>

              <div className="mb-6">
                <h3 className="text-purple-300 font-medium mb-3">
                  Workload summary
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Monthly requests</span>
                    <span>{monthlyRequests.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Monthly input tokens</span>
                    <span>{monthlyInputTokens.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Monthly output tokens</span>
                    <span>{monthlyOutputTokens.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 mb-6">
                <h3 className="text-purple-300 font-medium mb-3">
                  {currentName || "Current model"}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Input token cost</span>
                    <span>{money(currentInputCost)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Output token cost</span>
                    <span>{money(currentOutputCost)}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-white/10 pt-3 font-semibold">
                    <span>Total monthly cost</span>
                    <span>{money(currentCost)}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="text-teal-300 font-medium mb-3">
                  {recommendedName || "Recommended model"}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Input token cost</span>
                    <span>{money(recommendedInputCost)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Output token cost</span>
                    <span>{money(recommendedOutputCost)}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-white/10 pt-3 font-semibold">
                    <span>Total monthly cost</span>
                    <span>{money(recommendedCost)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-[#080d25]">
                <p className="text-sm text-gray-400 mb-2">
                  Calculation formula
                </p>
                <code className="text-xs md:text-sm text-teal-300 break-words">
                  ((Input tokens × Input price) + (Output tokens × Output
                  price)) ÷ 1,000,000 × Daily requests × 30
                </code>
              </div>
            </section>

            <section className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-5">
              <h3 className="font-semibold text-yellow-300 mb-2">
                Important: Before switching models
              </h3>
              <p className="text-sm text-gray-400">
                These estimates use the prices and workload entered by you.
                They assume 30 days per month and 365 days per year. They
                exclude taxes, discounts, caching, rate limits, infrastructure
                charges, and other provider fees. The recommendation is not
                a verified model-quality assessment. Validate current provider
                pricing and test both models before switching production traffic.
              </p>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export default function ExplainPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#080d25] text-white" />}>
      <ExplainPageContent />
    </Suspense>
  );
}
