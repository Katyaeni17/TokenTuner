# Landing Page Copy (Draft)

This copy is a proposal for the current estimator demo. The Matchmaker includes a limited, dated set of source-linked provider list-price snapshots; this does not imply exhaustive pricing, actual savings, or model quality.

## Hero

**Headline (6 words):** Understand Your LLM Costs

**Subheadline (20 words):** Estimate token spend from your workload and prices, then explore transparent what-if scenarios before changing your production stack.

**Primary CTA:** Estimate my workload

## Social proof

> **Mocked example — not a customer testimonial:** “I can see how input and output token assumptions change the estimate.”

Do not publish this as a real quote. Replace it only with an approved, attributable real quote.

## FAQ

### Is my data stored?

No. The current app keeps form values in page state while you use it. It has no account, backend, or persistent report history. Dashboard and report examples are illustrative.

### How accurate is this?

The cost arithmetic is deterministic for the numbers entered. Token volumes, prices, and the 30-day month/365-day year are user assumptions; the app does not validate them against a provider bill. The token estimator and workload parser are local heuristics.

### Does TokenTuner connect to my provider account?

No. There is no billing integration or live usage import. Select a dated price preset or enter your own workload and prices, then verify applicable rates with the linked provider source.

### Does the Matchmaker know which model is best?

No. It ranks user-entered prices and user-entered suitability scores. It does not call models, test output quality, or apply sourced task-specific quality tiers.

### Are savings guaranteed?

No. Simulator savings are hypothetical sequential percentage assumptions. They are not measured savings, provider discounts, or a guarantee that real optimization levers are independent.
