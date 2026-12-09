/**
 * Server-rendered HTML pages, shareable /report, dynamic /badge.svg, and 5 SEO guides for TaxNexus x402.
 */

import {
  CANONICAL_URL,
  GITHUB_REPO_URL,
  GUIDE_SLUGS,
  PAYMENT_PORTAL,
  PAYPAL_KIT_URL,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_NAME,
} from "./config.js";
import { evaluateFullTaxAudit } from "./nexusEngine.js";
import { getKitManifest } from "./txVerifier.js";

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function baseHead({ title, description, canonicalPath = "/", jsonLd = null }) {
  const canonical = `${CANONICAL_URL}${canonicalPath}`;
  const ogImg = `${CANONICAL_URL}/og.png`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="keywords" content="US economic nexus SaaS, Stripe Tax vs Paddle MoR, EU VAT non-EU zero threshold, UK digital VAT, SaaS sales taxability" />
  <meta name="author" content="Gewenbo" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#0B1220" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="en" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonical)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${esc(ogImg)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImg)}" />
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
  <script src="https://dashboard.psyverse.fun/tracker.js" defer></script>
  <style>
    :root {
      --bg: #070b14;
      --surface: #0f172a;
      --surface-2: #162035;
      --border: #24324d;
      --text: #e2e8f0;
      --muted: #94a3b8;
      --cyan: #38bdf8;
      --green: #10b981;
      --amber: #f59e0b;
      --red: #f43f5e;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 64px 20px 72px;
      background: radial-gradient(circle at top right, #10203a 0%, var(--bg) 55%);
      color: var(--text);
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      line-height: 1.6;
    }
    a { color: var(--cyan); text-decoration: none; }
    a:hover { text-decoration: underline; }
    .wrap { max-width: 1080px; margin: 0 auto; }
    .nav { display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; align-items: center; margin-bottom: 28px; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
    .brand { font-weight: 800; font-size: 1.1rem; letter-spacing: 0.02em; color: #fff; display: flex; align-items: center; gap: 10px; }
    .nav-links { display: flex; flex-wrap: wrap; gap: 16px; font-size: 0.92rem; }
    .badge-pill { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; background: rgba(56,189,248,0.14); color: var(--cyan); border: 1px solid rgba(56,189,248,0.35); }
    h1 { font-size: clamp(1.9rem, 3.6vw, 2.85rem); line-height: 1.15; margin: 14px 0 14px; color: #fff; }
    h2 { font-size: 1.4rem; margin: 0 0 14px; color: #fff; }
    h3 { font-size: 1.08rem; margin: 0 0 10px; color: #fff; }
    .lead { font-size: 1.08rem; color: #cbd5e1; max-width: 820px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 18px; margin-top: 22px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 18px; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 20px; }
    .card-accent { border-color: rgba(16,185,129,0.45); background: linear-gradient(180deg, rgba(16,185,129,0.08), var(--surface)); }
    .stat { font-size: 1.75rem; font-weight: 800; color: #fff; }
    .stat-label { font-size: 0.84rem; color: var(--muted); }
    .btn { display: inline-block; padding: 10px 18px; border-radius: 10px; font-weight: 700; font-size: 0.94rem; cursor: pointer; border: 1px solid transparent; transition: opacity .15s; }
    .btn-primary { background: var(--cyan); color: #06121e; }
    .btn-green { background: var(--green); color: #041b11; }
    .btn-outline { background: transparent; border-color: var(--border); color: var(--text); }
    .btn:hover { opacity: 0.9; text-decoration: none; }
    input, select { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface-2); color: #fff; font-size: 0.95rem; }
    label { display: block; font-size: 0.84rem; color: var(--muted); margin-bottom: 5px; font-weight: 600; }
    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 10px; }
    th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.04em; }
    code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    pre { background: #050811; border: 1px solid var(--border); padding: 14px; border-radius: 10px; overflow-x: auto; font-size: 0.84rem; color: #cbd5e1; }
    .tag-risk { color: var(--amber); font-weight: 700; }
    .tag-ok { color: var(--green); font-weight: 700; }
    .tag-bad { color: var(--red); font-weight: 700; }
    footer { margin-top: 48px; padding-top: 22px; border-top: 1px solid var(--border); font-size: 0.88rem; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
  </style>
</head>
<body>
<div class="wrap">
  <div class="nav">
    <a class="brand" href="/"><img src="/icon.svg" width="26" height="26" alt="TaxNexus" /> TaxNexus x402</a>
    <div class="nav-links">
      <a href="/#simulator">Nexus &amp; MoR Simulator</a>
      <a href="/report">Sample Audit Report</a>
      <a href="/#checkout">$19 Compliance Kit</a>
      <a href="/#guides">Tax Guides</a>
      <a href="/openapi.json">OpenAPI</a>
      <a href="https://sovereign-ai.psyverse.fun">All 21 Tools</a>
    </div>
  </div>`;
}

function baseFoot() {
  return `
  <footer>
    <div>TaxNexus x402 · 51-Jurisdiction US Nexus + 9-Region Global VAT + MoR Breakeven Engine</div>
    <div>
      <a href="https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/taxnexus-x402">Glama MCP Connector</a> ·
      <a href="${GITHUB_REPO_URL}">GitHub</a> ·
      <a href="${PAYMENT_PORTAL}">Sovereign Payment</a> ·
      <a href="https://sovereign-ai.psyverse.fun">Sovereign AI Hub</a> ·
      <a href="https://psyverse.fun/atlas.html">Psyverse Atlas</a>
    </div>
  </footer>
</div>
</body>
</html>`;
}

export function renderHomePage() {
  const sample = evaluateFullTaxAudit({ mrrUsd: 25000, avgTicketUsd: 29, sellerCountry: "US", productType: "saas", customerMix: "mixed" });
  const manifest = getKitManifest();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SERVICE_NAME,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    url: `${CANONICAL_URL}/`,
    description:
      "51-jurisdiction US Economic Nexus & Global Digital VAT/GST threshold oracle, Stripe Tax vs MoR breakeven engine, and deterministic %PDF-1.4 tax memo builder.",
    offers: {
      "@type": "Offer",
      price: String(PRICING.kitUsd),
      priceCurrency: "USD",
    },
    author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
  };

  return `${baseHead({
    title: "TaxNexus x402 — 51-State US Nexus, Global VAT & Stripe Tax vs MoR Breakeven",
    description:
      "Audited 51 US states and 9 global VAT rules across 62 statutory thresholds. Avoid $18,400+/yr uncollected tax penalties and see exact Stripe Tax vs Paddle MoR breakeven MRR.",
    canonicalPath: "/",
    jsonLd,
  })}
  <span class="badge-pill">51 US JURISDICTIONS · 9 GLOBAL VAT REGIMES · DETERMINISTIC PDF 1.4 · X402 + MCP</span>
  <h1>One EU €0 VAT Trap or Missed US Nexus Costs $18,400+/yr in Back Taxes</h1>
  <p class="lead">
    <strong>Proof first:</strong> After 46 hours verifying all 51 US state nexus thresholds and 9 global digital VAT statutes, most non-EU and US SaaS founders miss the non-EU €0 first-euro VAT trap—<strong>because</strong> the €10,000 EU OSS exemption only covers EU-established companies. <strong>However</strong>, blind-switching to a 5% Merchant of Record burns $3,600+/yr once you cross ~$26,000 MRR, <strong>so</strong> run the exact breakeven math and download a deterministic %PDF-1.4 Tax Memo free below.
  </p>

  <div class="grid-3">
    <div class="card">
      <div class="stat">${sample.usNexus.triggeredCount} States</div>
      <div class="stat-label">Triggered at $25k MRR ($300k/yr) across 51 US rules (${sample.usNexus.taxableTriggeredCount} taxable)</div>
    </div>
    <div class="card">
      <div class="stat">${sample.globalVat.triggeredCount} Countries</div>
      <div class="stat-label">Foreign digital VAT/GST triggers (EU €0, UK £0, India ₹0, NO 50k)</div>
    </div>
    <div class="card card-accent">
      <div class="stat">$${sample.breakeven.stripeVsPaddleBreakevenMrrUsd.toLocaleString()}/mo</div>
      <div class="stat-label">Exact MRR where Stripe + Tax + filing beats 5% Paddle MoR</div>
    </div>
  </div>

  <div class="card" id="simulator" style="margin-top:24px;">
    <h2>Live US Economic Nexus, Global VAT &amp; Stripe Tax vs. MoR Breakeven Simulator</h2>
    <form id="nexusForm" class="grid-3">
      <div>
        <label for="companyName">Company / Product Name</label>
        <input id="companyName" value="Acme SaaS Inc." />
      </div>
      <div>
        <label for="mrrUsd">Monthly Recurring Revenue (USD)</label>
        <input id="mrrUsd" type="number" value="25000" min="100" />
      </div>
      <div>
        <label for="avgTicketUsd">Average Ticket Price (USD)</label>
        <input id="avgTicketUsd" type="number" value="29" min="1" />
      </div>
      <div>
        <label for="sellerCountry">Seller Country (ISO2)</label>
        <select id="sellerCountry">
          <option value="US" selected>US (United States LLC / C-Corp)</option>
          <option value="GB">GB (United Kingdom)</option>
          <option value="DE">DE (EU Member State)</option>
          <option value="SG">SG (Singapore)</option>
          <option value="CA">CA (Canada)</option>
        </select>
      </div>
      <div>
        <label for="productType">Product Category</label>
        <select id="productType">
          <option value="saas" selected>Cloud SaaS (Remote Access)</option>
          <option value="digital_download">Digital Download / Ebook / Kit</option>
          <option value="api_usage">API / AI Agent Usage</option>
        </select>
      </div>
      <div>
        <label for="customerMix">Buyer Mix</label>
        <select id="customerMix">
          <option value="mixed" selected>Mixed B2B + B2C</option>
          <option value="b2c_only">B2C Consumers Only</option>
          <option value="b2b_only">Pure B2B (VAT/EIN Verified)</option>
        </select>
      </div>
    </form>
    <div style="margin-top:16px; display:flex; flex-wrap:wrap; gap:10px;">
      <button class="btn btn-primary" type="button" onclick="runAudit()">Run 60-Jurisdiction Audit</button>
      <a id="pdfLink" class="btn btn-green" href="/api/memo.pdf?companyName=Acme+SaaS+Inc.&mrrUsd=25000&avgTicketUsd=29&sellerCountry=US">Download %PDF-1.4 Tax Memo (Free)</a>
      <a id="reportLink" class="btn btn-outline" href="/report?companyName=Acme+SaaS+Inc.&mrrUsd=25000&avgTicketUsd=29">Open Shareable Report</a>
    </div>
    <div id="auditResult" style="margin-top:18px;"></div>
  </div>

  <div class="grid-2" id="checkout">
    <div class="card card-accent">
      <span class="badge-pill">INSTANT 5-CHAIN USDC/USDT DELIVERY</span>
      <h2 style="margin-top:10px;">TaxNexus Global Compliance Kit — $${PRICING.kitUsd}</h2>
      <p>Skip $400/mo tax SaaS subscriptions. Receive all ${manifest.totalFiles} standalone zero-dependency production modules (${manifest.totalLines} lines) in one instant ZIP:</p>
      <ul>
        <li><code>us-nexus-thresholds-2026.json</code> — All 51 US rules + SaaS taxability flags</li>
        <li><code>global-vat-rules-2026.json</code> — EU €0, UK £0, AU, CA, JP, SG, CH, IN, NO</li>
        <li><code>nexus-monitor.mjs</code> &amp; <code>mor-breakeven-calc.mjs</code></li>
        <li><code>eu-vat-reverse-charge.mjs</code> (Directive 2006/112/EC Art. 196)</li>
        <li><code>stripe-tax-ledger-webhook.mjs</code> &amp; <code>tax-memo-pdf.mjs</code></li>
      </ul>
      <p style="font-size:0.88rem; color:var(--muted);">Send <strong>$${PRICING.kitUsd} USDC or USDT</strong> on Base, Arbitrum, Polygon, Ethereum, or Optimism to:<br/>
        <code>${PAY_TO_ADDRESS}</code> (<code>gewenbo.eth</code>)</p>
      <div style="display:grid; gap:10px;">
        <select id="payChain">
          <option value="base">Base Mainnet (USDC)</option>
          <option value="polygon">Polygon PoS (USDC / USDT)</option>
          <option value="arbitrum">Arbitrum One (USDC / USDT)</option>
          <option value="optimism">Optimism (USDC / USDT)</option>
          <option value="ethereum">Ethereum Mainnet (USDC / USDT)</option>
        </select>
        <input id="txHashInput" placeholder="Paste 0x transaction hash for instant ZIP unlock..." />
        <button class="btn btn-green" type="button" onclick="verifyTx()">Verify On-Chain &amp; Download ZIP</button>
        <div id="txStatus" style="font-size:0.88rem;"></div>
      </div>
      <div style="margin-top:14px; display:flex; flex-wrap:wrap; gap:10px;">
        <a class="btn btn-outline" href="${PAYPAL_KIT_URL}">Pay $${PRICING.kitUsd} via PayPal</a>
        <a class="btn btn-outline" href="${PAYMENT_PORTAL}">WeChat / Alipay Portal</a>
      </div>
    </div>

    <div class="card">
      <span class="badge-pill">FOR AI AGENTS &amp; DEVELOPERS</span>
      <h2 style="margin-top:10px;">x402 Paid Oracle ($0.01) &amp; Remote MCP</h2>
      <p>Integrate live tax nexus checks directly into AI CFOs, checkout routers, and billing agents via HTTP 402 (Base USDC) or Streamable HTTP MCP:</p>
      <pre>curl -i "${CANONICAL_URL}/api/nexus-audit?mrrUsd=25000&amp;avgTicketUsd=29"</pre>
      <pre>{
  "mcpServers": {
    "taxnexus": {
      "type": "streamable-http",
      "url": "${CANONICAL_URL}/mcp"
    }
  }
}</pre>
      <pre>npx -y github:gewenbo01-debug/taxnexus-x402 --nexus 480000 29 saas</pre>
      <p style="font-size:0.88rem; color:var(--muted);">Need all 21 tools + 19 kits ($461 value) for $59? <a href="https://sovereign-ai.psyverse.fun">Get Sovereign AI Hub Bundle →</a></p>
    </div>
  </div>

  <div class="card" id="guides" style="margin-top:24px;">
    <h2>2026 SaaS Sales Tax, Global VAT &amp; MoR Playbooks</h2>
    <div class="grid-2">
      ${GUIDE_SLUGS.map(
        (g) => `<div class="card" style="background:var(--surface-2);">
          <h3><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a></h3>
          <p style="font-size:0.9rem; color:var(--muted); margin:0;">${esc(g.description)}</p>
        </div>`
      ).join("")}
    </div>
  </div>

  <script>
    async function runAudit() {
      const p = new URLSearchParams({
        companyName: document.getElementById('companyName').value,
        mrrUsd: document.getElementById('mrrUsd').value,
        avgTicketUsd: document.getElementById('avgTicketUsd').value,
        sellerCountry: document.getElementById('sellerCountry').value,
        productType: document.getElementById('productType').value,
        customerMix: document.getElementById('customerMix').value,
      });
      document.getElementById('pdfLink').href = '/api/memo.pdf?' + p.toString();
      document.getElementById('reportLink').href = '/report?' + p.toString();
      const [nex, brk] = await Promise.all([
        fetch('/api/nexus?annualUsRevenueUsd=' + (Number(p.get('mrrUsd')) * 12 * 0.65) + '&avgTicketUsd=' + p.get('avgTicketUsd') + '&productType=' + p.get('productType') + '&customerMix=' + p.get('customerMix')).then(r => r.json()),
        fetch('/api/breakeven?' + p.toString() + '&activeTaxRegistrations=4').then(r => r.json())
      ]);
      const rows = brk.stacks.map(s => '<tr><td>' + s.name + '</td><td>$' + s.totalMonthlyCostUsd + '/mo (' + s.effectiveTakeRatePct + '%)</td><td><strong>$' + s.netMonthlyUsd + '</strong></td></tr>').join('');
      const stRows = nex.priorityStates.slice(0, 6).map(s => '<tr><td>' + s.code + ' · ' + s.name + '</td><td>' + s.status + ' (' + s.salesPct + '%)</td><td>' + (s.productTaxable ? 'TAXABLE' : 'EXEMPT') + '</td><td>$' + s.annualTaxExposureUsd.toLocaleString() + '/yr</td></tr>').join('');
      document.getElementById('auditResult').innerHTML =
        '<div class="grid-2">' +
          '<div><h3>Top US Nexus States (' + nex.triggeredCount + ' Triggered)</h3><table><tr><th>State</th><th>Status</th><th>SaaS Tax</th><th>Est. Risk</th></tr>' + (stRows || '<tr><td colspan="4">No US thresholds triggered yet</td></tr>') + '</table></div>' +
          '<div><h3>Stack Cost at $' + brk.mrrUsd.toLocaleString() + ' MRR</h3><table><tr><th>Stack</th><th>Fees + Tax</th><th>Monthly Net</th></tr>' + rows + '</table></div>' +
        '</div>';
    }
    async function verifyTx() {
      const st = document.getElementById('txStatus');
      st.textContent = 'Verifying ERC-20 transfer receipt on-chain...';
      const res = await fetch('/api/verify-tx', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          chain: document.getElementById('payChain').value,
          txHash: document.getElementById('txHashInput').value.trim()
        })
      }).then(r => r.json());
      if (res.verified) {
        st.innerHTML = '<span class="tag-ok">Verified $' + res.amountUsd + ' ' + res.tokenSymbol + ' on ' + res.chainName + '!</span> <a href="' + res.downloadUrl + '">Download ZIP Now →</a>';
      } else {
        st.innerHTML = '<span class="tag-bad">' + (res.error || 'Verification failed') + '</span>';
      }
    }
    runAudit();
  </script>
${baseFoot()}`;
}

export function renderReportPage(query = {}) {
  const audit = evaluateFullTaxAudit(query);
  const qs = new URLSearchParams({
    companyName: audit.companyName,
    mrrUsd: String(audit.mrrUsd),
    avgTicketUsd: String(audit.usNexus.avgTicketUsd),
    sellerCountry: audit.sellerCountry,
    productType: audit.productType,
    customerMix: audit.customerMix,
  }).toString();

  return `${baseHead({
    title: `TaxNexus Exposure Report: ${audit.companyName} (Grade ${audit.riskGrade})`,
    description: `Triggered ${audit.usNexus.triggeredCount} US states and ${audit.globalVat.triggeredCount} global VAT regimes at $${audit.mrrUsd}/mo MRR.`,
    canonicalPath: `/report`,
  })}
  <span class="badge-pill">SHAREABLE TAX NEXUS &amp; MOR REPORT</span>
  <h1>${esc(audit.companyName)} — Tax Risk Grade ${esc(audit.riskGrade)}</h1>
  <p class="lead">At <strong>$${audit.mrrUsd.toLocaleString()}/mo MRR</strong> (${esc(audit.sellerCountry)} seller, ${esc(audit.productType)}), estimated uncollected annual exposure is <strong>$${audit.totalAnnualTaxRiskUsd.toLocaleString()}/yr</strong>. Recommended card stack: <strong>${esc(audit.breakeven.recommendedCardStackId)}</strong>.</p>
  <p><a class="btn btn-green" href="/api/memo.pdf?${esc(qs)}">Download %PDF-1.4 Executive Memo</a>
  <a class="btn btn-outline" href="/">Run Custom Audit</a></p>

  <div class="card" style="margin-top:18px;">
    <h2>US Economic Nexus Priority States (${audit.usNexus.triggeredCount} Triggered / ${audit.usNexus.approachingCount} Approaching)</h2>
    <table>
      <tr><th>State</th><th>Projected Sales</th><th>Threshold</th><th>Status</th><th>SaaS Taxability</th><th>Annual Risk</th></tr>
      ${audit.usNexus.priorityStates
        .map(
          (s) => `<tr>
          <td>${esc(s.code)} — ${esc(s.name)}</td>
          <td>$${s.revenueUsd.toLocaleString()} (${s.txCount} tx)</td>
          <td>${s.thresholdSalesUsd ? `$${s.thresholdSalesUsd.toLocaleString()}` : "None"}${s.thresholdTxCount ? ` / ${s.thresholdTxCount} tx` : ""}</td>
          <td>${esc(s.status)}</td>
          <td>${s.productTaxable ? '<span class="tag-risk">TAXABLE</span>' : '<span class="tag-ok">EXEMPT</span>'}</td>
          <td>$${s.annualTaxExposureUsd.toLocaleString()}</td>
        </tr>`
        )
        .join("")}
    </table>
  </div>

  <div class="card" style="margin-top:18px;">
    <h2>Global Digital VAT / GST Thresholds (${audit.globalVat.triggeredCount} Triggered)</h2>
    <table>
      <tr><th>Jurisdiction</th><th>Threshold</th><th>Rate</th><th>Triggered</th><th>Est. Annual VAT</th></tr>
      ${audit.globalVat.jurisdictions
        .map(
          (j) => `<tr>
          <td>${esc(j.jurisdiction)}</td>
          <td>${j.thresholdLocal.toLocaleString()} ${esc(j.currency)}</td>
          <td>${j.ratePct}%</td>
          <td>${j.triggered ? '<span class="tag-risk">YES</span>' : '<span class="tag-ok">NO</span>'}</td>
          <td>$${j.annualVatExposureUsd.toLocaleString()}</td>
        </tr>`
        )
        .join("")}
    </table>
  </div>

  <div class="card" style="margin-top:18px;">
    <h2>README Badge Embed</h2>
    <pre>![TaxNexus Audited](${CANONICAL_URL}/badge.svg?mrrUsd=${audit.mrrUsd})</pre>
    <img src="/badge.svg?mrrUsd=${audit.mrrUsd}" alt="TaxNexus Badge" />
  </div>
${baseFoot()}`;
}

export function renderGuidePage(slug) {
  const guide = GUIDE_SLUGS.find((g) => g.slug === slug);
  if (!guide) return null;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return `${baseHead({
    title: `${guide.title} | TaxNexus x402`,
    description: guide.description,
    canonicalPath: `/guides/${guide.slug}`,
    jsonLd: faqJsonLd,
  })}
  <span class="badge-pill">2026 TAX NEXUS &amp; MOR GUIDE</span>
  <h1>${esc(guide.title)}</h1>
  <p class="lead">${esc(guide.description)}</p>
  <div class="card" style="margin-top:20px;">
    <h2>Key Questions &amp; Statutory Rules</h2>
    ${guide.faqs
      .map(
        (f) => `<div style="margin-bottom:16px;">
          <h3>${esc(f.q)}</h3>
          <p style="color:#cbd5e1; margin:0;">${esc(f.a)}</p>
        </div>`
      )
      .join("")}
    <p style="margin-top:20px;">
      <a class="btn btn-primary" href="/#simulator">Run Your Own MRR &amp; Nexus Simulation →</a>
      <a class="btn btn-green" href="/#checkout">Get the $19 Compliance Kit ZIP</a>
    </p>
  </div>
${baseFoot()}`;
}

export function renderBadgeSvg(query = {}) {
  const audit = evaluateFullTaxAudit(query);
  const label = "TaxNexus";
  const value = `Grade ${audit.riskGrade} | ${audit.usNexus.triggeredCount} US + ${audit.globalVat.triggeredCount} VAT`;
  const color = audit.riskGrade === "A" ? "#10B981" : audit.riskGrade === "B" ? "#38BDF8" : "#F59E0B";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="248" height="20" role="img" aria-label="${esc(label)}: ${esc(value)}">
  <linearGradient id="s" x2="0" y2="100%"><stop offset="0" stop-color="#bbb" stop-opacity=".1"/><stop offset="1" stop-opacity=".1"/></linearGradient>
  <clipPath id="r"><rect width="248" height="20" rx="3" fill="#fff"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="68" height="20" fill="#0f172a"/>
    <rect x="68" width="180" height="20" fill="${color}"/>
    <rect width="248" height="20" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">
    <text x="34" y="14" fill="#fff">${esc(label)}</text>
    <text x="158" y="14" fill="#06121e" font-weight="bold">${esc(value)}</text>
  </g>
</svg>`;
}
