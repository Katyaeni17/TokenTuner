
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCurrencyPreferences } from "@/lib/currency-preferences";
import {
  ArrowLeft,
  Activity,
  CheckCircle2,
  CircleAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const checks = [
  {
    title: "I regularly review my model pricing",
    description: "You compare model prices instead of using the same model for every task.",
  },
  {
    title: "I monitor token consumption",
    description: "You track input and output token usage.",
  },
  {
    title: "I use prompt caching where suitable",
    description: "Repeated prompts are considered for caching when supported.",
  },
  {
    title: "I optimize suitable workloads with batching",
    description: "Non-urgent requests are considered for batch processing.",
  },
  {
    title: "I have a monthly AI spending budget",
    description: "You have a spending limit and review your costs against it.",
  },
];

export default function HealthCheckPage() {
  const { formatCurrency } = useCurrencyPreferences();
  const [answers, setAnswers] = useState<boolean[]>(
    [false, false, false, false, false]
  );
  const [monthlySpend, setMonthlySpend] = useState("105");
  const [monthlyRequests, setMonthlyRequests] = useState("30000");
  const [submitted, setSubmitted] = useState(false);

  const score = answers.filter(Boolean).length * 20;

  const spend = Number(monthlySpend);
  const requests = Number(monthlyRequests);

  const validInputs =
    monthlySpend.trim() !== "" &&
    monthlyRequests.trim() !== "" &&
    Number.isFinite(spend) &&
    Number.isSafeInteger(requests) &&
    spend >= 0 &&
    requests > 0 &&
    spend <= Number.MAX_SAFE_INTEGER &&
    requests <= Number.MAX_SAFE_INTEGER;

  const costPerRequest =
    validInputs ? spend / requests : 0;

  const suggestions = checks
    .map((check, index) => ({
      ...check,
      completed: answers[index],
    }))
    .filter((check) => !check.completed);

  function toggleAnswer(index: number) {
    setAnswers((previous) =>
      previous.map((value, i) =>
        i === index ? !value : value
      )
    );
    setSubmitted(false);
  }

  function runAssessment() {
    if (!validInputs) return;
    setSubmitted(true);
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#080e1b] px-6 py-10 text-white">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-teal-400"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2 text-teal-400">
            <Activity size={22} />
            <span className="font-semibold">TOKEN TUNER HEALTH CHECK</span>
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            AI Spend Health Check
          </h1>

          <p className="mt-3 leading-7 text-gray-400">
            Review your AI cost management practices, understand
            potential gaps, and discover ways to optimize spending.
          </p>
        </div>

        <section className="rounded-2xl border border-gray-800 bg-[#111b2c] p-6">
          <h2 className="text-xl font-semibold">
            Your monthly usage
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Enter your estimated monthly spending and request volume.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="health-monthly-spend" className="mb-2 block text-sm text-gray-300">
                Monthly AI spending (USD)
              </label>
              <input
                type="number"
                id="health-monthly-spend"
                min="0"
                value={monthlySpend}
                onChange={(e) => {
                  setMonthlySpend(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-lg border border-gray-700 bg-[#080e1b] px-4 py-3 text-white outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label htmlFor="health-monthly-requests" className="mb-2 block text-sm text-gray-300">
                Monthly API requests
              </label>
              <input
                type="number"
                id="health-monthly-requests"
                min="1"
                value={monthlyRequests}
                onChange={(e) => {
                  setMonthlyRequests(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-lg border border-gray-700 bg-[#080e1b] px-4 py-3 text-white outline-none focus:border-teal-400"
              />
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-[#182438] p-4" aria-live="polite" aria-atomic="true">
            <p className="text-sm text-gray-400">
              Average cost per API request from your entered monthly spending
            </p>
            <p className="mt-1 text-2xl font-bold text-teal-400">
              {validInputs ? formatCurrency(costPerRequest, 6) : "—"}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Calculated from the spending and request values you entered.
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-800 bg-[#111b2c] p-6">
          <h2 className="text-xl font-semibold">
            Cost management practices
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Select the practices you currently follow.
          </p>

          <div className="mt-6 space-y-4">
            {checks.map((check, index) => (
              <label
                key={check.title}
                className="flex cursor-pointer gap-4 rounded-xl border border-gray-800 bg-[#182438] p-4 transition hover:border-teal-400/50"
              >
                <input
                  type="checkbox"
                  aria-label={check.title}
                  checked={answers[index]}
                  onChange={() => toggleAnswer(index)}
                  className="mt-1 h-5 w-5 accent-teal-400"
                />

                <div>
                  <p className="font-medium">{check.title}</p>
                  <p className="mt-1 text-sm text-gray-400">
                    {check.description}
                  </p>
                </div>
              </label>
            ))}
          </div>

          <button
            onClick={runAssessment}
            disabled={!validInputs}
            className="mt-7 w-full rounded-lg bg-teal-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Generate My Health Report
          </button>

          {!validInputs && (
            <p className="mt-3 text-sm text-red-400" role="alert">
              Enter a valid non-negative spending amount and a positive request count.
            </p>
          )}
        </section>

        {submitted && (
          <section className="mt-6 rounded-2xl border border-teal-400/30 bg-[#111b2c] p-6" role="status" aria-live="polite">
            <div className="flex items-center gap-2 text-teal-400">
              <ShieldCheck size={22} />
              <h2 className="text-xl font-semibold">
                Your Spend Health Report
              </h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-[#182438] p-5">
                <p className="text-sm text-gray-400">
                  Optimization readiness score
                </p>
                <p className="mt-2 text-4xl font-bold text-teal-400">
                  {score}/100
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  {score === 100
                    ? "All five practices are selected."
                    : `${5 - score / 20} practices need attention.`}
                </p>
              </div>

              <div className="rounded-xl bg-[#182438] p-5">
                <p className="text-sm text-gray-400">
                  Monthly spending entered
                </p>
                <p className="mt-2 text-3xl font-bold">
                  {formatCurrency(spend)}
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  {requests.toLocaleString()} monthly requests
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <Sparkles size={18} className="text-teal-400" />
                Recommended improvements
              </h3>

              {suggestions.length === 0 ? (
                <p className="mt-4 flex items-center gap-2 text-sm text-teal-300">
                  <CheckCircle2 size={18} />
                  You selected all five cost management practices.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {suggestions.map((item) => (
                    <div
                      key={item.title}
                      className="flex gap-3 rounded-lg bg-[#182438] p-4"
                    >
                      <CircleAlert
                        size={19}
                        className="mt-0.5 shrink-0 text-amber-400"
                      />
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="mt-1 text-sm text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <p className="mt-6 border-t border-gray-700 pt-4 text-xs leading-6 text-gray-500">
              Methodology: Each selected practice contributes 20 points.
              This is a self-assessment of optimization readiness, not an
              industry benchmark, security audit, or measurement of actual
              savings. Spending figures are based on your own input.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
