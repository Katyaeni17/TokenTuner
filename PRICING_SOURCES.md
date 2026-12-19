# Pricing Sources

All rates below are USD per 1 million input/output tokens. The Matchmaker preset data is implemented in `src/lib/provider-pricing.ts`; each preset links to the official provider source and records the date checked. These are standard list-rate snapshots checked **2026-12-19**, not a live feed. Verify the source before relying on an estimate.

| Provider | Model | Input | Output | Tier label | Official source | Checked |
| --- | --- | ---: | ---: | --- | --- | --- |
| OpenAI | GPT-6.3 Astra | $8.00 | $40.00 | Flagship | [OpenAI API pricing](https://platform.openai.com/pricing/) | 2026-12-19 |
| OpenAI | GPT-6.2 Sol | $2.00 | $10.00 | Mid-tier | [OpenAI API pricing](https://platform.openai.com/pricing/) | 2026-12-19 |
| OpenAI | GPT-6 Luna | $0.10 | $0.50 | Smallest | [OpenAI API pricing](https://platform.openai.com/pricing/) | 2026-12-19 |
| Anthropic | Claude Opus 5.5 | $4.00 | $20.00 | Flagship | [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing) | 2026-12-19 |
| Anthropic | Claude Sonnet 5.5 | $2.00 | $10.00 | Mid-tier | [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing) | 2026-12-19 |
| Anthropic | Claude Haiku 5.5 | $0.10 | $0.50 | Smallest | [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing) | 2026-12-19 |
| Google Gemini API | Gemini 4 Carbon | $4.00 | $20.00 | Flagship | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) | 2026-12-19 |
| Google Gemini API | Gemini 4 Neon | $3.00 | $15.00 | Mid-tier | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) | 2026-12-19 |
| Google Gemini API | Gemini 3.5 Flash-Lite | $0.30 | $2.50 | Smallest | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) | 2026-12-19 |
| Mistral | Mistral Large 4 | $0.70 | $2.10 | Flagship | [Mistral API pricing](https://docs.mistral.ai/inference/pricing) | 2026-12-19 |
| Mistral | Mistral Small 4 | $0.15 | $0.60 | Mid-tier | [Mistral API pricing](https://docs.mistral.ai/inference/pricing) | 2026-12-19 |
| Mistral | Ministral 3 3B | $0.10 | $0.10 | Smallest | [Mistral API pricing](https://docs.mistral.ai/inference/pricing) | 2026-12-19 |
| DeepSeek | DeepSeek V4 Pro (peak rate) | $1.32 | $3.96 | Flagship | [DeepSeek API pricing](https://api-docs.deepseek.com/quick_start/pricing/) | 2026-12-19 |
| DeepSeek | DeepSeek V4.1 Flash (peak rate) | $0.30 | $1.20 | Smallest | [DeepSeek API pricing](https://api-docs.deepseek.com/quick_start/pricing/) | 2026-12-19 |
| Groq-hosted open weights | OpenAI GPT-OSS 120B | $0.33 | $0.71 | Flagship | [Groq supported models and pricing](https://console.groq.com/docs/models) | 2026-12-19 |
| Groq-hosted open weights | Qwen 3.8 27B | $0.80 | $4.00 | Preview | [Groq supported models and pricing](https://console.groq.com/docs/models) | 2026-12-19 |
| Groq-hosted open weights | OpenAI GPT-OSS 20B | $0.17 | $0.36 | Smallest | [Groq supported models and pricing](https://console.groq.com/docs/models) | 2026-12-19 |

## Scope and caveats

- The catalog contains 17 presets across the six provider families requested. It is not an exhaustive provider catalog. DeepSeek's current official API pricing page lists only two priced model families, so no third DeepSeek model has been invented.
- DeepSeek publishes time-dependent peak/off-peak prices. The catalog uses the peak per-token rate as the conservative estimate; the actual bill can be lower off-peak. It uses the uncached peak input rate and does not estimate cache-hit savings.
- Claude Haiku 5.5's listed $0.10/$0.50 rates apply to prompts up to 100,000 tokens; the provider lists higher rates above that length. Users with longer prompts must check the source and enter the applicable rate manually.
- Groq identifies Qwen 3.8 27B as a preview model and warns preview models can be discontinued. The preset is explicitly marked Preview.
- Presets use standard listed rates. They do not include batch, cache-write/cache-read, long-context tiers, priority/fast tiers, regional uplifts, free-tier eligibility, volume contracts, taxes, or negotiated discounts. The current shared engine accepts one input and one output price per model, so use custom rates when a provider's pricing conditions differ.
- Catalog tier labels are selection aids based on provider model families/pricing and do not claim quality parity. Task-specific quality tiers and benchmark-backed recommendation evidence are not implemented; see `MODEL_TIERS.md`.
