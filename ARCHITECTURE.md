# Architecture

## System diagram

```mermaid
flowchart TD
  Visitor[Developer in browser] --> Pages[Next.js App Router pages]
  Pages --> FormState[Page-local React form state]
  FormState --> Validation[Page validation]
  Validation --> Engine[src/lib/cost-engine.ts]
  Engine --> Results[Cost breakdown and estimates]
  Pages --> Intake[Local rule-based workload parser]
  Pages --> Tokens[Local character and word token heuristic]
  Pages --> Demo[Illustrative dashboard and report data]
  Pages --> Currency[In-memory currency preference provider]
  Results --> User[Rendered in browser]
```

## Data flow

The user enters a workload and token prices in a feature page. The page parses the form values and rejects invalid inputs before displaying an estimate. Token-based calculations use `calculateCost` from `src/lib/cost-engine.ts`; workload totals use `calculateUsage`, and the Simulator's hypothetical sequential reductions use `applySequentialSavings`. Results are rendered by the same browser application. Intake currently uses local regular expressions, not an LLM, and the token estimator uses local word/character heuristics.

The dashboard and report use illustrative static data. Report export creates a CSV in the browser. The currency provider holds USD/INR display settings in React memory for the current loaded app; it neither persists values nor fetches exchange rates. There is no API/server data flow, database, authentication, or external provider connection in this version.

## Stack choice

The project uses Next.js App Router, React, and TypeScript. Next.js provides the route structure and production build used by the application; TypeScript supports typed workload/pricing contracts in the shared deterministic cost engine. Tailwind CSS supplies the existing responsive Midnight Aurora styling. Recharts renders dashboard examples, Lucide React provides icons, and Vitest tests the cost engine and the source-backed model-price presets. No AI SDK, database, or transactional-email dependency is currently used.

## Cost, privacy, and scale boundaries

There are no LLM requests, API keys, or billable model calls in this implementation, so there is no LLM request budget or latency policy to document as active behavior. A small, dated list-rate snapshot is held in `src/lib/provider-pricing.ts` and shown as editable Matchmaker presets with source links. It is not automatically refreshed and excludes provider-specific price tiers/discounts. Do not put a provider secret in the client. Adding an LLM feature would require a server-side endpoint, schema validation, bounded input, per-IP throttling, an enforced daily spend cap, timeout/fallback behavior, and tests before release.

The current project cannot support 10,000 persistent reports per day: it has no backend, durable storage, queue, or telemetry pipeline. A scalable version would introduce a server-side API, validated report schema, managed database with retention controls, rate limiting, background email delivery, observability, and load testing. Those are future architecture proposals, not present capabilities.
