# Automated Tests

Run the current suite with `npm test`. The only automated test file is `src/lib/cost-engine.test.ts`; it currently contains 32 Vitest cases. The cases cover:

- Normal monthly calculation and input/output cost breakdown.
- Daily, fixed 30-day monthly, and fixed 365-day annual estimates.
- Three request-volume values and matching monthly request totals.
- Zero input tokens, zero output tokens, zero input price, zero output price, and both token counts zero.
- Five negative-value variants (requests, input tokens, output tokens, input price, and output price).
- Zero requests/day and fractional requests/day rejection.
- Unsafe monthly token totals and unsafe dollar totals.
- Annualizing a monthly amount with the shared 365/30 convention.
- Sequential percentage reductions and annualized savings arithmetic.
- Zero-cost scenarios and invalid savings assumptions.
- Six NaN/Infinity input variants.
- Monthly usage totals and unsafe usage rejection.

## Assignment coverage gaps

The current suite tests the arithmetic of sequential percentage reductions, but it does not prove that real model downgrade, caching, batch, routing, and committed-capacity levers avoid double-counting; those detailed levers are not implemented. There are no LLM-output validation tests because the application has no LLM call or structured-output schema. There are no component, form, route, lead-capture, persistence, email, or share-URL tests. Add those tests alongside the corresponding real features before claiming assignment coverage.
