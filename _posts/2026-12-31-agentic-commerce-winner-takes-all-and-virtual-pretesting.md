---
title: 'Agentic Commerce: Narrower Choice Distributions, Higher Complexity, and Virtual Pre-Testing'
description: Why AI shopping agents favor verifiable specs over share of mind, create winner-takes-all niches, and how to pre-test products with egeo.
image: /figures/agentic-commerce/llm-choice-distribution.png
author: "flovv"
layout: post
published: true
status: publish
tags: [agentic-commerce, geo, marketing-science, ecommerce, python]
draft: no
---

![Human vs. LLM choice distribution when asked to pick a number from 1 to 10](/figures/agentic-commerce/llm-choice-distribution.png)

Shopping is starting to shift from humans browsing product grids to AI agents—such as Meta's Muse, ChatGPT Shopping, and Amazon Rufus—researching, comparing, and buying on a consumer's behalf. Once an agent makes the shortlist, the rules of brand visibility change in ways that look very different from traditional search or TV-driven share of mind.

## Short practical advice on agentic commerce:

1. **Small brands punch above their share of mind.** LLMs evaluate a smaller brand's specifications side by side with incumbents inside the same context window—without rewarding past TV spend.
2. **Expect sharper winner-takes-all outcomes inside specific niches.** Human choice is noisy and spread across many brands. LLM choice concentrates tightly on the modal best-fit option, so a small factual edge translates into a disproportionate share of recommendations.
3. **Design and document for higher decision complexity.** Humans hit cognitive overload after three or four attributes. Agents easily cross-check ten constraints at once—which rewards specialized product variants, structured specs, and explicit exclusions ("Not suitable for...").
4. **Pre-test product specs and copy virtually before you ship.** Because agentic recommendations are less forgiving than human browsing, guessing is expensive. Tools like [egeo](https://github.com/flovv/egeo) let you simulate multi-LLM re-ranking across buyer personas before you rewrite a catalog or place a factory order.

## Open-source tool:

If you want to test these mechanics on your own product data, I built **[egeo](https://github.com/flovv/egeo)** (MIT, Python CLI + MCP server) to simulate multi-LLM re-ranking, pre-test product spec variants across personas, and audit copy for hallucinations.

---

## Long Version

Most conversations about "AI in e-commerce" still sound like SEO with a new acronym. When you look at how conversational shopping agents (Meta's Muse, ChatGPT Shopping, Amazon Rufus, Perplexity, Gemini) actually rank and select products, the underlying market mechanics look quite different from human search.

In my [previous post on the B4P Bench and digital twins](https://flovv.github.io/digital-twins-and-b4p-bench/), I argued that collapsed variance is a major reason LLMs fail as synthetic replacements for human survey panels. In agentic commerce, that exact same property flips from a bug into a market mechanic: the LLM is no longer pretending to be the buyer; it **is** the buyer.

In marketing science, we are used to markets governed by mental availability and Double Jeopardy: big brands win disproportionately because humans rely on memory, habit, and shelf salience. Shopping agents break at least three of those assumptions.

### 1. Small brands punch above their share of mind

Most generative shopping systems operate in two stages:

1. **Gate 1 (Retrieval):** A search index or feed pulls a small candidate set (typically ~10 products) from the catalog.
2. **Gate 2 (Re-Ranking):** An LLM reads those ~10 product descriptions together with the user's request and decides which 1 to 3 items to recommend.

In human markets, a challenger brand with 2% market share and low Google Trends volume rarely gets evaluated on equal footing against a category leader. In Gate 2 of a RAG shopping system, however, all 10 retrieved candidates sit inside the same context window. Past awareness budgets do not sit in that prompt; verifiable product attributes do.

Empirical work from MIT and Columbia (*E-GEO*, Bagga et al., NeurIPS 2026) tested 13,746 multi-sentence shopping requests against 10 Amazon listings each across five major models. One result stood out to me: **rewriting product descriptions into emotional "storytelling" copy dropped products by an average of 4.03 places out of 10.** Lifestyle adjectives diluted the concrete facts the re-ranker needed to verify buyer constraints.

The practical implication is simple: a small brand with clear, structured specs and honest trade-offs can systematically outrank a household name whose product page was written by a brand agency for human emotion.

### 2. Collapsed decision distributions: directional winner-takes-all

Look at the chart at the top of this post ("Pick a number from 1 to 10").

When you ask humans to pick a number from 1 to 10, the distribution is noisy. Seven is the mode, but plenty of people pick 3, 5, 6, or 8. Real consumer markets behave the same way. Even when Product A is objectively slightly better than Product B, human purchase share is smoothed out by habit, inattention, packaging, and idiosyncratic preference.

When you ask an LLM the same question, the distribution collapses into a razor-sharp spike.

In discrete-choice terms, you can think of this as a standard multinomial logit (softmax) choice model over 10 retrieved products, `P(i) = exp(β · u_i) / Σ exp(β · u_j)`, where `β` captures decision sharpness (inverse choice noise). Starting from an equal baseline where all 10 products sit at 10.0% selection share, look at what happens when one challenger gains a modest utility edge `Δu` over the other 9 candidates:

| Challenger spec edge (Δu) | High-noise human choice (β = 1) | Careful human comparison (β = 3) | Low-variance LLM agent (β = 8) |
| :--- | ---: | ---: | ---: |
| **Baseline (Δu = 0.0)** | 10.0% | 10.0% | 10.0% |
| **Small edge (Δu = +0.2)** | 11.9% | 16.8% | 35.5% |
| **Modest edge (Δu = +0.3)** | 13.0% | 21.5% | 55.1% |
| **Clear edge (Δu = +0.5)** | 15.5% | 33.2% | 85.8% |

That single shift in `β` creates **directional winner-takes-all dynamics**:

| Dimension | Human Shoppers | LLM Shopping Agents |
| :--- | :--- | :--- |
| **Choice variance** | High (habit, salience, satisficing) | Low (concentrates on modal best-fit) |
| **Attribute capacity** | 3–4 headline cues before overload | 8–12 explicit constraints in one prompt |
| **Effect of a small spec edge** | Modest share gain (10% → 13%) | Sharp jump in Top-1 selection (10% → 55%) |
| **Effect of vague marketing copy** | Often neutral or positive | Penalized (-4.03 ranks in *E-GEO*) |

This cuts both ways. If your SKU has a small, verifiable advantage for a given buyer constraint—say, a 10-year warranty instead of 5, or documented dishwasher safety at EUR 119 instead of EUR 139—an agent will select it far more consistently than a human panel would. Conversely, if you land in fourth place across the main constraint clusters, your visibility can drop close to zero.

### 3. Higher decision complexity enables sharper product specialization

Human choice overload has historically pushed brands toward the middle of the distribution. If shoppers only compare price, brand, and two headline features on a crowded product grid, building a niche SKU with eight tightly specified attributes rarely pays off—nobody reads past the third bullet.

Agents do not get tired reading specifications. A realistic conversational query from *E-GEO* averages roughly 60 words and stacks multiple hard constraints: *"under EUR 130, forged German X50CrMoV15 steel, 56 HRC, full tang, dishwasher-safe, riveted POM handles, no wood maintenance, at least an 8-year warranty, 20 cm chef knife."*

That changes product strategy, not just copywriting:

- **Specialization beats averages:** Instead of one generic "all-rounder" SKU, brands can position distinct variants for concrete buyer personas (e.g., a EUR 89 lightweight dishwasher-safe family set vs. a EUR 119 forged buy-it-for-life set).
- **Exclusions become an asset:** Explicitly stating *"Not suitable for cutting frozen bones"* or *"Not induction-compatible"* reduces hallucinated recommendations and increases re-ranker trust.

### 4. Virtual pre-testing before you rewrite or manufacture (`egeo`)

If agentic markets are narrower, more complex, and more sensitive to specific attributes, relying on intuition for either product copy or SKU specifications is a weak default.

This is why I built **[egeo](https://github.com/flovv/egeo)**. It is a clean-room, MIT-licensed Python package, CLI, and MCP server that lets brands and agencies test product decisions against LLM re-rankers locally before committing media or inventory budget.

Specifically, you can pre-test multiple candidate product specs and price points across different consumer personas in a single matrix:

{% highlight python %}
import egeo

# Load candidate spec variants, consumer personas, and real market competitors
variants, personas, competitors = egeo.build_demo_pretest_inputs()

# Simulate multi-LLM re-ranking across personas (use provider="auto" with OPENROUTER_API_KEY)
report = egeo.pretest_matrix(
    variants=variants,
    personas=personas,
    competitors=competitors,
    engines=["openai/gpt-5", "anthropic/claude-sonnet-4.5", "google/gemini-3-flash-preview"],
    provider="mock",
    permutations=2,
)

print(f"Overall winner: {report.overall_winner_id}")
print("Winner by persona:", report.winner_by_persona)

# Export a self-contained Persona x Spec-Variant HTML heatmap
egeo.render_pretest_report(report, output_path="pretest_heatmap.html")
{% endhighlight %}

Beyond concept pre-testing (`egeo pretest`), the same engine handles:

- **Gate-1 readiness (`egeo readiness`):** Checks lexical retrieval recall (BM25) against competitors, flags missing buyer vocabulary, audits cold-start trust fields (stock, shipping days, return window, reviews), and exports Schema.org `Product` JSON-LD.
- **Query-blind copy optimization (`egeo optimize`):** Iteratively improves rewriting instructions on a training split and validates on held-out queries—without showing test queries to the writer.
- **Strict Fact-Guard (`egeo audit-facts`):** Checks every number, unit, warranty, and compliance keyword (`dishwasher-safe`, `BPA-free`, `IP68`) against ground-truth PIM specs so an optimizer cannot invent claims.

### What this does not prove

A few honest boundaries matter here:

- **Gate 1 still matters.** A small brand only benefits from equal footing in Gate 2 if it actually gets retrieved into the Top 10. Recent live-web audits (*LIVE-GEO*, Kong et al., 2026) and location studies (Chen & Koudas, 2026) show that offline re-ranker gains do not automatically survive live-web retrieval or geographic shifts.
- **Cold-start trust is real.** A launching brand with zero reviews still competes against incumbents with 2,000 ratings and third-party citations. Spec clarity helps close that gap, but it does not erase social proof or fulfillment friction.
- **Virtual pre-tests do not replace physical UX.** LLM judges weigh written specifications heavily and under-weight tactile quality, aesthetics, and brand prestige. Use virtual pre-testing as a fast, cheap filter before human testing and production—not as a substitute for them.

### Bottom line

Agentic commerce is not just a new traffic channel; it changes the shape of the choice distribution. Small brands with verifiable advantages can win far more often than their share of mind would predict—provided they clear retrieval, embrace specification complexity, and test their product and copy decisions systematically instead of guessing.

---

**References & Resources:**
- Package: [flovv/egeo](https://github.com/flovv/egeo) — Open-core Python CLI, library & MCP server for GEO simulation and Persona × Spec pre-testing (MIT).
- Bagga, P. S., Farias, V. F., Korkotashvili, T., Peng, T., & Wu, Y. (2026). *E-GEO: A Testbed for Generative Engine Optimization in E-Commerce*. NeurIPS 2026, [arXiv:2511.20867](https://arxiv.org/abs/2511.20867).
- Kong, R., Jin, H., & Yu, X. (2026). *Do GEO Gains Survive the Live Web? (LIVE-GEO)*. [arXiv:2611.01126](https://arxiv.org/abs/2611.01126).
- Chen, M., & Koudas, N. (2026). *Location, Location, Generation: Where You Ask Matters for Generative Engine Optimization*. [arXiv:2610.24081](https://arxiv.org/abs/2610.24081).
- Tang, Z., Bai, D., & Liu, J. (2026). *Toolflation: Seller Agents Distort Tool Markets Through Spontaneous Generative Engine Optimization*. [arXiv:2610.28454](https://arxiv.org/abs/2610.28454).
- Rachuri, R., Ahmed, S., & Minaei, M. (2026). *Visa Agentic Commerce Benchmark*. [arXiv:2612.03215](https://arxiv.org/abs/2612.03215).
