"use client";

import { useCurrencyPreferences } from "@/lib/currency-preferences";

export default function SettingsPage() {
  const {
    displayCurrency,
    setDisplayCurrency,
    usdToInrRate,
    setUsdToInrRate,
    formatCurrency,
  } = useCurrencyPreferences();
  const rate = Number(usdToInrRate);
  const hasRate = usdToInrRate.trim() !== "" && Number.isFinite(rate) && rate > 0;

  return (
    <main id="main-content" className="min-h-screen bg-[#080e1b] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-9">
          <p className="font-semibold text-teal-400">TOKENTUNER PREFERENCES</p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">Settings</h1>
          <p className="mt-3 max-w-2xl leading-7 text-gray-400">
            Set how estimated costs are displayed during this browsing session.
          </p>
        </div>

        <section className="rounded-2xl border border-gray-800 bg-[#111b2c] p-6 md:p-8">
          <h2 className="text-xl font-semibold">Currency display</h2>
          <p className="mt-2 text-sm leading-6 text-gray-400">
            Model prices entered in the tools are USD per million tokens. Choose USD for direct display, or provide your own INR per USD conversion rate for converted estimates.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-medium text-gray-300" htmlFor="display-currency">
              Display currency
              <select
                id="display-currency"
                value={displayCurrency}
                onChange={(event) => setDisplayCurrency(event.target.value as "USD" | "INR")}
                className="mt-2 w-full rounded-lg border border-gray-700 bg-[#080e1b] px-4 py-3 text-white focus:border-teal-400"
              >
                <option value="USD">USD — US dollar</option>
                <option value="INR">INR — Indian rupee</option>
              </select>
            </label>

            {displayCurrency === "INR" && (
              <label className="block text-sm font-medium text-gray-300" htmlFor="usd-inr-rate">
                Your conversion rate (INR per 1 USD)
                <input
                  id="usd-inr-rate"
                  type="number"
                  min="0.000001"
                  step="any"
                  inputMode="decimal"
                  value={usdToInrRate}
                  aria-invalid={!hasRate}
                  onChange={(event) => setUsdToInrRate(event.target.value)}
                  placeholder="Enter a rate"
                  className="mt-2 w-full rounded-lg border border-gray-700 bg-[#080e1b] px-4 py-3 text-white focus:border-teal-400"
                />
              </label>
            )}
          </div>

          {displayCurrency === "INR" && !hasRate && (
            <p className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200" role="status">
              Enter a conversion rate to display costs in INR. Until then, estimates remain explicitly labeled in USD. TokenTuner does not fetch or assume exchange rates.
            </p>
          )}

          <div className="mt-6 rounded-xl bg-[#182438] p-4">
            <p className="text-sm text-gray-400">Display preview</p>
            <p className="mt-1 text-2xl font-bold text-teal-300">{formatCurrency(10)}</p>
            <p className="mt-1 text-xs text-gray-500">Example conversion of US$10; this is not a provider price.</p>
          </div>

          <p className="mt-4 text-xs text-gray-500">
            Preferences are held in memory while you navigate and reset when the page is reloaded. They are not saved to an account or browser storage.
          </p>
        </section>

        <section className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-800 bg-[#111b2c] p-6">
            <h2 className="text-lg font-semibold">Calculation assumptions</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">Monthly usage period</dt>
                <dd className="font-medium">30 days</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">Annual estimates</dt>
                <dd className="font-medium">365 days</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-5 text-gray-500">
              These calculation conventions are fixed across the tools to keep comparisons consistent. Theme switching is not currently supported; the app uses its midnight dark appearance.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#111b2c] p-6">
            <h2 className="text-lg font-semibold">Demo data and limitations</h2>
            <p className="mt-3 text-sm leading-6 text-gray-400">
              Dashboard and report examples are illustrative, not actual customer usage or provider billing. Workload and price estimates use values entered in the browser. TokenTuner does not connect to provider accounts, verify current prices, store projects, or guarantee optimization savings.
            </p>
            <p className="mt-3 text-sm leading-6 text-gray-400">
              Workload intake and token estimation use local heuristics. Results should be checked against your model tokenizer and verified provider pricing before use.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
