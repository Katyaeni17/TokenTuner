
"use client";

import { useState } from "react";
import { annualizeMonthlyCost } from "@/lib/cost-engine";
import { useCurrencyPreferences } from "@/lib/currency-preferences";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  FileBarChart,
  TrendingDown,
  Wallet,
  Brain,
  CheckCircle2,
  CalendarDays,
  Sparkles,
} from "lucide-react";

export default function ReportsPage() {
  const { formatCurrency: money } = useCurrencyPreferences();
  const [projectName, setProjectName] = useState("My AI Project");
  const [downloaded, setDownloaded] = useState(false);

  // Sample data based on the current TokenTuner demo.
  const currentCost = 105;
  const optimizedCost = 41.97;
  const monthlySavings = currentCost - optimizedCost;
  const annualSavings = annualizeMonthlyCost(monthlySavings);

  const models = [
    { name: "Model A", provider: "Provider 1", cost: 105 },
    { name: "Model B", provider: "Provider 2", cost: 52.5 },
    { name: "Model C", provider: "Provider 3", cost: 210 },
  ];

  const savingsPercentage =
    (monthlySavings / currentCost) * 100;

  const downloadReport = () => {
    const report = [
      "TOKENTUNER - AI COST ANALYSIS REPORT",
      "====================================",
      `Project: ${projectName}`,
      `Generated: ${new Date().toLocaleString()}`,
      "",
      "SPENDING SUMMARY",
      `Current monthly cost: ${money(currentCost)}`,
      `Optimized monthly cost: ${money(optimizedCost)}`,
      `Monthly savings: ${money(monthlySavings)}`,
      `Estimated savings: ${savingsPercentage.toFixed(1)}%`,
      `Potential annual savings: ${money(annualSavings)}`,
      "Annualization: 365 days at the same daily rate; monthly estimates assume 30 days.",
      "",
      "MODEL COMPARISON",
      "Model,Provider,Estimated Monthly Cost",
      ...models.map(
        (model) =>
          `${model.name},${model.provider},${money(model.cost)}`
      ),
      "",
      "OPTIMIZATION ASSUMPTIONS",
      "Model switching: 45%",
      "Token reduction: 15%",
      "Prompt caching: 10%",
      "Batch processing: 5%",
      "",
      "NOTE: These are illustrative scenario estimates, not actual billing data or guaranteed savings.",
    ].join("\n");

    const blob = new Blob([report], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "TokenTuner-Cost-Report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#080d19] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-teal-400">
              <FileBarChart size={19} />
              TOKEN TUNER INTELLIGENCE
            </div>

            <h1 className="text-3xl font-bold md:text-4xl">
              AI Cost Reports
            </h1>

            <p className="mt-3 max-w-xl text-slate-400">
              Understand your AI spending, compare model costs
              and explore your potential savings.
            </p>
          </div>

          <button
            onClick={downloadReport}
            aria-label="Download illustrative AI cost report as CSV"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            <Download size={18} />
            Download Report
          </button>
          {downloaded && <p className="text-sm text-teal-300" role="status" aria-live="polite">Report download started.</p>}
        </div>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
          <label htmlFor="report-project-name" className="mb-2 block text-sm text-slate-400">
            Report / Project Name
          </label>

          <input
            id="report-project-name"
            value={projectName}
            maxLength={120}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Enter your project name"
            className="w-full max-w-md rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
          />

          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <CalendarDays size={14} />
            The download includes its generation date.
          </p>
        </section>

        <section className="mb-8">
          <div className="mb-5 flex items-center gap-2">
            <Sparkles className="text-teal-400" size={20} />
            <h2 className="text-xl font-semibold">
              Spending Overview
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
              <Wallet className="mb-4 text-blue-400" size={23} />
              <p className="text-sm text-slate-400">
                Current monthly cost
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                {money(currentCost)}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
              <TrendingDown className="mb-4 text-teal-400" size={23} />
              <p className="text-sm text-slate-400">
                Optimized monthly cost
              </p>
              <h3 className="mt-2 text-2xl font-bold text-teal-300">
                {money(optimizedCost)}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
              <CheckCircle2 className="mb-4 text-green-400" size={23} />
              <p className="text-sm text-slate-400">
                Monthly savings
              </p>
              <h3 className="mt-2 text-2xl font-bold text-green-300">
                {money(monthlySavings)}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
              <FileBarChart className="mb-4 text-purple-400" size={23} />
              <p className="text-sm text-slate-400">
                Estimated savings
              </p>
              <h3 className="mt-2 text-2xl font-bold text-purple-300">
                {savingsPercentage.toFixed(1)}%
              </h3>
            </div>

          </div>
        </section>

        <section className="mb-8 rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#102a35] to-[#111a2b] p-6 md:p-8">
          <div className="flex items-center gap-3">
            <TrendingDown className="text-teal-400" size={25} />
            <h2 className="text-xl font-semibold">
              Potential Annual Savings
            </h2>
          </div>

          <h3 className="mt-5 text-4xl font-bold text-teal-300">
            {money(annualSavings)}
          </h3>

          <p className="mt-3 text-sm text-slate-400">
            Estimated annual savings at the same daily rate for 365 days; monthly estimates use 30 days.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
          <div className="mb-6 flex items-center gap-3">
            <Brain className="text-purple-400" size={22} />
            <h2 className="text-xl font-semibold">
              Model Cost Comparison
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[540px] w-full text-left text-sm">
              <caption className="sr-only">Illustrative monthly cost comparison for sample models</caption>
              <thead>
                <tr className="border-b border-slate-700 text-slate-400">
                  <th className="pb-4">Model</th>
                  <th className="pb-4">Provider</th>
                  <th className="pb-4 text-right">
                    Monthly Cost
                  </th>
                </tr>
              </thead>

              <tbody>
                {models.map((model, index) => (
                  <tr
                    key={model.name}
                    className="border-b border-slate-800 last:border-0"
                  >
                    <td className="py-4 font-medium">
                      {index === 1 && (
                        <span className="mr-2 text-teal-400">★</span>
                      )}
                      {model.name}
                    </td>

                    <td className="py-4 text-slate-400">
                      {model.provider}
                    </td>

                    <td className="py-4 text-right font-semibold">
                      {money(model.cost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Model B is the lowest-cost option among these sample
            entries. Pricing alone does not establish model quality.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
          <h2 className="mb-5 text-xl font-semibold">
            Optimization Recommendations
          </h2>

          <div className="space-y-4">

            {[
              {
                title: "Consider lower-cost model alternatives",
                description:
                  "Compare eligible models against your task requirements before switching.",
                saving: "45% scenario assumption",
              },
              {
                title: "Reduce unnecessary token usage",
                description:
                  "Review lengthy prompts and avoid generating more output than needed.",
                saving: "15% scenario assumption",
              },
              {
                title: "Explore prompt caching",
                description:
                  "Check whether repeated input can benefit from provider-supported caching.",
                saving: "10% scenario assumption",
              },
              {
                title: "Evaluate batch processing",
                description:
                  "Consider batch workflows for tasks that do not require immediate responses.",
                saving: "5% scenario assumption",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-700 bg-[#0b1322] p-4"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row">
                  <h3 className="font-semibold">
                    {item.title}
                  </h3>
                  <span className="text-xs font-medium text-teal-400">
                    {item.saving}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <h3 className="font-semibold text-amber-300">
            Report Disclaimer
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            This report currently uses illustrative demo values.
            Costs and savings are estimates based on sample workload
            and pricing assumptions, not actual provider billing
            records or guaranteed discounts. Replace sample values
            with verified data before making business decisions.
          </p>
        </section>

        <div className="mt-8 flex flex-wrap justify-between gap-4">
          <Link
            href="/simulator"
            className="rounded-lg border border-slate-700 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-teal-400 hover:text-white"
          >
            Back to Simulator
          </Link>

          <button
            onClick={downloadReport}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            <Download size={17} />
            Export Cost Report
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          TokenTuner · AI Cost Intelligence
        </p>

      </div>
    </main>
  );
}
