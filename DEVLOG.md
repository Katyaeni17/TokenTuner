# Development Log

This log summarizes the implementation sequence reflected in the project and work session. Exact work dates and hours were not recorded in the repository, so this is not a substitute for the assignment's dated six-day `BUILD_LOG.md`.

1. **Lint and build cleanup** — Corrected reported lint issues and removed the external font dependency in favor of a system stack.
2. **Calculation tests** — Added Vitest and 32 tests for the shared cost engine.
3. **Cost consistency and validation** — Routed applicable token estimates through the shared engine; added safeguards for invalid, non-finite, and unsafe estimates and documented fixed 30-day/365-day conventions.
4. **Navigation and settings** — Added shared navigation, fixed settings routing, and added session-only USD/INR display preferences.
5. **Accessibility and responsive UX** — Added associated labels, visible focus states, live validation/result announcements, mobile adjustments, and clearer illustrative-data messaging.
6. **Documentation and final review** — Replaced the starter README with implementation-specific setup, architecture, calculations, and limitations. Matchmaker presets are dated, source-linked standard-rate snapshots, not live pricing.
7. **Price provenance** — Added dated official list-rate snapshots with source links as editable Matchmaker presets. DeepSeek's documented two-family coverage and Groq's preview-model status remain explicit.

## Current verification

- `npm test`: 35 tests pass across the cost engine and provider-price preset data.
- `npm run lint`: passes.
- `npm run build`: passes and prerenders the app routes.
- `npx tsc --noEmit`: passes when run after Next.js has generated its route types.

## Still required for the assignment

This log is a summary based on visible code and task history, not a dated activity record. Complete `BUILD_LOG.md` from actual notes/calendar/terminal history; do not infer hours or fabricate events. The supplied research profiles are simulated, so three real customer interviews are still required.

The assignment's required LLM-powered intake, multi-line workload and quality-tier recommendations, cache/batch/routing/committed-capacity analysis, persistent lead capture and email, and shareable report URLs are not implemented in this prototype. `PROMPTS.md`, `MODEL_TIERS.md`, and `TESTS.md` describe these gaps. Do not present the prototype as satisfying those MVP requirements.
