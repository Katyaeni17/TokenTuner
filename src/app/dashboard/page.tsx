
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCurrencyPreferences } from "@/lib/currency-preferences";
import {
  Zap,
  LayoutDashboard,
  Calculator,
  BrainCircuit,
  FileBarChart,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Coins,
  Activity,
  Sparkles,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const monthlyData = [
  { month: "Jul", cost: 420 },
  { month: "Aug", cost: 510 },
  { month: "Sep", cost: 460 },
  { month: "Oct", cost: 620 },
  { month: "Nov", cost: 570 },
  { month: "Dec", cost: 680 },
];

const providerData = [
  { name: "OpenAI", value: 420, color: "#14b8a6" },
  { name: "Anthropic", value: 310, color: "#818cf8" },
  { name: "Google", value: 190, color: "#f59e0b" },
  { name: "Others", value: 80, color: "#64748b" },
];

const providers = [
  { name: "OpenAI", model: "GPT models", cost: 420, share: 42, color: "#14b8a6" },
  { name: "Anthropic", model: "Claude models", cost: 310, share: 31, color: "#818cf8" },
  { name: "Google", model: "Gemini models", cost: 190, share: 19, color: "#f59e0b" },
  { name: "Others", model: "Other providers", cost: 80, share: 8, color: "#64748b" },
];

export default function Dashboard() {
  const { formatCurrency } = useCurrencyPreferences();
  const [period, setPeriod] = useState("6 months");

  const totalCost = providers.reduce((sum, item) => sum + item.cost, 0);
  const totalTokens = 12.8;
  const potentialSavings = 240;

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
            <Link href="/dashboard" aria-current="page" className="flex items-center gap-3 rounded-lg bg-teal-400/10 px-4 py-3 text-teal-300">
              <LayoutDashboard size={19} /> Dashboard
            </Link>
            <Link href="/analyzer" className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white">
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
            <div className="mt-6 rounded-xl border border-teal-400/20 bg-teal-400/5 p-4">
              <Sparkles className="mb-2 text-teal-400" />
              <p className="font-semibold">Optimize smarter</p>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                Explore your potential AI cost savings.
              </p>
            </div>
          </div>
        </aside>

        {/* Main dashboard */}
        <section className="min-w-0 flex-1 p-5 md:p-9">

          <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">Workspace / Overview</p>
              <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>
              <p className="mt-2 text-sm text-gray-400">
                Understand your AI spending at a glance.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-lg border border-gray-700 px-3 py-2 text-xs text-teal-300">
                DEMO DATA
              </span>
              <Link href="/" className="rounded-lg border border-gray-700 px-4 py-2 text-sm hover:border-teal-400">
                Home
              </Link>
            </div>
          </header>

          {/* Metric cards */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Total AI Spending",
                value: formatCurrency(totalCost, 0),
                change: "Demo spending",
                icon: DollarSign,
                positive: false,
              },
              {
                title: "Total Tokens Used",
                value: `${totalTokens}M`,
                change: "Demo usage",
                icon: Coins,
                positive: true,
              },
              {
                title: "Potential Savings",
                value: formatCurrency(potentialSavings, 0),
                change: "Estimated opportunity",
                icon: Sparkles,
                positive: true,
              },
              {
                title: "Active Providers",
                value: "4",
                change: "Demo providers",
                icon: Activity,
                positive: true,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-gray-800 bg-[#111b2c] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">{item.title}</p>
                    <Icon className="text-teal-400" size={21} />
                  </div>
                  <p className="mt-5 text-3xl font-bold">{item.value}</p>
                  <p className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                    {item.positive ? (
                      <ArrowUpRight size={14} className="text-teal-400" />
                    ) : (
                      <ArrowDownRight size={14} className="text-gray-400" />
                    )}
                    {item.change}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="mt-7 grid gap-6 xl:grid-cols-3">

            {/* Spending chart */}
            <div className="rounded-xl border border-gray-800 bg-[#111b2c] p-6 xl:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">AI Spending Trend</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Monthly spending overview
                  </p>
                </div>
                <label htmlFor="dashboard-period" className="sr-only">Spending chart period</label>
                <select
                  id="dashboard-period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="rounded-lg border border-gray-700 bg-[#182438] px-3 py-2 text-sm text-white outline-none"
                >
                  <option>6 months</option>
                  <option>Last 3 months</option>
                </select>
              </div>

              <div className="mt-8 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart accessibilityLayer data={period === "Last 3 months" ? monthlyData.slice(-3) : monthlyData}>
                    <defs>
                      <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#293548" strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <YAxis
                      stroke="#94a3b8"
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => formatCurrency(Number(value), 0)}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#182438",
                        border: "1px solid #334155",
                        borderRadius: "10px",
                        color: "#fff",
                      }}
                      formatter={(value) => [formatCurrency(Number(value), 0), "Cost"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="cost"
                      stroke="#14b8a6"
                      strokeWidth={3}
                      fill="url(#costGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Provider chart */}
            <div className="rounded-xl border border-gray-800 bg-[#111b2c] p-6">
              <h2 className="text-lg font-semibold">Provider Distribution</h2>
              <p className="mt-1 text-sm text-gray-400">Demo cost breakdown</p>

              <div className="mt-4 h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart accessibilityLayer>
                    <Pie
                      data={providerData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={55}
                      outerRadius={82}
                      paddingAngle={4}
                    >
                      {providerData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [formatCurrency(Number(value), 0), "Cost"]}
                      contentStyle={{
                        backgroundColor: "#182438",
                        border: "1px solid #334155",
                        borderRadius: "10px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3">
                {providers.map((provider) => (
                  <div key={provider.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: provider.color }} />
                      <span className="text-gray-300">{provider.name}</span>
                    </div>
                    <span className="font-medium">{formatCurrency(provider.cost, 0)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-7 rounded-xl border border-gray-800 bg-[#111b2c] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Optimization Opportunities</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Example recommendations for the demo workload.
                </p>
              </div>
              <Link href="/simulator" className="text-sm font-medium text-teal-400 hover:text-teal-300">
                Explore Simulator →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ["Model switching", "Compare a lower-cost model for suitable tasks."],
                ["Prompt caching", "Reuse repeated prompt context where supported."],
                ["Batch processing", "Consider batch APIs for non-urgent workloads."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-lg border border-gray-700 bg-[#182438] p-4">
                  <Sparkles className="mb-3 text-teal-400" size={20} />
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-gray-500">
            TokenTuner demo dashboard. All spending, usage and savings figures are illustrative,
            not actual provider billing data.
          </p>
        </section>
      </div>
    </main>
  );
}
