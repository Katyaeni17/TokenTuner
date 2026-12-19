
"use client";

import { useMemo, useState } from "react";
import { calculateCost } from "@/lib/cost-engine";
import { PROVIDER_PRICE_PRESETS } from "@/lib/provider-pricing";
import { useCurrencyPreferences } from "@/lib/currency-preferences";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  CircleDollarSign,
  Sparkles,
  Target,
} from "lucide-react";

type Model = {
  name: string;
  provider: string;
  inputPrice: number;
  outputPrice: number;
  fitRating: number;
  presetId?: string;
};

type Priority = "cost" | "balanced" | "quality";

const workloadTypes = [
  "Customer support chatbot",
  "Code generation",
  "Text summarization",
  "Content generation",
  "Data extraction",
  "General question answering",
];

const initialPresetIds = [
  "openai-gpt-6.3-astra",
  "anthropic-claude-sonnet-5.5",
  "google-gemini-3.5-flash-lite",
];

const providerNames = [...new Set(PROVIDER_PRICE_PRESETS.map((preset) => preset.provider))];

function modelFromPreset(presetId: string, fitRating: number): Model {
  const preset = PROVIDER_PRICE_PRESETS.find((item) => item.id === presetId);
  if (!preset) throw new Error(`Unknown model price preset: ${presetId}`);

  return {
    name: preset.model,
    provider: preset.provider,
    inputPrice: preset.inputPricePerMillion,
    outputPrice: preset.outputPricePerMillion,
    fitRating,
    presetId: preset.id,
  };
}

export default function MatchmakerPage() {
  const { formatCurrency } = useCurrencyPreferences();
  const [requests, setRequests] = useState(1000);
  const [inputTokens, setInputTokens] = useState(2000);
  const [outputTokens, setOutputTokens] = useState(500);

  const [workload, setWorkload] = useState(workloadTypes[0]);
  const [priority, setPriority] = useState<Priority>("balanced");

  const [models, setModels] = useState<Model[]>(
    initialPresetIds.map((presetId, index) => modelFromPreset(presetId, index === 0 ? 3 : 4))
  );

  const basicInputsValid =
    Number.isSafeInteger(requests) && requests > 0 &&
    [inputTokens, outputTokens].every(
      (value) => Number.isFinite(value) && value >= 0
    ) &&
    models.every(
      (model) =>
        model.name.trim() !== "" &&
        model.provider.trim() !== "" &&
        Number.isFinite(model.inputPrice) &&
        model.inputPrice >= 0 &&
        Number.isFinite(model.outputPrice) &&
        model.outputPrice >= 0 &&
        Number.isInteger(model.fitRating) &&
        model.fitRating >= 1 &&
        model.fitRating <= 5
    );

  const updateModel = (
    index: number,
    field: keyof Model,
    value: string
  ) => {
    setModels((current) =>
      current.map((model, i) =>
        i === index
          ? {
              ...model,
              presetId: field === "fitRating" ? model.presetId : undefined,
              [field]:
                field === "name" || field === "provider"
                  ? value
                  : value === "" ? Number.NaN : Number(value),
            }
          : model
      )
    );
  };

  const selectModelPreset = (index: number, presetId: string) => {
    const preset = PROVIDER_PRICE_PRESETS.find((item) => item.id === presetId);
    setModels((current) =>
      current.map((model, i) =>
        i === index
          ? preset
            ? { ...modelFromPreset(preset.id, model.fitRating) }
            : { ...model, presetId: undefined }
          : model
      )
    );
  };

  const results = useMemo(() => {
    if (!basicInputsValid) return [];

    let calculated;
    try {
      calculated = models.map((model) => {
        const cost = calculateCost(
          {
            requestsPerDay: requests,
            inputTokensPerRequest: inputTokens,
            outputTokensPerRequest: outputTokens,
          },
          {
            inputPricePerMillion: model.inputPrice,
            outputPricePerMillion: model.outputPrice,
          }
        );

        return { ...model, monthlyCost: cost.monthlyCost };
      });
    } catch {
      return [];
    }

    const lowestCost = Math.min(
      ...calculated.map((model) => model.monthlyCost)
    );

    return calculated.map((model) => {
      const affordability =
        model.monthlyCost === 0
          ? lowestCost === 0 ? 1 : 0
          : lowestCost / model.monthlyCost;

      const fit = model.fitRating / 5;

      let matchScore = affordability;

      if (priority === "balanced") {
        matchScore = fit * 0.6 + affordability * 0.4;
      }

      if (priority === "quality") {
        matchScore = fit * 0.8 + affordability * 0.2;
      }

      return {
        ...model,
        matchScore,
      };
    });
  }, [models, requests, inputTokens, outputTokens, priority, basicInputsValid]);

  const rankedResults = [...results].sort(
    (a, b) => b.matchScore - a.matchScore
  );

  const bestMatch = rankedResults[0];

  const cheapestModel = [...results].sort(
    (a, b) => a.monthlyCost - b.monthlyCost
  )[0];

  const priorityDescription = {
    cost: "Recommendations prioritize the lowest estimated monthly cost.",
    balanced:
      "Recommendations consider your suitability rating (60%) and affordability (40%).",
    quality:
      "Recommendations prioritize your suitability rating (80%) while still considering cost (20%).",
  };

  const validInputs = basicInputsValid && results.length === models.length;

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
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-teal-400">
            <Brain size={18} />
            TOKEN TUNER INTELLIGENCE
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            Smart Model Matchmaker
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Find a suitable AI model for your workload by
            comparing estimated cost and your own suitability assessment.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">

          {/* WORKLOAD CONFIGURATION */}

          <section className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6 lg:col-span-1">
            <h2 className="mb-5 text-lg font-semibold">
              Your Workload
            </h2>

            <label htmlFor="matchmaker-workload" className="mb-2 block text-sm text-slate-400">
              Workload type
            </label>

            <select
              id="matchmaker-workload"
              value={workload}
              onChange={(e) => setWorkload(e.target.value)}
              className="mb-5 w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 text-sm outline-none focus:border-teal-400"
            >
              {workloadTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <label htmlFor="matchmaker-requests" className="mb-2 block text-sm text-slate-400">
              Requests per day
            </label>

            <input
              id="matchmaker-requests"
              type="number"
              min="1"
              step="1"
              aria-describedby="matchmaker-validation"
              aria-invalid={!validInputs}
              value={Number.isFinite(requests) ? requests : ""}
              onChange={(e) =>
                setRequests(e.target.value === "" ? Number.NaN : Number(e.target.value))
              }
              className="mb-5 w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
            />

            <label htmlFor="matchmaker-input-tokens" className="mb-2 block text-sm text-slate-400">
              Average input tokens per request
            </label>

            <input
              id="matchmaker-input-tokens"
              type="number"
              min="0"
              step="any"
              aria-describedby="matchmaker-validation"
              aria-invalid={!validInputs}
              value={Number.isFinite(inputTokens) ? inputTokens : ""}
              onChange={(e) =>
                setInputTokens(e.target.value === "" ? Number.NaN : Number(e.target.value))
              }
              className="mb-5 w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
            />

            <label htmlFor="matchmaker-output-tokens" className="mb-2 block text-sm text-slate-400">
              Average output tokens per request
            </label>

            <input
              id="matchmaker-output-tokens"
              type="number"
              min="0"
              step="any"
              aria-describedby="matchmaker-validation"
              aria-invalid={!validInputs}
              value={Number.isFinite(outputTokens) ? outputTokens : ""}
              onChange={(e) =>
                setOutputTokens(e.target.value === "" ? Number.NaN : Number(e.target.value))
              }
              className="mb-5 w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 outline-none focus:border-teal-400"
            />

            <label htmlFor="matchmaker-priority" className="mb-2 block text-sm text-slate-400">
              Optimization priority
            </label>

            <select
              id="matchmaker-priority"
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as Priority)
              }
              className="w-full rounded-lg border border-slate-700 bg-[#080d19] p-3 text-sm outline-none focus:border-teal-400"
            >
              <option value="cost">Lowest cost</option>
              <option value="balanced">Balanced cost and suitability</option>
              <option value="quality">Suitability first</option>
            </select>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              Monthly estimates assume 30 days of consistent usage.
            </p>
          </section>

          {/* MODEL CONFIGURATION */}

          <section className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6 lg:col-span-2">
            <div className="mb-5 flex items-center gap-2">
              <CircleDollarSign className="text-teal-400" size={21} />
              <h2 className="text-lg font-semibold">
                Model Pricing and Suitability
              </h2>
            </div>

            <p className="mb-5 text-sm leading-6 text-slate-400">
              Choose an official-price preset or enter a custom model and its input/output prices per million tokens. Rate suitability based on your own testing.
            </p>

            <p className="mb-5 rounded-lg border border-amber-400/30 bg-amber-400/5 p-4 text-sm leading-6 text-amber-200">
              Preset prices are official list-rate snapshots checked December 19, 2026, and can change. Verify the linked provider source before using an estimate. Suitability ratings start as editable examples and are not benchmarks. DeepSeek currently lists only two priced model families; Groq&apos;s Qwen preset is a preview model.
            </p>

            <div className="space-y-4">
              {models.map((model, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-700 bg-[#0b1322] p-4"
                >
                  <h3 className="mb-4 font-semibold text-teal-300">
                    Model {String.fromCharCode(65 + index)}
                  </h3>

                  <label htmlFor={`model-${index}-preset`} className="mb-1 block text-xs text-slate-400">
                    Official price preset
                  </label>
                  <select
                    id={`model-${index}-preset`}
                    value={model.presetId ?? ""}
                    onChange={(event) => selectModelPreset(index, event.target.value)}
                    className="mb-4 w-full rounded-lg border border-slate-700 bg-[#111a2b] p-2 text-sm outline-none focus:border-teal-400"
                  >
                    <option value="">Custom price entry</option>
                    {providerNames.map((provider) => (
                      <optgroup key={provider} label={provider}>
                        {PROVIDER_PRICE_PRESETS.filter((preset) => preset.provider === provider).map((preset) => (
                          <option key={preset.id} value={preset.id}>
                            {preset.tier} — {preset.model} (${preset.inputPricePerMillion} / ${preset.outputPricePerMillion})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>

                  <div className="mb-4 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`model-${index}-name`} className="mb-1 block text-xs text-slate-400">
                        Model name
                      </label>
                      <input
                        id={`model-${index}-name`}
                        aria-describedby="matchmaker-validation"
                        aria-invalid={!validInputs}
                        value={model.name}
                        onChange={(e) =>
                          updateModel(index, "name", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-[#111a2b] p-2 text-sm outline-none focus:border-teal-400"
                      />
                    </div>

                    <div>
                      <label htmlFor={`model-${index}-provider`} className="mb-1 block text-xs text-slate-400">
                        Provider
                      </label>
                      <input
                        id={`model-${index}-provider`}
                        aria-describedby="matchmaker-validation"
                        aria-invalid={!validInputs}
                        value={model.provider}
                        onChange={(e) =>
                          updateModel(index, "provider", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-[#111a2b] p-2 text-sm outline-none focus:border-teal-400"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`model-${index}-input-price`} className="mb-1 block text-xs text-slate-400">
                        Input price ($ / 1M)
                      </label>
                      <input
                        type="number"
                        id={`model-${index}-input-price`}
                        min="0"
                        step="any"
                        aria-describedby="matchmaker-validation"
                        aria-invalid={!validInputs}
                        value={Number.isFinite(model.inputPrice) ? model.inputPrice : ""}
                        onChange={(e) =>
                          updateModel(index, "inputPrice", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-[#111a2b] p-2 text-sm outline-none focus:border-teal-400"
                      />
                    </div>

                    <div>
                      <label htmlFor={`model-${index}-output-price`} className="mb-1 block text-xs text-slate-400">
                        Output price ($ / 1M)
                      </label>
                      <input
                        type="number"
                        id={`model-${index}-output-price`}
                        min="0"
                        step="any"
                        aria-describedby="matchmaker-validation"
                        aria-invalid={!validInputs}
                        value={Number.isFinite(model.outputPrice) ? model.outputPrice : ""}
                        onChange={(e) =>
                          updateModel(index, "outputPrice", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-[#111a2b] p-2 text-sm outline-none focus:border-teal-400"
                      />
                    </div>
                  </div>

                  {model.presetId && (() => {
                    const preset = PROVIDER_PRICE_PRESETS.find((item) => item.id === model.presetId);
                    return preset ? (
                      <div className="mt-3 text-xs leading-5 text-slate-400">
                        <a href={preset.sourceUrl} target="_blank" rel="noreferrer" className="text-teal-300 underline underline-offset-2">
                          Official {preset.provider} pricing source
                        </a>
                        <span> · Checked {preset.checkedAt}. {preset.note}</span>
                      </div>
                    ) : null;
                  })()}

                  <div className="mt-4">
                    <label htmlFor={`model-${index}-fit`} className="mb-2 block text-xs text-slate-400">
                      Your suitability rating for {workload} (1–5)
                    </label>

                    <select
                      id={`model-${index}-fit`}
                        aria-describedby="matchmaker-validation"
                      value={model.fitRating}
                      onChange={(e) =>
                        updateModel(index, "fitRating", e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-700 bg-[#111a2b] p-2 text-sm outline-none focus:border-teal-400"
                    >
                      <option value="1">1 - Poor fit</option>
                      <option value="2">2 - Below average</option>
                      <option value="3">3 - Acceptable</option>
                      <option value="4">4 - Good fit</option>
                      <option value="5">5 - Excellent fit</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-5 text-amber-300">
              Suitability ratings are your own assessments, not
              published benchmarks or independently verified quality scores.
            </p>
          </section>
        </div>

        {/* RECOMMENDATION */}

        <section className="mt-8 rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#102a35] to-[#111a2b] p-6 md:p-8">
          <div className="flex items-center gap-2 text-teal-400">
            <Sparkles size={20} />
            <span className="text-sm font-semibold">
              MATCHMAKER RESULT
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold" aria-live="polite" aria-atomic="true">
            Your recommended model
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Workload: {workload}
          </p>

          <p id="matchmaker-validation" className={validInputs ? "sr-only" : "mt-5 text-sm text-red-300"} role="alert" aria-live="polite">
            {validInputs ? "" : "Enter a whole number of daily requests, non-negative token counts and prices, model names, and suitability ratings within the allowed range."}
          </p>

          {validInputs ? (
            <>
              <div className="mt-5 grid gap-6 md:grid-cols-2" role="status" aria-live="polite" aria-atomic="true">
                <div>
                  <p className="text-sm text-slate-400">
                    Recommended model
                  </p>
                  <p className="mt-2 text-2xl font-bold text-teal-300">
                    {bestMatch.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {bestMatch.provider}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    Estimated monthly cost
                  </p>
                  <p className="mt-2 text-3xl font-bold">
                    {formatCurrency(bestMatch.monthlyCost)}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-black/20 p-4">
                <CheckCircle2
                  className="mt-0.5 shrink-0 text-teal-400"
                  size={20}
                />
                <div className="text-sm leading-6 text-slate-300">
                  <p>{priorityDescription[priority]}</p>
                  <p className="mt-2">
                    This model received a suitability rating of{" "}
                    {bestMatch.fitRating}/5 from your assessment.
                    Its estimated monthly cost is{" "}
                    {formatCurrency(bestMatch.monthlyCost)}.
                  </p>
                  <p className="mt-2">
                    The cheapest option is {cheapestModel.name} at{" "}
                    {formatCurrency(cheapestModel.monthlyCost)} per month.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-3 text-sm text-slate-400">Recommendations are hidden until all workload and model values are valid.</p>
          )}
        </section>

        {/* COMPARISON */}

        <section className="mt-8 rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
          <div className="mb-5 flex items-center gap-2">
            <Target className="text-teal-400" size={20} />
            <h2 className="text-lg font-semibold">
              Model Cost and Suitability Comparison
            </h2>
          </div>

          <div className="space-y-5">
            {validInputs ? rankedResults.map((model, index) => (
              <div key={model.name + index}>
                <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                  <span className="font-medium">
                    {index === 0 ? "★ " : ""}
                    {model.name} — {model.provider}
                  </span>
                  <span className="font-semibold text-teal-300">
                    {formatCurrency(model.monthlyCost)} / month
                  </span>
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-400">
                  <span>Your suitability rating: {model.fitRating}/5</span>
                  <span>
                    {index === 0 ? "Recommended" : `Rank ${index + 1}`}
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-teal-400"
                    style={{
                      width: `${
                        model.monthlyCost === 0 &&
                        Math.max(...results.map((r) => r.monthlyCost)) === 0
                          ? 100
                          : model.monthlyCost === 0
                            ? 0
                            : (model.monthlyCost /
                                Math.max(...results.map((r) => r.monthlyCost), 1)) *
                              100
                      }%`,
                    }}
                  />
                </div>
              </div>
            )) : <p className="text-sm text-slate-400">Model comparisons will appear when the workload and all model entries are valid.</p>}
          </div>

          <p className="mt-5 text-xs leading-5 text-slate-500">
            Ranking uses your selected priority and your manually entered
            suitability ratings. Cost bars represent relative monthly cost,
            not model quality.
          </p>
        </section>

        {/* NAVIGATION */}

        <div className="mt-8 flex flex-wrap justify-end gap-4">
          {validInputs && (
            <Link
              href={`/explain?requests=${requests}&inputTokens=${inputTokens}&outputTokens=${outputTokens}&currentName=${encodeURIComponent(cheapestModel.name)}&currentInputPrice=${cheapestModel.inputPrice}&currentOutputPrice=${cheapestModel.outputPrice}&recommendedName=${encodeURIComponent(bestMatch.name)}&recommendedInputPrice=${bestMatch.inputPrice}&recommendedOutputPrice=${bestMatch.outputPrice}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-purple-400 px-5 py-3 font-semibold text-purple-300 transition hover:bg-purple-500/10"
            >
              <Sparkles size={17} />
              Explain Recommendation
            </Link>
          )}

          <Link
            href="/analyzer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            Open Cost Analyzer
            <ArrowRight size={17} />
          </Link>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          TokenTuner · Estimates use the prices and workload you enter.
        </p>
      </div>
    </main>
  );
}
