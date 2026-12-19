
import Link from "next/link";
import { MobileNavigationMenu } from "@/components/app-navigation";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  ShieldCheck,
  Zap,
  Calculator,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Calculator,
    title: "AI Cost Analyzer",
    href: "/analyzer",
    description:
      "Estimate your LLM spending using token usage, model pricing and workload details.",
  },
  {
    icon: BrainCircuit,
    title: "Smart Model Matchmaker",
    href: "/matchmaker",
    description:
      "Compare AI models and find cost-effective choices for your specific tasks.",
  },
  {
    icon: BarChart3,
    title: "Optimization Simulator",
    href: "/simulator",
    description:
      "Explore potential savings through caching, batching and model switching.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Insights",
    href: "/explain",
    description:
      "Understand every recommendation with clear calculations and trade-offs.",
  },
  {
    icon: ShieldCheck,
    title: "AI Spend Health Check",
    href: "/health-check",
    description:
      "Evaluate your AI cost management practices and discover opportunities to improve spending efficiency.",
  },
  {
  icon: Calculator,
  title: "Token Usage Estimator",
  href: "/token-estimator",
  description:
    "Estimate input and output tokens from your text before calculating potential AI API costs.",
},
];

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-[#080e1b] text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
          <Zap className="text-teal-400" />
          Token<span className="text-teal-400">Tuner</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
  <a href="#features" className="hover:text-teal-400">Features</a>
  <a href="#how-it-works" className="hover:text-teal-400">How it works</a>
  <a href="#about" className="hover:text-teal-400">About</a>
  <Link href="/intake" className="hover:text-teal-400">
    Workload Intake
  </Link>
  <Link href="/token-estimator" className="hover:text-teal-400">
  Token Estimator
</Link>
</div>

        <Link
          href="/dashboard"
          className="hidden rounded-lg bg-teal-400 px-5 py-2.5 font-semibold text-slate-950 hover:bg-teal-300 sm:inline-flex"
        >
          Get Started <ArrowRight className="ml-1 inline" size={16} />
        </Link>
        <MobileNavigationMenu expandAt="md" />
      </nav>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
            <Sparkles size={16} />
            Smarter AI spending starts here
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Stop overpaying for
            <span className="block text-teal-400">Artificial Intelligence.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
            Understand your AI costs, compare language models and discover
            smarter ways to optimize your LLM spending — without blindly
            sacrificing performance.
          </p>

        <div className="mt-9 flex flex-wrap gap-4">
  <Link
    href="/intake"
    className="rounded-lg bg-teal-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-teal-300"
  >
    Analyze My Workload <ArrowRight className="ml-2 inline" size={17} />
  </Link>

<Link
  href="/health-check"
  className="rounded-lg border border-teal-400/50 px-6 py-3 font-semibold text-teal-300 transition hover:bg-teal-400/10"
>
  Spend Health Check
</Link>
  <Link
    href="/analyzer"
    className="rounded-lg border border-gray-700 px-6 py-3 font-semibold text-gray-200 hover:border-teal-400"
  >
    Quick Cost Calculator
  </Link>

  <a
    href="#features"
    className="rounded-lg border border-gray-700 px-6 py-3 font-semibold text-gray-200 hover:border-teal-400"
  >
    Explore Features
  </a>
</div>
          <div className="mt-10 flex gap-8 text-sm text-gray-400">
            <div>
              <p className="text-xl font-bold text-white">Multi-model</p>
              <p>Cost comparison</p>
            </div>
            <div>
              <p className="text-xl font-bold text-white">Explainable</p>
              <p>Recommendations</p>
            </div>
            <div>
              <p className="text-xl font-bold text-white">What-if</p>
              <p>Simulation</p>
            </div>
          </div>
        </div>

        {/* Dashboard preview - illustrative, not real user data */}
        <div className="rounded-2xl border border-gray-700 bg-[#111b2c] p-6 shadow-2xl shadow-teal-900/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Illustrative dashboard preview</p>
              <h2 className="mt-1 text-xl font-semibold">AI Spending Overview</h2>
            </div>
            <span className="rounded-full bg-teal-400/10 px-3 py-1 text-xs text-teal-300">
              Preview
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#182438] p-4">
              <p className="text-sm text-gray-400">Estimated monthly cost (USD)</p>
              <p className="mt-2 text-3xl font-bold">$2,840</p>
              <p className="mt-2 text-xs text-gray-500">Illustrative value</p>
            </div>
            <div className="rounded-xl bg-[#182438] p-4">
              <p className="text-sm text-gray-400">Potential savings</p>
              <p className="mt-2 text-3xl font-bold text-teal-400">$960</p>
              <p className="mt-2 text-xs text-gray-500">Illustrative estimate</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-[#182438] p-5">
            <div className="mb-5 flex items-center justify-between">
              <p className="font-medium">Optimization opportunities</p>
              <BarChart3 className="text-teal-400" />
            </div>

            {[
              ["Model switching", "High impact", "85%"],
              ["Prompt caching", "Medium impact", "65%"],
              ["Batch processing", "Potential impact", "45%"],
            ].map(([name, impact, width]) => (
              <div key={name} className="mb-5 last:mb-0">
                <div className="mb-2 flex justify-between text-sm">
                  <span>{name}</span>
                  <span className="text-teal-300">{impact}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-700">
                  <div
                    className="h-2 rounded-full bg-teal-400"
                    style={{ width }}
                  />
                </div>
              </div>
            ))}
            <p className="mt-4 text-xs text-gray-500">
              Illustrative visualization. Actual savings require workload analysis.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-gray-800 bg-[#0b1423] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold text-teal-400">WHAT TOKEN TUNER OFFERS</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Everything you need to optimize AI spending
            </h2>
            <p className="mt-4 leading-7 text-gray-400">
              Move beyond basic pricing comparisons. Understand your workloads
              and make informed optimization decisions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="rounded-xl border border-gray-800 bg-[#111b2c] p-6 transition hover:-translate-y-1 hover:border-teal-400/50"
                >
                  <Icon className="mb-5 text-teal-400" size={30} />
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    {feature.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-semibold text-teal-400">SIMPLE WORKFLOW</p>
          <h2 className="mt-4 text-3xl font-bold">From AI usage to smarter spending</h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ["01", "Describe your workload", "Enter your task, token usage and expected volume."],
              ["02", "Analyze your costs", "Compare model pricing and estimate your current spending."],
              ["03", "Optimize intelligently", "Explore recommendations and understand potential savings."],
            ].map(([number, title, description]) => (
              <div key={number}>
                <p className="text-4xl font-bold text-teal-400">{number}</p>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mx-auto mt-3 max-w-sm leading-7 text-gray-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-2xl border border-teal-400/20 bg-gradient-to-r from-[#102b36] to-[#111b2c] px-8 py-14 text-center">
          <h2 className="text-3xl font-bold">Make every AI token count.</h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Start understanding your AI costs and discover where optimization
            can make a difference.
          </p>
          <Link
            href="/analyzer"
            className="mt-8 inline-flex rounded-lg bg-teal-400 px-7 py-3 font-semibold text-slate-950 hover:bg-teal-300"
          >
            Start Analyzing <ArrowRight className="ml-2" size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 TokenTuner. AI cost intelligence platform.</p>
          <p>Understand. Compare. Optimize.</p>
        </div>
      </footer>
    </main>
  );
}
