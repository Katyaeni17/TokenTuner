
"use client";

import { useState } from "react";
import { applySequentialSavings, calculateCost } from "@/lib/cost-engine";
import { useCurrencyPreferences } from "@/lib/currency-preferences";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  TrendingDown,
  Sparkles,
  Wallet,
  RefreshCw,
} from "lucide-react";

export default function SimulatorPage() {
  const { formatCurrency: money } = useCurrencyPreferences();
  const [requests, setRequests] = useState(1000);
  const [inputTokens, setInputTokens] = useState(2000);
  const [outputTokens, setOutputTokens] = useState(500);

  const [inputPrice, setInputPrice] = useState(1);
  const [outputPrice, setOutputPrice] = useState(3);

  const [modelReduction, setModelReduction] = useState(20);
  const [tokenReduction, setTokenReduction] = useState(15);
  const [cacheSavings, setCacheSavings] = useState(10);
  const [batchSavings, setBatchSavings] = useState(5);

  const validWorkload =
    Number.isSafeInteger(requests) && requests > 0 &&
    [inputTokens, outputTokens, inputPrice, outputPrice].every(
      (value) => Number.isFinite(value) && value >= 0
    );

  let costResult = null;
  if (validWorkload) {
    try {
      costResult = calculateCost(
        {
          requestsPerDay: requests,
          inputTokensPerRequest: inputTokens,
          outputTokensPerRequest: outputTokens,
        },
        {
          inputPricePerMillion: inputPrice,
          outputPricePerMillion: outputPrice,
        }
      );
    } catch {
      costResult = null;
    }
  }

  const currentMonthlyCost = costResult?.monthlyCost ?? 0;
  const savingsScenario = costResult
    ? applySequentialSavings(currentMonthlyCost, [
        modelReduction,
        tokenReduction,
        cacheSavings,
        batchSavings,
      ])
    : null;
  const [afterModel, afterTokens, afterCaching] = savingsScenario?.stages ?? [0, 0, 0];
  const optimizedMonthlyCost = savingsScenario?.optimizedMonthlyCost ?? 0;
  const monthlySavings = savingsScenario?.monthlySavings ?? 0;
  const yearlySavings = savingsScenario?.annualSavings ?? 0;
  const savingsPercentage = savingsScenario?.savingsPercentage ?? 0;

  const resetSettings = () => {
    setModelReduction(20);
    setTokenReduction(15);
    setCacheSavings(10);
    setBatchSavings(5);
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#080d19] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-teal-400">
            <Sparkles size={18} />
            TOKEN TUNER INTELLIGENCE
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            What-if Cost Simulator
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Explore optimization scenarios and estimate how much
            your AI workload could save each month.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          <section className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
            <h2 className="mb-5 text-lg font-semibold">
              Current Workload
            </h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="simulator-requests" className="mb-2 block text-sm text-slate-400">
                  Requests per day
                </label>
                <input
                  type="number"
                  id="simulator-requests"
                  min="1"
                  step="1"
                  aria-describedby="simulator-validation"
                  aria-invalid={!validWorkload || costResult === null}
                  value={Number.isFinite(requests) ? requests : ""}
                  onChange={(e) =>
                    setRequests(e.target.value === "" ? Number.NaN : Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label htmlFor="simulator-input-tokens" className="mb-2 block text-sm text-slate-400">
                  Input tokens per request
                </label>
                <input
                  type="number"
                  id="simulator-input-tokens"
                  min="0"
                  step="any"
                  aria-describedby="simulator-validation"
                  aria-invalid={!validWorkload || costResult === null}
                  value={Number.isFinite(inputTokens) ? inputTokens : ""}
                  onChange={(e) =>
                    setInputTokens(e.target.value === "" ? Number.NaN : Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label htmlFor="simulator-output-tokens" className="mb-2 block text-sm text-slate-400">
                  Output tokens per request
                </label>
                <input
                  type="number"
                  id="simulator-output-tokens"
                  min="0"
                  step="any"
                  aria-describedby="simulator-validation"
                  aria-invalid={!validWorkload || costResult === null}
                  value={Number.isFinite(outputTokens) ? outputTokens : ""}
                  onChange={(e) =>
                    setOutputTokens(e.target.value === "" ? Number.NaN : Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="simulator-input-price" className="mb-2 block text-xs text-slate-400">
                    Input price ($ / 1M)
                  </label>
                  <input
                    type="number"
                    id="simulator-input-price"
                    min="0"
                    aria-describedby="simulator-validation"
                    aria-invalid={!validWorkload || costResult === null}
                    step="0.01"
                    value={Number.isFinite(inputPrice) ? inputPrice : ""}
                    onChange={(e) =>
                      setInputPrice(e.target.value === "" ? Number.NaN : Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label htmlFor="simulator-output-price" className="mb-2 block text-xs text-slate-400">
                    Output price ($ / 1M)
                  </label>
                  <input
                    type="number"
                    id="simulator-output-price"
                    min="0"
                    aria-describedby="simulator-validation"
                    aria-invalid={!validWorkload || costResult === null}
                    step="0.01"
                    value={Number.isFinite(outputPrice) ? outputPrice : ""}
                    onChange={(e) =>
                      setOutputPrice(e.target.value === "" ? Number.NaN : Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Monthly estimates assume 30 days; annual savings use 365 days at the same daily rate.
            </p>
            <p id="simulator-validation" className={savingsScenario ? "sr-only" : "mt-3 text-sm text-red-400"} role="alert" aria-live="polite">
              {savingsScenario ? "" : "Enter finite, non-negative values, a whole number of requests per day, and values small enough to calculate safely."}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">
                Optimization Controls
              </h2>

              <button
                type="button"
                onClick={resetSettings}
                className="inline-flex items-center gap-2 text-xs text-teal-400 hover:text-teal-300"
              >
                <RefreshCw size={14} />
                Reset
              </button>
            </div>

            <p className="mb-6 text-sm text-slate-400">
              Adjust the assumed savings for each optimization.
              These are scenario assumptions, not guaranteed results.
            </p>

            {[
              {
                title: "Model switching",
                description: "Assumed savings from switching to a lower-cost model.",
                value: modelReduction,
                setter: setModelReduction,
              },
              {
                title: "Token reduction",
                description: "Assumed savings from shorter prompts and responses.",
                value: tokenReduction,
                setter: setTokenReduction,
              },
              {
                title: "Prompt caching",
                description: "Assumed savings from reusing repeated input.",
                value: cacheSavings,
                setter: setCacheSavings,
              },
              {
                title: "Batch processing",
                description: "Assumed savings from eligible batch workloads.",
                value: batchSavings,
                setter: setBatchSavings,
              },
            ].map((item) => (
              <div key={item.title} className="mb-6 last:mb-0">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">
                    {item.title}
                  </span>
                  <span className="font-semibold text-teal-300">
                    {item.value}%
                  </span>
                </div>

                <input
                  type="range"
                  aria-label={`${item.title} assumed savings percentage`}
                  aria-valuetext={`${item.value}% assumed savings`}
                  aria-describedby={`simulator-${item.title.replaceAll(" ", "-").toLowerCase()}-help`}
                  min="0"
                  max="80"
                  value={item.value}
                  onChange={(e) =>
                    item.setter(Number(e.target.value))
                  }
                  className="w-full accent-teal-400"
                />

                <p id={`simulator-${item.title.replaceAll(" ", "-").toLowerCase()}-help`} className="mt-2 text-xs text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#102a35] to-[#111a2b] p-6 md:p-8">
          <div className="flex items-center gap-2 text-teal-400">
            <TrendingDown size={20} />
            <span className="text-sm font-semibold">
              SIMULATION RESULTS
            </span>
          </div>

          <h2 className="mt-3 text-2xl font-bold">
            Your potential savings
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-slate-400">
                Current monthly cost
              </p>
              <p className="mt-2 text-2xl font-bold">
                {savingsScenario ? money(currentMonthlyCost) : "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Optimized monthly cost
              </p>
              <p className="mt-2 text-2xl font-bold text-teal-300" aria-live="polite" aria-atomic="true">
                {savingsScenario ? money(optimizedMonthlyCost) : "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Monthly savings
              </p>
              <p className="mt-2 text-2xl font-bold text-teal-300">
                {savingsScenario ? money(monthlySavings) : "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Estimated savings
              </p>
              <p className="mt-2 text-2xl font-bold text-teal-300">
                {savingsScenario ? `${savingsPercentage.toFixed(1)}%` : "—"}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-black/20 p-5">
            <div className="flex items-center gap-3">
              <Wallet className="text-teal-400" size={22} />
              <div>
                <p className="text-sm text-slate-400">
                  Potential annual savings
                </p>
                <p className="text-2xl font-bold" aria-live="polite" aria-atomic="true">
                  {savingsScenario ? money(yearlySavings) : "—"}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Optimization Breakdown
          </h2>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-slate-400">After model switching</span>
              <span>{savingsScenario ? money(afterModel) : "—"}</span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-400">After token reduction</span>
              <span>{savingsScenario ? money(afterTokens) : "—"}</span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-400">After prompt caching</span>
              <span>{savingsScenario ? money(afterCaching) : "—"}</span>
            </div>

            <div className="flex justify-between gap-3 border-t border-slate-700 pt-4 font-semibold">
              <span>Final estimated monthly cost</span>
              <span className="text-teal-300">
                {savingsScenario ? money(optimizedMonthlyCost) : "—"}
              </span>
            </div>

            <p className="pt-2 text-xs leading-5 text-slate-500">
              Savings are applied sequentially to the remaining cost.
              Actual savings depend on provider eligibility, model quality,
              cache hit rate, batch availability and workload behavior.
              Do not interpret these estimates as guaranteed discounts.
            </p>
          </div>
        </section>

        <div className="mt-8 flex justify-end">
          <Link
            href="/matchmaker"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            Back to Model Matchmaker
            <ArrowRight size={17} />
          </Link>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          TokenTuner · Scenario estimates, not guaranteed savings.
        </p>
      </div>
    </main>
  );
}
