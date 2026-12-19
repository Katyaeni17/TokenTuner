# Customer Conversations — Three Interviews Documented

The assignment requires notes from three real 10–15 minute conversations with people who pay for LLM APIs. The three anonymous participant entries below have supplied answers, roles, dates, and durations. **Do not submit invented or reconstructed quotes as real.**

## Conversation 1 — Anonymous respondent

- Name or initials: Anonymous, at respondent's request
- Role and company stage: Software Developer building a web application that generates content and summarizes documents; company details not supplied
- Approximate monthly LLM spend (with permission): Usually $30–$50; can rise with usage
- Date and duration: 17 December 2026, 10:00–10:12 AM IST (12 minutes)
- Format: Interview; notes supplied by the project owner
- Direct quote 1: “We don't have a dedicated cost-monitoring tool.”
- Direct quote 2: “The biggest difficulty is understanding how input and output tokens affect the final bill.”
- Direct quote 3: “comparing different models takes additional effort.”
- Most surprising thing they said: Testing calls were repeated without sufficient controls, and longer prompts contributed to higher-than-expected usage.
- What it changed in the product: Supports prioritizing separate input/output breakdowns, daily/monthly estimates, clear formulas, official price links, and transparent multi-model comparison. This is one respondent's feedback, not validation of accuracy or broad demand.
- Consent: Respondent permitted using the feedback in project documentation and requested anonymity. No company or personal name included.

## Conversation 2 — Anonymous respondent

- Name or initials: Anonymous, at respondent's request
- Role and company stage: Backend Developer working on an application that processes queries, extracts document information, and generates automated responses; company details not supplied
- Approximate monthly LLM spend (with permission): Not provided
- Date and duration: 18 December 2026, 6:30–6:42 PM IST (12 minutes)
- Format: Interview; notes supplied by the project owner
- Direct quote 1: “We check the API provider's dashboard to monitor token consumption. We also maintain a spreadsheet to estimate monthly spending.”
- Direct quote 2: “It is difficult to estimate costs when the number of requests changes every day.”
- Direct quote 3: “some backend operations triggered repeated API calls. We also noticed that sending unnecessary context increased token consumption.”
- Most surprising thing they said: Repeated backend calls and unnecessary context both contributed to higher-than-expected usage during development.
- What it changed in the product: Reinforces the value of transparent input/output pricing, variable-volume estimates, and showing the calculation. Their interest in budget alerts is a future need; TokenTuner does not currently provide alerts or live cost tracking.
- Consent: Respondent permitted using the feedback in project documentation and requested anonymity. No company or personal name included.

## Conversation 3 — Anonymous respondent

- Name or initials: Anonymous, at respondent's request
- Role and company stage: Full-Stack Developer building a full-stack application with chatbot, content-generation, and question-answering features; company details not supplied
- Approximate monthly LLM spend (with permission): Not provided
- Date and duration: 19 December 2026, 11:00–11:12 AM IST (12 minutes)
- Format: Interview; notes supplied by the project owner
- Direct quote 1: “The main difficulty is predicting costs before deploying a feature.”
- Direct quote 2: “Repeated testing and sending unnecessary context increased our token usage.”
- Direct quote 3: “I would switch to a platform that provides accurate estimates, compares multiple models, and suggests ways to reduce costs without affecting the quality of the application.”
- Most surprising thing they said: Their estimates are sensitive to prompt length, user activity, and model choice, while current tracking relies on provider dashboards and manual spreadsheets.
- What it changed in the product: Reinforces the need to expose workload assumptions, separate token prices, monthly estimates, and linked pricing sources. The respondent also wants performance and optimization evidence; TokenTuner does not measure model performance or guarantee quality-preserving savings.
- Consent: Respondent permitted using the feedback in project documentation and requested anonymity. No company or personal name included.
