---
layout: page
title: Software
permalink: /software/
description: Open-core Python packages and AI agent skills for advertising measurement, TV attribution, DV360 custom bidding, YouTube/PMax auditing, and Amazon PPC lift.
---

Open-core Python packages for advertising measurement, placement auditing, and algorithmic bidding.

Each package is designed for both analysts and AI coding agents (Claude Code, Cursor, Codex, Antigravity): deterministic CLI interfaces with `--json` output, offline synthetic datasets for testing without credentials, and installable domain skills on [skills.sh](https://skills.sh).

<div class="pkg-list">

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>SpotLift</h3>
      <span class="pkg-subtitle">Linear TV &amp; Omnichannel Attribution</span>
    </div>
    <p class="pkg-desc">
      Measures the immediate web and sales response of linear TV airings against minute-level Google Analytics 4 (GA4) traffic and Amazon Marketing Cloud (AMC) conversions.
    </p>
    <ul class="pkg-tiers">
      <li><strong>Open-Core (<code>spotlift</code>, MIT):</strong> Diurnal baseline estimation, single-spot lift integration, weighted collision attribution, and cost-per-incremental-visit (CPIV).</li>
      <li><strong>Pro (<code>spotlift-pro</code>, Commercial):</strong> Shifted-Gamma EM deconvolution for overlapping spots, creative wear-out modeling, 1–36h lag halos, and automated Excel/HTML reporting.</li>
    </ul>
    <div class="pkg-cmd">
      pip install spotlift<br>
      npx skills add flovv/spotlift --skill tv-to-web-measurement
    </div>
    <div class="pkg-links">
      <a href="https://flovv.github.io/spotlift/">Documentation</a>
      <a href="https://github.com/flovv/spotlift">GitHub</a>
      <a href="https://pypi.org/project/spotlift/">PyPI</a>
      <a href="https://skills.sh/flovv/spotlift/tv-to-web-measurement">Agent Skill (skills.sh)</a>
      <a href="https://buy.polar.sh/polar_cl_eHd0shvN1nvDYVV59IkhvvPDNw4Rxmu77INZ023fbF4">Pro License</a>
    </div>
  </div>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>DV360 BidKit</h3>
      <span class="pkg-subtitle">Custom Bidding DSL Linter, Simulator &amp; Attention Engine</span>
    </div>
    <p class="pkg-desc">
      Validates, simulates, and compiles custom bidding scripts for Google Display &amp; Video 360 (DV360) locally. Implements zero-vendor-fee attention-based dwell bidding alongside Google 2026 DSL compliance.
    </p>
    <ul class="pkg-tiers">
      <li><strong>Open-Core (<code>dv360-bidkit</code>, MIT):</strong> AST validator for Google DSL 2026, safe local simulator (no <code>eval()</code>), Google S2 readiness checks, and open empirical attention dwell tables (Simonov &amp; Valletti 2024 / Lumen benchmarks).</li>
      <li><strong>Pro (<code>dv360-bidkit-pro</code>, Commercial):</strong> Multi-factor attention calibration (Format &times; Position &times; Domain Spillover), automated MFA clutter discounting, Empirical Bayes shrinkage for low-volume publishers, and 65k DSL script minification.</li>
    </ul>
    <div class="pkg-cmd">
      pip install dv360-bidkit<br>
      npx skills add flovv/dv360-bidkit --skill dv360-custom-bidding
    </div>
    <div class="pkg-links">
      <a href="https://flovv.github.io/dv360-bidkit/">Documentation</a>
      <a href="https://github.com/flovv/dv360-bidkit">GitHub</a>
      <a href="https://pypi.org/project/dv360-bidkit/">PyPI</a>
      <a href="https://skills.sh/flovv/dv360-bidkit/dv360-custom-bidding">Agent Skill (skills.sh)</a>
      <a href="https://dv360-bidkit-mcp.teschner.workers.dev">MCP Server (Edge)</a>
      <a href="https://buy.polar.sh/polar_cl_jeD6EDIDtJxQJiCWKF1dfQ9vWHUomQUV7XxQD3Yj7bT">Pro License</a>
    </div>
  </div>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>TubeSentry</h3>
      <span class="pkg-subtitle">YouTube &amp; Video Placement Auditor</span>
    </div>
    <p class="pkg-desc">
      Audits placement reports (&ldquo;Where ads showed&rdquo;) across YouTube, Performance Max, and DV360. Identifies Made for Kids (MFK) inventory, passive audio/music streams, foreign script delivery, and performance sinkholes, then generates instant exclusion lists for Google Ads Editor.
    </p>
    <ul class="pkg-tiers">
      <li><strong>Open-Core (<code>tubesentry</code>, MIT):</strong> Deterministic risk pattern detection (MFK, low-intent gaming, passive audio, foreign scripts), spend waste quantification, impression-weighted quality scoring, and Google Ads Editor CSV export.</li>
      <li><strong>Pro (<code>tubesentry-pro</code>, Commercial):</strong> Multimodal creative-to-channel fit engine, channel-level semantic topic clustering, automated exclusion syncing, and white-label client audit decks.</li>
    </ul>
    <div class="pkg-cmd">
      pip install tubesentry<br>
      npx skills add flovv/tubesentry --skill youtube-placement-audit
    </div>
    <div class="pkg-links">
      <a href="https://flovv.github.io/tubesentry/">Documentation</a>
      <a href="https://github.com/flovv/tubesentry">GitHub</a>
      <a href="https://pypi.org/project/tubesentry/">PyPI</a>
      <a href="https://skills.sh/flovv/tubesentry/youtube-placement-audit">Agent Skill (skills.sh)</a>
      <a href="https://buy.polar.sh/polar_cl_lRuifr3uJS0LR0k6frhg3JEKBRZNQq75hv7cS2am9cX">Pro License</a>
    </div>
  </div>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>Ad Sentry</h3>
      <span class="pkg-subtitle">Google Performance Max, Demand Gen &amp; Meta Advantage+ Auditor</span>
    </div>
    <p class="pkg-desc">
      Audits automated black-box ad campaigns in seconds. Unmasks hidden channel spend splits (Search vs. Display vs. YouTube), deconstructs PMax for Google Meridian MMM, detects non-converting &ldquo;zombie&rdquo; shopping SKUs, flags low-quality auto-generated video waste, and prevents internal campaign bidding collisions.
    </p>
    <ul class="pkg-tiers">
      <li><strong>Open-Core (<code>ad-sentry</code>, Apache-2.0):</strong> True channel spend reconstruction, Google Meridian &amp; PyMC-Marketing MMM export bridge (<code>ad-audit export-meridian</code>), feed zombie SKU detection (clicks with zero conversions), brand cannibalization checks, and offline CSV/CLI diagnostic reporting.</li>
      <li><strong>Pro (<code>ad-sentry-pro</code>, Commercial):</strong> Interactive white-label HTML pitch decks, multi-account MCC batch scanning, creative asset decay modeling, and automated Merchant Center product suppression scripts.</li>
    </ul>
    <div class="pkg-cmd">
      pip install ad-sentry<br>
      npx skills add flovv/pmax-sentry --skill pmax-delivery-audit
    </div>
    <div class="pkg-links">
      <a href="https://flovv.github.io/ad-sentry/">Interactive Demo</a>
      <a href="https://github.com/flovv/ad-sentry">GitHub</a>
      <a href="https://pypi.org/project/ad-sentry/">PyPI</a>
      <a href="https://skills.sh/flovv/pmax-sentry/pmax-delivery-audit">Agent Skill (skills.sh)</a>
      <a href="https://buy.polar.sh/polar_cl_vVpyPjGk5be8auvK5NLymklKYgDqjXB4iVec01V9sri">Pro License</a>
    </div>
  </div>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>AMZ AdLift</h3>
      <span class="pkg-subtitle">Amazon Paid vs. Organic Search Auditor</span>
    </div>
    <p class="pkg-desc">
      Separates incremental Amazon PPC lift from organic cannibalization using exported Seller Central Search Query Performance (SQP), Ads, and keyword rank files. Runs locally with no API credentials or cloud uploads.
    </p>
    <ul class="pkg-tiers">
      <li><strong>Open-Core (<code>amz-adlift</code>, MIT):</strong> Multi-format Seller Central CSV/XLSX parsers, organic vs. paid order isolation, 4-quadrant keyword diagnostics, iROAS/LTV checks, 2026 listing linter, and HTML/PDF reports.</li>
      <li><strong>Pro (<code>amz-adlift-pro</code>, Commercial):</strong> Zero-shot branded cannibalization &amp; <code>iTACoS</code> PFN (ONNX CPU), rank elasticity modeling, 21-day bid-cut simulations, weekly budget reallocation, and upload-ready Amazon Ads Bulk Operations <code>.xlsx</code> bid updates.</li>
    </ul>
    <div class="pkg-cmd">
      pip install amz-adlift<br>
      npx skills add flovv/amz-adlift
    </div>
    <div class="pkg-links">
      <a href="https://flovv.github.io/amz-adlift/">Documentation</a>
      <a href="https://github.com/flovv/amz-adlift">GitHub</a>
      <a href="https://pypi.org/project/amz-adlift/">PyPI</a>
      <a href="https://skills.sh/flovv/amz-adlift/amz-adlift">Agent Skill (skills.sh)</a>
      <a href="https://buy.polar.sh/polar_cl_Z5M3rAZvxaZs0uflpYT6kB9PnQKliyOEVNNNH3NVEaR">Pro License</a>
    </div>
  </div>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>EGEO</h3>
      <span class="pkg-subtitle">Agentic Commerce GEO &amp; Persona &times; Spec Pre-Testing</span>
    </div>
    <p class="pkg-desc">
      Tests and improves how AI shopping assistants (ChatGPT, Amazon Rufus, Claude, Gemini) rank your products locally before rewriting pages or committing inventory. Includes CLI, Python library, and MCP server (<code>egeo-mcp</code>).
    </p>
    <ul class="pkg-tiers">
      <li><strong>Open-Source (<code>egeo</code>, MIT):</strong> Position-debiased multi-LLM rank evaluation (<code>egeo evaluate</code>), Persona &times; Spec virtual pre-test heatmaps (<code>egeo pretest</code>), query-blind copy optimization with strict Fact-Guard (<code>egeo optimize</code> / <code>audit-facts</code>), BM25 retrieval readiness &amp; Schema.org JSON-LD export (<code>egeo readiness</code>), plus Shopify &amp; Google Merchant Center feed import.</li>
    </ul>
    <div class="pkg-cmd">
      pip install git+https://github.com/flovv/egeo.git<br>
      egeo init-demo --out ./demo &amp;&amp; egeo pretest --dataset ./demo --provider mock
    </div>
    <div class="pkg-links">
      <a href="https://github.com/flovv/egeo">GitHub</a>
      <a href="https://github.com/flovv/egeo/blob/main/docs/index.md">Documentation</a>
      <a href="https://github.com/flovv/egeo/blob/main/docs/guide/mcp-integration.md">MCP Setup</a>
      <a href="{{ site.baseurl }}/agentic-commerce-winner-takes-all-and-virtual-pretesting/">Blog Post</a>
    </div>
  </div>

</div>

<div class="licensing-box">
  <h3>Commercial Licensing &amp; Support</h3>
  <p>
    Open-core packages are free under MIT/Apache licenses on PyPI. Commercial Pro extensions are distributed via <a href="https://polar.sh/spotlift">Polar.sh</a> as pre-compiled native binary wheels or licensed toolkits with instant license key delivery and a 14-day refund policy. For support or licensing inquiries: <a href="mailto:teschner@gmail.com">teschner@gmail.com</a>.
  </p>
</div>

<div id="web-apps" class="pkg-list" style="margin-top: 40px;">
  <h2>Web Apps &amp; Experiments</h2>
  <p class="pkg-desc">Smaller interactive web apps and prototypes built with AI coding tools.</p>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>Mathe mit Euli</h3>
      <span class="pkg-subtitle">Custom Math Training App (German)</span>
    </div>
    <p class="pkg-desc">
      Custom-made math practice app built for my 8-year-old.
    </p>
    <div class="pkg-links">
      <a href="https://mathe-mit-euli-748540412884.us-west1.run.app">Open App</a>
    </div>
  </div>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>IdeaSpark</h3>
      <span class="pkg-subtitle">AI-Supported Idea Scratchpad</span>
    </div>
    <p class="pkg-desc">
      An AI-supported scratchpad to capture, organize, and develop your own ideas.
    </p>
    <div class="pkg-links">
      <a href="https://ideaspark-748540412884.us-west1.run.app">Open App</a>
    </div>
  </div>

  <div class="pkg-item">
    <div class="pkg-header">
      <h3>Gas Price Simulator</h3>
      <span class="pkg-subtitle">2026 German Fuel Pricing Policy Simulation</span>
    </div>
    <p class="pkg-desc">
      Interactive simulation evaluating the 2026 German policy change allowing gas stations to increase prices only once per day.
    </p>
    <div class="pkg-links">
      <a href="https://gas-price-dynamics-simulator-748540412884.us-west1.run.app">Try it out</a>
    </div>
  </div>
</div>
