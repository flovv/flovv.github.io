---
title: 'Can LLMs and Digital Twins Replace Market Research? Evidence from the B4P Bench'
description: Testing a frontier LLM on 60 German best4planning (B4P) tasks—why longer thinking and web search drop accuracy, and how it matches 2026 digital-twin studies.
author: "flovv"
layout: post
published: true
status: publish
tags: [market-research, digital-twins, llm, evals, media-planning, advertising]
draft: no
---

Synthetic respondents and "digital twins" are currently one of the loudest promises in market research: skip recruitment, skip fieldwork, and ask an LLM-backed audience panel instead. The pitch sounds plausible until you test it against a real, weighted single-source survey.

At Havas, I recently ran a structured benchmark—the **B4P Bench**—testing a frontier LLM (`gpt-5.6-luna`) on 60 audience and market tasks drawn from Germany's **best for planning (B4P)** study across three setups: direct prompting, extended reasoning (High Thinking), and live web search. The results line up closely with the latest 2025–2026 academic and industry studies on digital twins: LLMs are useful for fast hypotheses and rough structure, but neither longer thinking, live web search, nor persona-prompted "twins" replace consistent empirical measurement.

## Short practical advice on LLMs and digital twins in market research:

1. **Do not confuse fluency with measurement** — A plain LLM gets 65% of German B4P audience tasks right, but only 45% of concrete percentage estimates (within ±5 percentage points) and 20% of category/brand questions. That is fine for brainstorming, not for media budgets.

2. **Do not assume "more reasoning" or web search fixes missing data** — Turning on High Thinking lowered overall accuracy on B4P Bench from 65.0% to 61.7%. Adding live web search dropped it further to 56.7% while increasing cost 28x.

3. **Watch out for the "Study-Mix Trap"** — Open web search helps on public market facts (+20 pp in retail/loyalty and category/brands), but wrecks consistent survey scales: psychographics fell by 36 percentage points and media usage by 19 percentage points as the model stitched together incompatible studies.

4. **Be skeptical of static headline accuracy claims from digital-twin vendors** — Recent 2026 validations (Pew Research, *Nature Human Behaviour*, Strat7, Twin-2K-500) show that synthetic panels can look close on familiar population averages while missing individual variation, neutral subgroups, pricing logic, and change over time.

5. **Use a clear architecture: LLM for reasoning, deterministic data for facts** — Use plain LLMs for hypothesis generation and questionnaire design, live search strictly for public market figures, and direct deterministic access to single-source studies (like B4P) for target sizing, affinity indices, and category penetration.

## Long Version

### 1. The B4P Bench: Testing an LLM against German single-source data

To move past anecdotal demos, I built the B4P Bench from weighted German **best for planning (B4P)** cross-tabs (`X_PGEW100`, representing 70.6 million German-speaking residents aged 14+ and 40.9 million household decision-makers). Every task was asked "blind"—without mentioning B4P—so the model had to rely on its internal knowledge or live search rather than pattern-matching a study name.

The benchmark contains 60 atomic questions with simple binary grading (1 = correct, 0 = incorrect) and zero abstentions across all 180 runs:

| Question type (20 each) | Task for the model | Correct (1) criterion |
|---|---|---|
| Type A: Numeric accuracy | Estimate one concrete percentage (0–100%) for a German target group. | Within ±5.0 percentage points of B4P. |
| Type B: Audience intuition | Classify affinity index as `over` (>115), `neutral` (85–115), or `under` (<85). | Exact class match (chance: 33%; no borderline cases). |
| Type C: Market rankings | Sort 3 shuffled groups, channels, or brands from #1 to #3. | Exact 3-item order matches B4P (chance: 17%). |

We ran `gpt-5.6-luna` on all 60 tasks in three configurations: directly without extended reasoning, with High Thinking enabled, and without extended reasoning but with mandatory live web search (60 real searches).

| Metric (`gpt-5.6-luna`) | No Thinking | High Thinking | No Thinking + Web Search |
|---|---:|---:|---:|
| **Overall score (% correct)** | **65.0% (39/60)** | **61.7% (37/60)** | **56.7% (34/60)** |
| Type A: Numeric accuracy (±5 pp) | 45.0% (9/20) | 45.0% (9/20) | 40.0% (8/20) |
| ↳ Median absolute error (Type A) | 7.8 pp | 9.5 pp | 8.1 pp |
| Type B: Audience intuition (3 classes) | 85.0% (17/20) | 75.0% (15/20) | 65.0% (13/20) |
| ↳ Neutral targets (Index 95–100) | 66.7% (4/6) | 33.3% (2/6) | 16.7% (1/6) |
| Type C: Market rankings (3-item order) | 65.0% (13/20) | 65.0% (13/20) | 65.0% (13/20) |
| Avg. latency / total cost (60 tasks) | 1.83 s / $0.05 | 3.32 s / $0.12 | 4.26 s / $1.33 |

The headline is counterintuitive: the simplest, cheapest setup won.

Extended reasoning did not help—median error on numeric questions actually drifted from 7.8 pp to 9.5 pp, and accuracy on neutral targets was cut in half (66.7% to 33.3%). Turning on live web search dropped the overall score to 56.7% while multiplying cost by 28x ($1.33 vs. $0.05 for 60 questions).

### 2. Why web search hurts: The "Study-Mix Trap"

Breaking the 60 tasks down by topic explains the paradox immediately. Live web search triggers two opposite effects depending on what kind of fact is being asked:

| Topic area (n) | No Thinking | High Thinking | No Thinking + Web | Net web-search effect |
|---|---:|---:|---:|---|
| Retail & Loyalty (10) | 50.0% | 60.0% | 70.0% | +20 pp (public market facts) |
| Category & Brands (10) | 20.0% | 10.0% | 40.0% | +20 pp (still weak overall) |
| Demographics (13) | 92.3% | 84.6% | 76.9% | -15 pp (different base definitions) |
| Media usage (16) | 81.2% | 87.5% | 62.5% | -19 pp (ARD/ZDF vs. B4P scale) |
| Psychographics (11) | 63.6% | 45.5% | 27.3% | -36 pp (severe Study-Mix Trap) |

When a question has a publicly reported market number behind it, web search works well:

- **Payback & BahnCard:** Press-release user figures cut the error on Payback from 15.3 pp down to 3.1 pp, and on BahnCard from 8.3 pp down to 0.9 pp.
- **Miles & More & travel portals:** Miles & More landed inside the ±5 pp corridor for the first time, and the Booking.com > Airbnb > HolidayCheck ranking was solved exactly.

Everywhere else—anything relying on consistent survey scales, uniform base populations, or cross-tabulated affinities—web search falls into what I call the **Study-Mix Trap**:

1. **Methodological patchwork:** Open web search pulls isolated numbers from Statista, Bitkom, YouGov, or ARD/ZDF studies that use different universes, age cuts, and question wordings. On social media usage among German 50+ "Best Agers," the model without search was 7.3 pp away from the B4P figure (72.3%); with web search, an external study pulled the estimate 24.3 pp off target.
2. **Confirmation bias on neutral segments:** On the open web, you can find an article claiming almost any group is "heavily engaged" with almost anything. In B4P, brand-loyal shoppers on special offers (Index 95), executives as bargain hunters (Index 99), and console gamers driving cars (Index 99) are strictly neutral. Without search, the model got 4 of 6 neutral targets right (66.7%). With web search, it classified almost all of them as "above average," collapsing accuracy to 16.7% (1/6).
3. **Persistent category blind spots:** On ROPO behavior for household cleaners, the real online share in B4P is 1.3%. Without search, the LLM guessed 28%. Even with live web search, it still overestimated it at 10%.

### 3. How this aligns with 2025–2026 research on digital twins

If a plain LLM struggles on real audience cross-tabs, the natural next question is: *what if we wrap the LLM in "digital twins" or synthetic panels grounded in real respondent profiles?*

Over the last 18 months, serious independent evaluations of digital twins and synthetic respondents have finally caught up with vendor demos. The findings are remarkably consistent with what we just saw in the B4P Bench:

- **Rich personas add less than expected (Twin-2K-500):** Toubia et al. (2025, *Marketing Science*) built digital twins of over 2,000 people from more than 500 survey answers per person. Across 19 pre-registered studies evaluating this dataset (Peng et al., 2025), twins built from 500 answers per person were only modestly more accurate than a base language model with no persona at all—and twins built from 14 basic demographic variables matched the full 500-question twins on individual answers.
- **Similar error magnitudes on real panels:** In 2026, Pew Research Center tested AI twins of its own panelists and found they missed real human survey results by **12 percentage points on average**—very close to the 7.8–9.5 pp median error we observed on B4P numeric estimates.
- **Collapsed individual variance:** A 74-country study in *Nature Human Behaviour* found that synthetic respondents explained roughly **1% of the variation between individuals**. Models tend to regress toward stereotypical group averages and socially desirable answers (a pattern also highlighted in the 2026 NIM Marketing Intelligence Review).
- **Static averages hide dynamic failure:** In a 2025–2026 longitudinal comparison with 3,000 nationally representative respondents, Strat7 found that synthetic providers looked reassuringly close on static headline averages (within 2–3 points on familiar questions—the exact metric vendors cite in pitch decks). Yet when asked to track the **direction of change** from 2025 to 2026, synthetic panels got the direction right only **47% of the time** (a coin toss), and in a pricing exercise they broke logical price order **68% of the time**.
- **Where LLMs do show promise:** Brand, Israeli, and Ngwe (2023–2026) deliver a balanced verdict: out-of-the-box LLMs can approximate willingness-to-pay *rankings* in familiar categories and help screen early-stage concepts quickly before committing fieldwork budget. Fine-tuning on domain-specific human survey data improves alignment, though it still does not eliminate variance compression or local-market blind spots.

### 4. Why B4P Bench and digital twins fail for the same reason

Looking at our B4P Bench alongside the Twin-2K-500, Pew, and Strat7 studies, the underlying failure mode is identical.

Whether you query a frontier model directly or prompt 1,000 "digital twins," you are still sampling from a model's prior over web text—not from a consistent single-source probability sample. That prior is reasonably good at broad demographic structure (92.3% on B4P demographics) and rough ordinal rankings (65.0% on B4P 3-item rankings).

It breaks down whenever the decision depends on:

- **Subtle non-effects:** Recognizing that a subgroup is *neutral* (Index 95–100) rather than exaggerating a plausible-sounding stereotype.
- **Scale consistency:** Keeping base populations, question wordings, and time frames comparable across psychographics, media usage, and brand penetration.
- **Low-penetration or local realities:** Knowing that German household-cleaner e-commerce share is 1.3%, not 10% or 28%, or capturing real year-over-year shifts in a brand tracker.

Thinking longer does not invent empirical survey data that the model does not have. In fact, on B4P Bench, longer reasoning gave the model more room to rationalize plausible stereotypes—turning neutral segments into false positives.

### 5. A practical architecture for media planning and market research

None of this means LLMs have no place in market research or media planning. It means we should stop using them as a substitute for measurement and put them where they actually work:

1. **Plain LLM (no tools):** Fast and cheap ($0.05 per 60 tasks) for structuring briefs, generating hypotheses, brainstorming attributes, and stress-testing survey wording.
2. **Synthetic respondents / digital twins:** Useful strictly for *early-stage* screening—piloting questionnaires, narrowing 20 rough ad concepts down to 5 before fieldwork, or exploring qualitative hypotheses. Do not use them for brand tracking, pricing elasticity, subgroup affinities, or market-mix inputs.
3. **Live web search:** Useful selectively for current, publicly reported market facts (e.g., Payback or BahnCard membership counts, public platform reach announcements)—not for cross-tabulated psychographics or media scales.
4. **Direct deterministic access to single-source data:** Non-negotiable for target group sizing, affinity indices, ROPO splits, and category penetration in pitches and media plans. Give the LLM a tool or MCP interface that queries B4P deterministically rather than asking it to guess or stitch numbers together from the web.

## Bottom line

Neither longer reasoning (61.7%) nor live web search (56.7% at 28x the cost) turns a language model into a single-source market research study. The 2026 evidence on digital twins points to the exact same boundary: synthetic audiences can mimic familiar averages, but they miss individual variance, neutral segments, and real-world change.

For me, the practical conclusion is simple: use LLMs to accelerate research workflows and connect them directly to deterministic survey data—do not ask them to hallucinate the respondents.

### References & Resources

- Havas Media (2026). *B4P Bench v3: Ohne Denken vs. High Thinking vs. Live-Websuche* (60 atomic tasks on weighted German best for planning data, `X_PGEW100`).
- Toubia, O., Gui, G. Z., Peng, T., Merlau, D. J., Li, A., & Chen, H. (2025). *Database Report: Twin-2K-500: A Data Set for Building Digital Twins of Over 2,000 People Based on Their Answers to Over 500 Questions*. Marketing Science. [DOI](https://pubsonline.informs.org/doi/10.1287/mksc.2025.0262)
- Brand, J., Israeli, A., & Ngwe, D. (2023–2026). *Using LLMs for Market Research*. Harvard Business School Working Paper. [PDF](https://www.hbs.edu/ris/Publication%20Files/23-062_1f58623a-ee21-44b9-a262-276047bc5543.pdf)
- NIM Marketing Intelligence Review (2026). *Leaving Insight to Digital Twins? Promise, Progress and Limits of Synthetic Respondents*, Vol. 18, No. 1. [NIM](https://www.nim.org/en/publications/detail/leaving-insight-to-digital-twins)
- Skimle (2026). *Do synthetic respondents work? What the 2026 research shows* (summarizing 2026 Pew Research Center, *Nature Human Behaviour*, and Strat7 longitudinal validations). [Article](https://skimle.com/blog/synthetic-respondents-in-research-promise-pitfalls-and-when-to-use-in-2026)
