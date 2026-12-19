# Retrospective — draft for candidate review

These draft answers use documented project behavior and the simulated research scenarios supplied for the project. Those scenarios are not verified interviews; do not describe them as customer feedback. Review every first-person statement and revise it to match your experience before submission.

## 1. The hardest bug and how I found it

One concrete bug was the Matchmaker rendering a React warning that an input received `NaN` for its `value`. The warning pointed to a model price field. A blank or invalid numeric entry could become a non-finite number, which is not a valid controlled input value. The fix keeps invalid fields visually blank and lets the existing validation prevent a calculation until the values are valid. I did not weaken validation to hide the issue. The cost engine tests cover `NaN` and infinity, and the project verification record shows the tests, lint, and production build passed. The useful lesson was to handle the display state and calculation validity separately: a blank field should look blank, while invalid input must still block a misleading result.

## 2. A decision I reversed

The Matchmaker originally relied on user-entered model names and prices, while the assignment called for provider pricing sources. Leaving illustrative values in place would have made it hard to distinguish estimates from verified rates. The project now has editable presets linked to official pricing pages, with the check date and caveats recorded in the app and `PRICING_SOURCES.md`. The preset list is limited and is not refreshed automatically; provider pricing conditions such as caching, batching, and long-context rates are not all modeled. I kept custom price entry so a user can still use a rate that applies to their own account or pricing tier. This addresses source transparency while making clear that the catalog is not a live billing integration or quality benchmark.

## 3. How my intake prompt evolved

TokenTuner does not currently use an LLM intake prompt. Workload intake and token estimation use local heuristics; the app does not send user text to an AI service. There is therefore no prompt history or prompt revision to describe. This keeps the current estimator lightweight and avoids an API dependency, but the parser and token count are approximations and can miss context or tokenize text differently from a provider. A future AI-assisted intake feature would need a documented prompt, representative inputs that fail, validation of structured output, and clear handling of user data before it could be described as implemented.

## 4. How I used AI coding tools

I used Codex as a coding assistant to inspect and update the existing TokenTuner project, including cost calculations, tests, navigation, source-linked price presets, and project documentation. I reviewed the resulting files and ran the project checks rather than treating generated changes as verified automatically. The recorded verification was 35 passing Vitest tests, a successful ESLint run, and a successful production build that generated the application routes. One issue caught during review was the Matchmaker's `NaN` input warning; another submission gap was that illustrative or user-entered prices alone did not meet the assignment's request for official pricing sources. The price catalog now links to provider sources, but it remains a dated snapshot that needs future review. Edit this answer if the tools or verification work do not match your own experience.

## 5. Self-rating

- Discipline: 7/10 — The project was deployed and verified, though the daily work log wasn’t kept contemporaneously.
- Code quality: 8/10 — Shared cost calculations, 35 passing tests, and successful lint and build checks; some integrations remain unimplemented.
- Design sense: 7/10 — The app preserves a consistent visual style and responsive layouts; manual browser checks may still find issues.
- Problem-solving: 8/10 — Calculation validation, the NaN input issue, and sourced pricing were addressed.
- Product thinking: 7/10 — Research hypotheses and limitations are documented; billing integration and measured model-quality comparisons aren’t implemented.
