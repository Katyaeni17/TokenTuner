
"use client";

import { useState } from "react";
import { calculateUsage } from "@/lib/cost-engine";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

type Workload = {
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

export default function IntakePage() {
  const [description, setDescription] = useState(
    "I make 5000 API requests per day. Each request uses 3000 input tokens and generates 800 output tokens."
  );

  const [workload, setWorkload] = useState<Workload | null>(null);
  const [error, setError] = useState("");

  const parseWorkload = () => {
    setError("");
    setWorkload(null);

    const text = description.toLowerCase().replace(/,/g, "");

    const requestMatch = text.match(
      /(\d+(?:\.\d+)?)\s*(k|m)?\s*(?:api\s*)?(?:requests?|calls?|queries?)\s*(?:per|a|\/)\s*(?:day|daily)/i
    );

    const inputMatch = text.match(
      /(\d+(?:\.\d+)?)\s*(k|m)?\s*(?:input|prompt)\s*tokens?/i
    );

    const outputMatch = text.match(
      /(\d+(?:\.\d+)?)\s*(k|m)?\s*(?:output|completion|response)\s*tokens?/i
    );

    const convert = (match: RegExpMatchArray) => {
      const number = Number(match[1]);
      const suffix = match[2]?.toLowerCase();

      return number * (suffix === "k" ? 1000 : suffix === "m" ? 1000000 : 1);
    };

    if (!requestMatch || !inputMatch || !outputMatch) {
      setError(
        "I couldn't identify all three values. Please mention requests per day, input tokens per request, and output tokens per request."
      );
      return;
    }

    const parsed = {
      requests: convert(requestMatch),
      inputTokens: convert(inputMatch),
      outputTokens: convert(outputMatch),
    };

    if (
      !Number.isSafeInteger(parsed.requests) ||
      !Number.isSafeInteger(parsed.inputTokens) ||
      !Number.isSafeInteger(parsed.outputTokens) ||
      parsed.requests <= 0 ||
      parsed.inputTokens < 0 ||
      parsed.outputTokens < 0
    ) {
      setError("Please enter valid positive request counts and non-negative token counts.");
      return;
    }

    try {
      calculateUsage({
        requestsPerDay: parsed.requests,
        inputTokensPerRequest: parsed.inputTokens,
        outputTokensPerRequest: parsed.outputTokens,
      });
    } catch {
      setError("These values are too large to calculate safely. Please enter a smaller workload.");
      return;
    }

    setWorkload(parsed);
  };

  const monthlyUsage = workload
    ? calculateUsage({
        requestsPerDay: workload.requests,
        inputTokensPerRequest: workload.inputTokens,
        outputTokensPerRequest: workload.outputTokens,
      })
    : null;
  const monthlyRequests = monthlyUsage?.monthlyRequests ?? 0;
  const monthlyInput = monthlyUsage?.monthlyInputTokens ?? 0;
  const monthlyOutput = monthlyUsage?.monthlyOutputTokens ?? 0;

  const formatNumber = (value: number) =>
    value.toLocaleString("en-US");

  const explainUrl = workload
    ? `/explain?requests=${workload.requests}&inputTokens=${workload.inputTokens}&outputTokens=${workload.outputTokens}`
    : "";

  return (
    <main id="main-content" className="min-h-screen bg-[#080d25] text-white px-5 py-8 md:px-10">
      <div className="max-w-5xl mx-auto">

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-2 text-teal-400 mb-3">
            <Sparkles size={20} />
            <span className="text-sm font-semibold">
              INTELLIGENT WORKLOAD ANALYSIS
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Describe Your AI Workload
          </h1>

          <p className="text-gray-400 max-w-2xl">
            Describe your application&apos;s API usage in plain English.
            TokenTuner extracts workload information and prepares it
            for cost analysis.
          </p>
        </div>

        <section className="bg-[#111936] border border-white/10 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="text-purple-400" size={21} />
            <h2 className="text-lg font-semibold">
              Your workload description
            </h2>
          </div>

          <label htmlFor="workload-description" className="sr-only">Describe your workload in plain English</label>
          <textarea
            id="workload-description"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setWorkload(null);
              setError("");
            }}
            rows={6}
            maxLength={4000}
            aria-describedby="workload-description-hint workload-character-count"
            aria-invalid={Boolean(error)}
            placeholder="Example: I make 5000 API requests per day. Each request uses 3000 input tokens and generates 800 output tokens."
            className="w-full rounded-xl bg-[#080d25] border border-white/10 p-4 text-white outline-none focus:border-purple-400 resize-y"
          />

          <p id="workload-description-hint" className="text-xs text-gray-500 mt-3">
            Include requests per day, input tokens per request,
            and output tokens per request. Maximum description length: 4,000 characters.
          </p>
          <p id="workload-character-count" className="mt-1 text-xs text-gray-500">
            {description.length.toLocaleString()} / 4,000 characters
          </p>

          <button
            onClick={parseWorkload}
            className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-teal-500 px-6 py-3 font-semibold text-white hover:opacity-90 transition"
          >
            <Sparkles size={18} />
            Analyze My Workload
          </button>

          {error && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300" role="alert" aria-live="assertive">
              <AlertCircle size={20} className="shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}
        </section>

        {workload && (
          <section className="mt-8 space-y-6">

            <div className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-5" role="status" aria-live="polite">
              <div className="flex items-center gap-2 text-teal-300 mb-2">
                <CheckCircle2 size={20} />
                <h2 className="font-semibold">
                  Workload successfully extracted
                </h2>
              </div>
              <p className="text-sm text-gray-400">
                Review the extracted values below before continuing.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#111936] border border-white/10 p-5">
                <p className="text-sm text-gray-400">Requests per day</p>
                <p className="text-2xl font-bold mt-2">
                  {formatNumber(workload.requests)}
                </p>
              </div>

              <div className="rounded-xl bg-[#111936] border border-white/10 p-5">
                <p className="text-sm text-gray-400">Input tokens/request</p>
                <p className="text-2xl font-bold mt-2">
                  {formatNumber(workload.inputTokens)}
                </p>
              </div>

              <div className="rounded-xl bg-[#111936] border border-white/10 p-5">
                <p className="text-sm text-gray-400">Output tokens/request</p>
                <p className="text-2xl font-bold mt-2">
                  {formatNumber(workload.outputTokens)}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#111936] border border-white/10 p-6">
              <h2 className="text-lg font-semibold mb-5">
                Estimated Monthly Usage
              </h2>
              <p className="mb-4 text-xs text-gray-500">
                Monthly usage assumes 30 days of consistent request volume.
              </p>

              <div className="space-y-4">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Total API requests</span>
                  <strong>{formatNumber(monthlyRequests)}</strong>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Total input tokens</span>
                  <strong>{formatNumber(monthlyInput)}</strong>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Total output tokens</span>
                  <strong>{formatNumber(monthlyOutput)}</strong>
                </div>
              </div>
            </div>

            <Link
              href={explainUrl}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-teal-400 px-6 py-3 font-semibold text-slate-950 hover:bg-teal-300 transition"
            >
              Continue to Cost Explanation
              <ArrowRight size={18} />
            </Link>
          </section>
        )}

        <div className="mt-8 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
          <p className="text-sm text-gray-400">
            <strong className="text-yellow-300">Transparency note:</strong>
            This first version uses a local rule-based text parser,
            not an external AI model. Your description stays in the
            browser and is not sent to an AI provider.
          </p>
        </div>

      </div>
    </main>
  );
}
