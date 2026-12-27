---
layout: page
title: LLM for Media
permalink: /llm-for-media/
description: Empirical benchmarks evaluating LLMs and AI agents on German media planning and single-source market research (HAI-Q and B4P Bench).
---

An ongoing evaluation project testing whether general-purpose LLMs and AI agents can handle real media-planning calculations and single-source market research in Germany—not just fluent strategy prose.

## Benchmark Overview

| Benchmark | Domain & Ground Truth | Tasks | Top General-LLM Result | Write-up |
|---|---|---:|---|---|
| **HAI-Q** | German media planning (strategy, allocation, reach/GRP, metrics) | 35 | 45.7% (GPT-5) | [R `vitals` post]({{ site.baseurl }}/llm-media-evals-in-r/) |
| **B4P Bench (v3)** | Weighted German *best for planning* (`X_PGEW100`) cross-tabs | 60 | 65.0% (No Thinking, $0.05) | [B4P & Digital Twins post]({{ site.baseurl }}/digital-twins-and-b4p-bench/) |

---

## 1. HAI-Q — Havas AI Media Quality Index

Built at Havas Media to test LLMs on 35 practical tasks in the German market across five areas: media strategy, channel and budget allocation, target-group evaluation, reach and GRP calculations, and media effectiveness metrics.

| Model | Correct answers | Share correct |
|---|---:|---:|
| **GPT-5** | 16 / 35 | 45.7% |
| Claude Sonnet 4.5 | 6 / 35 | 17.1% |
| GPT-4o | 4 / 35 | 11.4% |

**Main finding:** Even the strongest general-purpose model in this test answers fewer than half of practical German media-planning questions correctly. Errors cluster heavily in numerical reasoning around reach figures, denominators, and audience sizes—failures that are easy to miss when answers sound fluent.

- [Live HAI-Q Benchmark (havasmedia.de)](https://havasmedia.de/hqai/#benchmark)
- [Evaluating LLMs/AI for Media Planning in R (`vitals`)]({{ site.baseurl }}/llm-media-evals-in-r/)

---

## 2. B4P Bench (v3) — best for planning Benchmark

Tests whether extended reasoning or live web search allows a frontier LLM (`gpt-5.6-luna`) to substitute for licensed single-source German market research. All 60 tasks were asked blind (without mentioning B4P) against weighted B4P data (`X_PGEW100`; base: 70.6M German-speaking residents 14+ / 40.9M household decision-makers): 20 numeric percentage estimates (±5 pp tolerance), 20 affinity classifications (`over` >115, `neutral` 85–115, `under` <85), and 20 three-item market rankings.

### Three-way configuration comparison

| Metric (`gpt-5.6-luna`) | No Thinking | High Thinking | No Thinking + Web Search |
|---|---:|---:|---:|
| **Overall score (% correct)** | **65.0% (39/60)** | **61.7% (37/60)** | **56.7% (34/60)** |
| Type A: Numeric accuracy (±5 pp) | 45.0% (9/20) | 45.0% (9/20) | 40.0% (8/20) |
| ↳ Median absolute error | 7.8 pp | 9.5 pp | 8.1 pp |
| Type B: Audience intuition (3 classes) | 85.0% (17/20) | 75.0% (15/20) | 65.0% (13/20) |
| ↳ Neutral targets (Index 95–100) | 66.7% (4/6) | 33.3% (2/6) | 16.7% (1/6) |
| Type C: Market rankings (3-item order) | 65.0% (13/20) | 65.0% (13/20) | 65.0% (13/20) |
| Avg. latency / total cost (60 tasks) | 1.83 s / $0.05 | 3.32 s / $0.12 | 4.26 s / $1.33 |

### The "Study-Mix Trap" by topic

| Topic area (n) | No Thinking | High Thinking | No Thinking + Web | Net web-search effect |
|---|---:|---:|---:|---|
| Retail & Loyalty (10) | 50.0% | 60.0% | 70.0% | +20 pp (public market facts) |
| Category & Brands (10) | 20.0% | 10.0% | 40.0% | +20 pp (still weak overall) |
| Demographics (13) | 92.3% | 84.6% | 76.9% | -15 pp (different base definitions) |
| Media usage (16) | 81.2% | 87.5% | 62.5% | -19 pp (ARD/ZDF vs. B4P scale) |
| Psychographics (11) | 63.6% | 45.5% | 27.3% | -36 pp (severe Study-Mix Trap) |

**Main finding:** Neither longer thinking (61.7%) nor live web search (56.7% at 28x cost) replaces a consistent single-source study. Web search improves publicly reported market facts (Payback, BahnCard, Miles & More), but degrades cross-tabulated psychographics, media scales, and neutral target groups by mixing incompatible external surveys.

- [Full write-up: Can LLMs and Digital Twins Replace Market Research? Evidence from the B4P Bench]({{ site.baseurl }}/digital-twins-and-b4p-bench/)

---

## 3. Architecture Takeaway & What’s Next

Across both benchmarks, the practical division of labor is clear:

1. **Plain LLM (no tools):** Fast and inexpensive for hypotheses, brief structuring, and questionnaire stress-testing.
2. **Live web search:** Useful selectively for current, publicly reported market facts—not for consistent survey scales or audience affinities.
3. **Deterministic data access:** Non-negotiable for target-group sizing, affinity indices, reach/GRP math, and category penetration.

Next iterations will expand this hub with new model generations and end-to-end **agent trajectory evals** testing tool selection, intermediate calculations, and uncertainty communication.
