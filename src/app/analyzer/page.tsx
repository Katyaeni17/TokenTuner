
"use client";

import { useState } from "react";
import { calculateCost } from "@/lib/cost-engine";
import { useCurrencyPreferences } from "@/lib/currency-preferences";
import Link from "next/link";
import {
  Zap,
  LayoutDashboard,
  Calculator,
  BrainCircuit,
  Activity,
  FileBarChart,
  Settings,
  ArrowLeft,
  DollarSign,
  Coins,
  TrendingUp,
  Info,
} from "lucide-react";

export default function Analyzer() {
  const { formatCurrency } = useCurrencyPreferences();
  const [requests, setRequests] = useState("1000");
  const [inputTokens, setInputTokens] = useState("2000");
  const [outputTokens, setOutputTokens] = useState("500");
  const [inputPrice, setInputPrice] = useState("1");
  const [outputPrice, setOutputPrice] = useState("3");

  const [analyzed, setAnalyzed] = useState(false);

  const values = [
    requests,
    inputTokens,
    outputTokens,
    inputPrice,
    outputPrice,
  ];

  const numbers = values.map(Number);

  const validValues =
    values.every((value) => value.trim() !== "") &&
    numbers.every((value) => Number.isFinite(value) && value >= 0) &&
    Number.isSafeInteger(numbers[0]) &&
    numbers[0] > 0;

  const requestCount = Number(requests);
  const inputCount = Number(inputTokens);
  const outputCount = Number(outputTokens);
  const inputRate = Number(inputPrice);
  const outputRate = Number(outputPrice);

  let costResult = null;
  if (validValues) {
    try {
      costResult = calculateCost(
        {
          requestsPerDay: requestCount,
          inputTokensPerRequest: inputCount,
          outputTokensPerRequest: outputCount,
        },
        {
          inputPricePerMillion: inputRate,
          outputPricePerMillion: outputRate,
        }
      );
    } catch {
      costResult = null;
    }
  }
  const valid = validValues && costResult !== null;

const inputCost = costResult?.inputCost ?? 0;
const outputCost = costResult?.outputCost ?? 0;
const dailyCost = costResult?.dailyCost ?? 0;
const monthlyCost = costResult?.monthlyCost ?? 0;
const yearlyCost = costResult?.annualCost ?? 0;

const costPerRequest = costResult?.costPerRequest ?? 0;


  function analyzeCosts() {
    if (!valid) {
      setAnalyzed(false);
      return;
    }

    setAnalyzed(true);
  }

  function resetValues() {
    setRequests("1000");
    setInputTokens("2000");
    setOutputTokens("500");
    setInputPrice("1");
    setOutputPrice("3");
    setAnalyzed(false);
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#080e1b] text-white">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-gray-800 bg-[#0b1423] p-6 md:flex md:flex-col">
          <Link href="/" className="mb-12 flex items-center gap-2 text-2xl font-bold">
            <Zap className="text-teal-400" />
            Token<span className="text-teal-400">Tuner</span>
          </Link>

          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Workspace
          </p>

          <nav aria-label="Workspace" className="space-y-2">
            <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white">
              <LayoutDashboard size={19} /> Dashboard
            </Link>

            <Link href="/analyzer" aria-current="page" className="flex items-center gap-3 rounded-lg bg-teal-400/10 px-4 py-3 text-teal-300">
              <Calculator size={19} /> Cost Analyzer
            </Link>

            <Link href="/matchmaker" className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white">
              <BrainCircuit size={19} /> Model Matchmaker
            </Link>

            <Link href="/simulator" className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white">
              <Activity size={19} /> Simulator
            </Link>

            <Link href="/reports" className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white">
              <FileBarChart size={19} /> Reports
            </Link>
          </nav>

          <div className="mt-auto">
            <Link href="/settings" className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white">
              <Settings size={19} /> Settings
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1 p-5 md:p-10">

          <Link href="/dashboard" className="mb-7 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-teal-400">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>

          <div className="mb-9">
            <div className="flex items-center gap-2 text-teal-400">
              <Calculator size={20} />
              <span className="text-sm font-semibold">COST INTELLIGENCE</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold md:text-4xl">
              AI Cost Analyzer
            </h1>

            <p className="mt-3 max-w-2xl leading-7 text-gray-400">
              Calculate your estimated AI API expenses using token consumption,
              request volume and model pricing.
            </p>
          </div>

          {/* Input section */}
          <div className="grid gap-7 xl:grid-cols-2">

            <div className="rounded-2xl border border-gray-800 bg-[#111b2c] p-6 md:p-8">
              <h2 className="text-xl font-semibold">Workload Configuration</h2>

              <p className="mt-2 text-sm text-gray-400">
                Enter your expected usage details.
              </p>

              <div className="mt-7 space-y-6">

                <div>
                  <label htmlFor="analyzer-requests" className="mb-2 block text-sm font-medium">
                    API requests per day
                  </label>
                  <input
                    type="number"
                    id="analyzer-requests"
                    min="1"
                    step="1"
                    aria-describedby="analyzer-validation"
                    aria-invalid={!valid}
                    value={requests}
                    onChange={(e) => {
                      setRequests(e.target.value);
                      setAnalyzed(false);
                    }}
                    className="w-full rounded-lg border border-gray-700 bg-[#182438] px-4 py-3 outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label htmlFor="analyzer-input-tokens" className="mb-2 block text-sm font-medium">
                    Average input tokens per request
                  </label>
                  <input
                    type="number"
                    id="analyzer-input-tokens"
                    min="0"
                    step="any"
                    aria-describedby="analyzer-validation"
                    aria-invalid={!valid}
                    value={inputTokens}
                    onChange={(e) => {
                      setInputTokens(e.target.value);
                      setAnalyzed(false);
                    }}
                    className="w-full rounded-lg border border-gray-700 bg-[#182438] px-4 py-3 outline-none focus:border-teal-400"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Tokens sent to the AI model.
                  </p>
                </div>

                <div>
                  <label htmlFor="analyzer-output-tokens" className="mb-2 block text-sm font-medium">
                    Average output tokens per request
                  </label>
                  <input
                    type="number"
                    id="analyzer-output-tokens"
                    min="0"
                    step="any"
                    aria-describedby="analyzer-validation"
                    aria-invalid={!valid}
                    value={outputTokens}
                    onChange={(e) => {
                      setOutputTokens(e.target.value);
                      setAnalyzed(false);
                    }}
                    className="w-full rounded-lg border border-gray-700 bg-[#182438] px-4 py-3 outline-none focus:border-teal-400"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Tokens generated by the AI model.
                  </p>
                </div>

                <div className="border-t border-gray-700 pt-6">
                  <h3 className="font-semibold">Model Pricing</h3>
                  <p className="mt-2 text-sm text-gray-400">
                    Enter the model&apos;s price per one million tokens in USD.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="analyzer-input-price" className="mb-2 block text-sm font-medium">
                      Input price ($ / 1M tokens)
                    </label>
                    <input
                      type="number"
                      id="analyzer-input-price"
                      min="0"
                      step="any"
                      aria-describedby="analyzer-validation"
                      aria-invalid={!valid}
                      value={inputPrice}
                      onChange={(e) => {
                        setInputPrice(e.target.value);
                        setAnalyzed(false);
                      }}
                      className="w-full rounded-lg border border-gray-700 bg-[#182438] px-4 py-3 outline-none focus:border-teal-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="analyzer-output-price" className="mb-2 block text-sm font-medium">
                      Output price ($ / 1M tokens)
                    </label>
                    <input
                      type="number"
                      id="analyzer-output-price"
                      min="0"
                      step="any"
                      aria-describedby="analyzer-validation"
                      aria-invalid={!valid}
                      value={outputPrice}
                      onChange={(e) => {
                        setOutputPrice(e.target.value);
                        setAnalyzed(false);
                      }}
                      className="w-full rounded-lg border border-gray-700 bg-[#182438] px-4 py-3 outline-none focus:border-teal-400"
                    />
                  </div>
                </div>

                <p
                  id="analyzer-validation"
                  className={valid ? "sr-only" : "text-sm text-red-400"}
                  role="alert"
                  aria-live="polite"
                >
                  {valid ? "" : "Enter a whole number of daily requests and finite, non-negative token counts and prices within safe calculation limits."}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={analyzeCosts}
                    disabled={!valid}
                    className="flex-1 rounded-lg bg-teal-400 px-5 py-3 font-semibold text-slate-950 hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Calculator className="mr-2 inline" size={18} />
                    Analyze Costs
                  </button>

                  <button
                    onClick={resetValues}
                    className="rounded-lg border border-gray-700 px-5 py-3 text-gray-300 hover:border-teal-400"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Results section */}
            <div className="space-y-6">

              <div className="rounded-2xl border border-teal-400/20 bg-gradient-to-br from-[#102b36] to-[#111b2c] p-7">
                <div className="flex items-center gap-2 text-teal-300">
                  <DollarSign size={20} />
                  <span className="text-sm font-semibold">
                    ESTIMATED MONTHLY COST
                  </span>
                </div>

                <h2 className="mt-5 break-words text-4xl font-bold md:text-5xl" aria-live="polite" aria-atomic="true">
                  {analyzed ? formatCurrency(monthlyCost, 4) : formatCurrency(0, 4)}
                </h2>

                <p className="mt-3 text-sm text-gray-400">
                  {analyzed
                    ? "Based on your entered workload and pricing."
                    : "Enter your workload details and click Analyze Costs."}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-800 bg-[#111b2c] p-5">
                  <Coins className="text-teal-400" size={23} />
                  <p className="mt-4 text-sm text-gray-400">Daily Cost</p>
                  <p className="mt-2 text-2xl font-bold">
                    {analyzed ? formatCurrency(dailyCost, 4) : formatCurrency(0, 4)}
                  </p>
                </div>

                <div className="rounded-xl border border-gray-800 bg-[#111b2c] p-5">
                  <TrendingUp className="text-teal-400" size={23} />
                  <p className="mt-4 text-sm text-gray-400">Yearly Cost</p>
                  <p className="mt-2 text-2xl font-bold">
                    {analyzed ? formatCurrency(yearlyCost, 4) : formatCurrency(0, 4)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-gray-800 bg-[#111b2c] p-6">
                <h3 className="text-lg font-semibold">Cost Breakdown</h3>

                <div className="mt-6 space-y-5">
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="font-medium">Input token cost</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {inputCount.toLocaleString()} tokens per request
                      </p>
                    </div>
                    <p className="font-semibold text-teal-300">
                      {analyzed ? formatCurrency(inputCost, 4) : formatCurrency(0, 4)}
                    </p>
                  </div>

                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="font-medium">Output token cost</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {outputCount.toLocaleString()} tokens per request
                      </p>
                    </div>
                    <p className="font-semibold text-teal-300">
                      {analyzed ? formatCurrency(outputCost, 4) : formatCurrency(0, 4)}
                    </p>
                  </div>

                  <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between gap-4">
                      <p className="font-semibold">Cost per request</p>
                      <p className="font-bold">
                        {analyzed ? formatCurrency(costPerRequest, 4) : formatCurrency(0, 4)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-800 bg-[#111b2c] p-5">
                <div className="flex gap-3">
                  <Info className="shrink-0 text-teal-400" size={21} />
                  <div>
                    <h3 className="font-semibold">Calculation Method</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      Token cost = (Token count × Price per million tokens)
                      ÷ 1,000,000. Daily cost = Cost per request × Daily
                      requests. Monthly estimate assumes 30 days; yearly
                      estimate assumes 365 days.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <p className="mt-8 text-center text-xs text-gray-500">
            Estimates exclude taxes, discounts, retries and other provider-specific charges.
            Prices are user-entered and are not automatically verified.
          </p>

        </section>
      </div>
    </main>
  );
}
