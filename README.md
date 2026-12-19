# TokenTuner

TokenTuner is a developer-focused, local AI/LLM cost intelligence interface. It helps developers turn an estimated workload and editable token prices into transparent cost projections, compare models using dated, source-linked price presets or custom prices, and explore what-if savings scenarios. It is an estimator and planning tool; it does not connect to provider accounts or report actual usage.

## Why cost intelligence?

LLM spend depends on more than a model's headline price. Input and output tokens can be priced differently, usage volume changes total spend, and design choices such as model selection, prompt size, caching, or batching can affect a workload's cost. Developers need a way to examine these factors before relying on an estimate in a budget or design decision.

TokenTuner provides editable workload and price inputs, dated standard-rate snapshots with official source links, a shared calculation engine, and clearly labeled illustrative examples. Presets cover a limited selection of model families and price conditions; users should check the linked provider source and their applicable pricing tier before making operational decisions.

## Objectives and features

- Estimate daily, 30-day monthly, and 365-day annual token costs.
- Inspect input-token and output-token cost breakdowns.
- Compare source-linked provider list-price presets or custom model prices, with user-rated suitability for a workload.
- Explore sequential, user-controlled what-if reductions in the simulator.
- Estimate token counts from pasted text using local heuristics.
- Parse a simple workload description into request and token estimates.
- Review an illustrative dashboard and export an illustrative CSV report.
- View a spend health check, recommendation explanation, and settings.
- Keep calculations and preferences in the browser; no paid service is required.

## Technology and architecture

- **Next.js 16 App Router** with React 19 and TypeScript.
- **Tailwind CSS 4** through the Next.js Turbopack integration.
- **Recharts 3** for dashboard charts and **Lucide React** for icons.
- **Zod 4** is installed as a dependency; the current cost engine performs its own runtime validation and does not depend on Zod for its calculations.
- **Vitest 3** runs the TypeScript cost-engine tests in a Node environment.

Routes are implemented under `src/app`. Shared navigation lives in `src/components/app-navigation.tsx`. The common calculation functions and session-scoped currency preferences live in `src/lib`. Token-based cost pages call `src/lib/cost-engine.ts`, which validates workload and price values, calculates usage and cost breakdowns, and applies sequential savings assumptions.

The Matchmaker's editable provider price presets and integrity tests live in `src/lib/provider-pricing.ts` and `src/lib/provider-pricing.test.ts`. Their dated official source links and scope caveats are documented in `PRICING_SOURCES.md`.

## Project structure

```text
.
├── public/                         # Static starter assets
├── .github/workflows/ci.yml        # CI workflow
├── src/
│   ├── app/
│   │   ├── page.tsx                # Landing page
│   │   ├── analyzer/               # Cost analyzer
│   │   ├── dashboard/              # Illustrative dashboard
│   │   ├── explain/                # Recommendation explanation
│   │   ├── health-check/           # Spend health check
│   │   ├── intake/                 # Local workload text parser
│   │   ├── matchmaker/              # User-priced model comparison
│   │   ├── reports/                # Illustrative report and CSV export
│   │   ├── settings/               # Display preferences and limitations
│   │   ├── simulator/              # What-if savings calculator
│   │   ├── token-estimator/         # Local token-count heuristic
│   │   ├── globals.css             # Global styles and design tokens
│   │   └── layout.tsx              # Root layout and shared providers
│   ├── components/
│   │   └── app-navigation.tsx      # Shared responsive app navigation
│   └── lib/
│       ├── cost-engine.ts          # Shared usage and cost calculations
│       ├── cost-engine.test.ts     # Cost engine tests
│       └── currency-preferences.tsx # Session-only display currency context
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── ARCHITECTURE.md
├── BUILD_LOG.md                    # Draft; candidate must complete truthfully
├── CUSTOMER_CONVERSATIONS.md       # Simulated research scenarios; real interviews pending
├── DEVLOG.md
├── GTM.md
├── LANDING_COPY.md
├── METRICS.md
├── MODEL_TIERS.md                  # Provider/benchmark evidence still required
├── PRICING_SOURCES.md              # Dated official price snapshots and caveats
├── PROMPTS.md                      # No LLM prompt is implemented yet
├── RETRO.md                        # Draft answers; candidate self-rating required
├── TESTS.md
├── tsconfig.json
└── vitest.config.ts
```

## Requirements and local setup

Install a Node.js version supported by the installed Next.js release and npm, then clone or copy this repository and install the lockfile dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required by the current application. There is no `.env` setup, provider API key, or external service configuration for the implemented features.

## Project commands

```bash
npm run dev      # Start the local development server
npm test         # Run the Vitest suite once
npm run lint     # Run ESLint
npm run build    # Create the optimized production build
npm start        # Serve a previously created production build
```

## Deployment

The application has no runtime environment variables. It is deployed at [token-tuner.vercel.app](https://token-tuner.vercel.app/); the URL opened successfully and Vercel showed a Ready Production deployment. Check Vercel to confirm any newer GitHub commit has finished deploying.

**Public project repository:** [https://github.com/Katyaeni17/TokenTuner](https://github.com/Katyaeni17/TokenTuner)

**Deployed application:** [https://token-tuner.vercel.app/](https://token-tuner.vercel.app/)

## Screenshots and demo video

Required submission media has not been added yet. Add three actual screenshots of the working application and a link to a real demo video here before submitting. Do not use mock screenshots, invented links, or screenshots of illustrative data without labeling that data as illustrative.

## Decisions

1. **Deterministic cost arithmetic:** Keep token-based calculations in a shared TypeScript engine. This makes estimates inspectable and repeatable; the trade-off is that the tool depends on accurate user inputs and does not infer usage automatically.
2. **Dated source-backed price snapshots:** Offer editable official list-rate presets with source links instead of silently treating guesses as provider prices. The trade-off is that rates can change between checks and provider-specific tiers are not fully modeled.
3. **Illustrative dashboard and reports:** Keep demo views visibly labeled instead of implying they contain customer billing. The trade-off is that they do not yet demonstrate a real connected account workflow.
4. **Local heuristics for intake and token count:** Avoid paid AI calls and external tokenizer services in the current build. The trade-off is lower interpretation and tokenization accuracy, which the UI and this README disclose.
5. **No backend or persistence:** Keep the current demo lightweight and avoid collecting workload data. The trade-off is that users cannot save reports, persist preferences, or submit leads.

## Cost calculations and assumptions

All applicable token-based estimates use the shared `calculateCost` function in `src/lib/cost-engine.ts`. For a workload with `R` requests per day, `I` input tokens per request, and `O` output tokens per request, the engine calculates:

```text
monthly requests      = R × 30
monthly input tokens  = monthly requests × I
monthly output tokens = monthly requests × O
input cost            = monthly input tokens × input price per million ÷ 1,000,000
output cost           = monthly output tokens × output price per million ÷ 1,000,000
monthly cost          = input cost + output cost
daily cost            = monthly cost ÷ 30
annual cost           = monthly cost ÷ 30 × 365
cost per request      = monthly cost ÷ monthly requests
```

The month is a fixed **30-day estimate** and the year is **365 days**, so annualizing a monthly estimate uses `365 / 30`; these are consistent comparison conventions, not calendar billing periods or a forecast of actual usage. Requests per day must be a positive safe integer; token counts and entered prices must be finite and non-negative. Zero tokens and zero prices are valid. Unsafe/overflowing totals are rejected rather than presented as cost estimates.

## Matchmaker and simulator assumptions

The Matchmaker offers 17 source-linked standard list-rate snapshots across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq-hosted open-weight models. Prices were checked on 2026-12-19, are editable, and are not refreshed automatically. DeepSeek's official API page lists only two priced model families; the Groq Qwen preset is a preview model. Users can still enter custom models and prices. Suitability scores are the user's own assessments, not published benchmarks. The displayed ranking combines relative affordability and those user ratings: the cost option prioritizes the lowest estimate; balanced uses 60% suitability and 40% affordability; quality uses 80% suitability and 20% affordability. These weights are a heuristic, not an evaluation of model capability.

The Simulator also calculates its starting workload cost through the shared engine. The model, token, cache, and batch reduction controls are hypothetical percentage assumptions applied **sequentially** to the remaining monthly estimate. The displayed savings are the arithmetic result of those inputs, annualized using the same 30-day/365-day convention. They are not provider discounts, measured optimizations, or guaranteed savings, and the categories may not be independent in a real system.

## Intake and token estimator limitations

Workload Intake uses a small local, rule-based parser for English descriptions. It looks for requests per day and input/output token counts (including simple `k` and `m` suffixes). It does not use an AI model, understand arbitrary phrasing, or validate that an interpretation matches the workload; inspect the parsed values before using them.

Token Estimator uses character-count and word-count heuristics to produce an approximate token count and range. It does not call a model tokenizer. Actual tokenization varies by model, language, and text; use the selected model's tokenizer for a more precise count.

## Dashboard and report data

Dashboard charts, spend totals, provider shares, trends, and recommendation examples are **illustrative demo data**. They are not customer records, telemetry, real provider billing, or measured savings. Reports are generated from example data and exported as CSV; exporting does not connect to a billing system or turn the demo into actual usage history.

## Settings and currency display

Settings supports USD display and optional INR conversion using an INR-per-USD rate entered by the user. Token prices are entered as USD per million tokens. TokenTuner does not fetch exchange rates or choose a default rate. Without a valid rate, amounts remain labeled in USD. Currency choices and the supplied rate are held in application memory while navigating and reset on reload; there is no account or browser-storage persistence. The app currently uses its dark appearance and does not implement theme switching.

## Current limitations

- No provider billing integrations or live usage ingestion. The available price presets are a limited, dated snapshot, not an automatically refreshed or exhaustive catalog.
- No authentication, account management, backend, or persistent usage/project history.
- Dashboard and report data are examples, not user data.
- Intake parsing and token-count output are local heuristics.
- Matchmaker suitability is a user-entered score; no model benchmark or quality test is run.
- Simulator savings are hypothetical calculations, not promises or measured outcomes.
- Currency conversion depends on a user-supplied rate and is not refreshed automatically.
- No theme preference or persistent settings are implemented.
- No verified customer interviews have been documented; the supplied profiles are simulated scenarios and are not customer evidence.

## Tests

The current Vitest suite contains **35 tests** across `src/lib/cost-engine.test.ts` and `src/lib/provider-pricing.test.ts`. It covers normal cost and usage calculations, input/output breakdowns, daily/monthly/annual assumptions, volume changes, valid zero cases, invalid negative/non-finite values, unsafe totals, annualization, sequential savings, and price-preset source/data integrity. Run it with `npm test`.

## Future improvements

Possible next steps include adding component and route-level tests, extending source coverage, establishing a price refresh process, adding opt-in import paths for real billing exports, implementing benchmark-backed task-specific quality tiers, improving parser coverage and tokenizer accuracy, and adding an explicit persistence option for saved scenarios. Any integration should clearly identify its data source, freshness, privacy behavior, and limits.
