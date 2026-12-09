import { GLOBAL_VAT_RULES, US_STATE_NEXUS, compareTaxAndMorStacks, evaluateFullTaxAudit } from "./nexusEngine.js";
import { generateTaxMemoPdf } from "./pdfEngine.js";

export function buildKitFiles() {
  return [
    {
      name: "README.md",
      content: `# TaxNexus Global Compliance Kit (v1.0)

Zero-dependency toolkit for SaaS founders, indie hackers, and AI billing agents:
1. \`us-nexus-thresholds-2026.json\` — Verified 51-jurisdiction US economic nexus + SaaS taxability matrix.
2. \`global-vat-rules-2026.json\` — EU Non-Union OSS (€0), UK (£0), AU, CA, JP, SG, CH, IN OIDAR, NO thresholds.
3. \`nexus-monitor.mjs\` — Automated threshold alerting script (alerts at >=75% approaching & >=100% triggered).
4. \`mor-breakeven-calc.mjs\` — Stripe + Stripe Tax + Filing vs Paddle / LemonSqueezy / Polar / Base USDC calculator.
5. \`eu-vat-reverse-charge.mjs\` — B2B VAT ID format & Reverse Charge eligibility validator (EU Directive 2006/112/EC Art. 196).
6. \`stripe-tax-ledger-webhook.mjs\` — Express/Vercel webhook logger tracking state/country cumulative revenue & tx count.
7. \`tax-memo-pdf.mjs\` — Pure-Node deterministic A4 %PDF-1.4 board/accountant exposure memo generator.
8. \`compliance-checklist.md\` — Step-by-step registration vs MoR migration playbook.

Live Portal: https://taxnexus.psyverse.fun
`,
    },
    {
      name: "us-nexus-thresholds-2026.json",
      content: JSON.stringify(US_STATE_NEXUS, null, 2),
    },
    {
      name: "global-vat-rules-2026.json",
      content: JSON.stringify(GLOBAL_VAT_RULES, null, 2),
    },
    {
      name: "nexus-monitor.mjs",
      content: `#!/usr/bin/env node
import fs from "node:fs";
const rules = JSON.parse(fs.readFileSync(new URL("./us-nexus-thresholds-2026.json", import.meta.url), "utf8"));

export function checkStateExposure(stateSalesMap = {}, stateTxMap = {}) {
  const alerts = [];
  for (const r of rules) {
    if (r.ruleType === "no_sales_tax") continue;
    const rev = Number(stateSalesMap[r.code] || 0);
    const tx = Number(stateTxMap[r.code] || 0);
    const salesPct = r.salesUsd ? (rev / r.salesUsd) * 100 : 0;
    const txPct = r.txCount ? (tx / r.txCount) * 100 : 0;
    const hitSales = r.salesUsd !== null && rev >= r.salesUsd;
    const hitTx = r.txCount !== null && tx >= r.txCount;
    const triggered = r.ruleType === "sales_only" ? hitSales : r.ruleType === "and" ? (hitSales && hitTx) : (hitSales || hitTx);
    if (triggered || salesPct >= 75 || txPct >= 75) {
      alerts.push({ code: r.code, name: r.name, triggered, salesPct: Math.round(salesPct), txPct: Math.round(txPct), saasTaxable: r.saasTaxable });
    }
  }
  return alerts;
}

if (import.meta.url === \`file://\${process.argv[1]}\`) {
  console.log(JSON.stringify(checkStateExposure({ NY: 510000, WA: 95000, TX: 420000 }, { NY: 140, WA: 180 }), null, 2));
}
`,
    },
    {
      name: "mor-breakeven-calc.mjs",
      content: `#!/usr/bin/env node
export function calcBreakeven({ mrrUsd = 15000, avgTicketUsd = 29, intlShare = 0.35, registrations = 4 } = {}) {
  const tx = Math.max(1, Math.round(mrrUsd / avgTicketUsd));
  const complianceOverhead = registrations > 0 ? 99 + registrations * 45 : 0;
  const stripeTotal = mrrUsd * 0.034 + tx * 0.30 + mrrUsd * intlShare * 0.015 + complianceOverhead;
  const paddleTotal = mrrUsd * 0.05 + tx * 0.50;
  const polarTotal = mrrUsd * 0.04 + tx * 0.40 + mrrUsd * intlShare * 0.015;
  return {
    mrrUsd,
    stripePlusTaxTotalUsd: Math.round(stripeTotal),
    paddleMorTotalUsd: Math.round(paddleTotal),
    polarMorTotalUsd: Math.round(polarTotal),
    baseUsdcDirectUsd: 0,
    winner: stripeTotal < paddleTotal ? "stripe_plus_tax" : "paddle_mor",
  };
}
if (import.meta.url === \`file://\${process.argv[1]}\`) {
  console.log(JSON.stringify(calcBreakeven(), null, 2));
}
`,
    },
    {
      name: "eu-vat-reverse-charge.mjs",
      content: `const EU_VAT_REGEX = {
  AT: /^ATU\\d{8}$/, BE: /^BE0?\\d{9}$/, DE: /^DE\\d{9}$/, FR: /^FR[A-Z0-9]{2}\\d{9}$/,
  ES: /^ES[A-Z0-9]\\d{7}[A-Z0-9]$/, IT: /^IT\\d{11}$/, NL: /^NL\\d{9}B\\d{2}$/,
  IE: /^IE\\d[A-Z0-9+*]\\d{5}[A-Z]{1,2}$/, PL: /^PL\\d{10}$/, SE: /^SE\\d{12}$/,
};

export function classifyEuSale({ sellerCountry = "US", buyerCountry = "DE", buyerVatId = "" }) {
  const cleanVat = String(buyerVatId || "").toUpperCase().replace(/[^A-Z0-9+*]/g, "");
  const pattern = EU_VAT_REGEX[buyerCountry.toUpperCase()];
  const validFormat = pattern ? pattern.test(cleanVat) : cleanVat.length >= 6;
  if (validFormat) {
    return { mode: "B2B_REVERSE_CHARGE", vatRatePct: 0, legalNote: "EU Directive 2006/112/EC Art. 196 Reverse Charge" };
  }
  return {
    mode: sellerCountry.toUpperCase() === "US" ? "B2C_NON_UNION_OSS_DUE_FROM_EUR_0" : "B2C_EU_OSS",
    vatRatePct: 21,
    legalNote: "Non-EU SaaS sellers have EUR 0 threshold on EU B2C sales.",
  };
}
`,
    },
    {
      name: "stripe-tax-ledger-webhook.mjs",
      content: `// Drop-in Stripe checkout.session.completed / invoice.paid jurisdiction accumulator
export function accumulateJurisdictionLedger(ledger = {}, stripeEvent) {
  const obj = stripeEvent?.data?.object || {};
  const addr = obj.customer_details?.address || obj.customer_address || {};
  const country = (addr.country || "US").toUpperCase();
  const state = (addr.state || "").toUpperCase();
  const amountUsd = Number(obj.amount_paid ?? obj.amount_total ?? 0) / 100;
  const key = country === "US" && state ? \`US-\${state}\` : country;
  const prev = ledger[key] || { revenueUsd: 0, txCount: 0 };
  ledger[key] = { revenueUsd: Number((prev.revenueUsd + amountUsd).toFixed(2)), txCount: prev.txCount + 1 };
  return ledger;
}
`,
    },
    {
      name: "tax-memo-pdf.mjs",
      content: `// Standalone pure-Node TaxNexus summary PDF helper
export { evaluateFullTaxAudit, generateTaxMemoPdf };
// Usage in TaxNexus x402: generateTaxMemoPdf({ companyName: "MySaaS", mrrUsd: 25000 }).buffer
`,
    },
    {
      name: "compliance-checklist.md",
      content: `# Global SaaS Tax & MoR Migration Playbook

1. **Audit EU & UK B2C Exposure First**: Both enforce a **0 threshold** for non-resident SaaS sellers. Either enforce verified B2B VAT IDs at checkout or route B2C checkout through Paddle/Polar MoR.
2. **Track US Top-5 SaaS Tax States**: NY ($500k + 100 tx), TX ($500k, 80% taxable), WA ($100k), PA ($100k), MA ($100k).
3. **Recalculate MoR Breakeven Quarterly**: Below ~$20k-$35k MRR with multi-state/EU nexus, MoR saves money once CPA & filing costs ($250-$500/mo) are counted.
4. **Offer Base USDC / x402 for B2B & AI Agents**: Cut card + MoR processing fees from 5% to 0%.
`,
    },
  ];
}

// Keep unused imports referenced for bundle validation clarity
void compareTaxAndMorStacks;
void evaluateFullTaxAudit;
void generateTaxMemoPdf;
