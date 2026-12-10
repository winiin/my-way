# MY WAY — Startup / Innovation Competition Roadmap

**Product positioning:** MY WAY — Financial Decision Intelligence  
**Format:** Individual project  
**Target window:** December 2026 – February 2027  
**Priorities:** technology, research, and social impact are equally important.

## 1. Competition thesis

MY WAY helps young people understand their financial patterns and explore the consequences of saving decisions. The product combines explainable, deterministic financial analytics, what-if scenario calculations, and practical financial-literacy learning.

Do not position the product as an autonomous financial adviser, a credit-scoring system, or a system that predicts a person's future. It analyzes user-entered data and calculates scenarios under explicit assumptions.

## 2. Existing product baseline

The repository already includes transaction tracking, cards, deposits, goals, statistics, gamification, learning-oriented tabs, PDF import, multilingual UI, a browser-local data path, and an optional Express/SQLite backend. The current application is still largely a monolithic browser script. The local browser mode does not provide reliable cross-device synchronization.

## 3. Product roadmap

### P0 — Competition-ready core
- Financial DNA: 90-day transaction analysis, category breakdown, savings share only when income exists, sample-quality labels, and transparent limitations.
- Future Simulator: three savings scenarios (75%, 100%, 125% of a user-entered monthly contribution), with explicit assumptions and no implied guarantee.
- Preserve existing finance and learning features.
- Add deterministic tests for all core calculations.

### P1 — Research evidence
- Research question: does using MY WAY improve young users' financial-literacy scores and the quality of decisions in practical scenarios?
- Use a pre/post design with equivalent assessments.
- If feasible, include a comparison group and report sample size, attrition, limitations, and anonymized aggregate results.
- Obtain appropriate permission and consent before collecting data from minors. Avoid collecting bank credentials or real bank statements for the pilot.

### P2 — Product quality and trust
- Improve transaction validation and PDF-import coverage.
- Document data storage, export, deletion, backup, and synchronization behavior.
- Review authentication, password reset, API secrets, and production configuration before public deployment.
- Modularize the legacy app incrementally rather than rewriting it under deadline pressure.

### P3 — Competition presentation
- 3–5 minute demo: enter sample transactions → review Financial DNA → set a goal → compare Future Simulator scenarios.
- 8–12 slides: problem, evidence, solution, innovation, architecture, demo, research results, impact, scalability, roadmap.
- Show measured outcomes, not invented impact claims.

## 4. Milestones

| Window | Deliverable | Acceptance evidence |
|---|---|---|
| Dec 10–20 | Core analytics and scenario engines | Unit tests, documented assumptions |
| Dec 21–31 | Simulator UX and data-quality improvements | Manual browser test checklist |
| Jan 1–15 | Decision Lab and learning flow | Working end-to-end demo |
| Jan 16–25 | Pilot study | Pre/post data and participant feedback |
| Jan 26–Feb 5 | Reliability and privacy review | Bug log, data-handling notes |
| Feb 6–15 | Competition package | Deck, demo recording, research report |
| Feb 16–28 | Final rehearsal and submission | Tested build and verified rules/deadline |

Adjust these dates to the actual competition's application deadline and rules.

## 5. Success measures

Track:
- completion rate of the main user journey;
- calculation correctness from unit tests and hand-checked examples;
- financial-literacy pre/post score difference;
- decision-task accuracy;
- usability feedback and return usage;
- PDF import success rate across supported statement formats.

Do not claim statistical significance unless the study design and sample size justify it. Report negative or inconclusive findings honestly.

## 6. Risks and non-goals

- No unsupported claims that the product improves financial outcomes.
- No guarantee of reaching a savings goal.
- No external AI dependency for core calculations.
- No unnecessary blockchain, speculative ML, or feature expansion for presentation value.
- No collection of minors' sensitive financial data without appropriate safeguards and consent.
- No full rewrite of the legacy app before the competition.

## 7. Definition of done

The competition build is ready when the core journey works on desktop and mobile, the analytics and scenario calculations pass tests, the limitations are visible to users, the research report is based on actual collected data, and the demo can be completed reliably in under five minutes.
