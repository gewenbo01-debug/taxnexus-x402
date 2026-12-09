/**
 * TaxNexus x402 — Deterministic 51-Jurisdiction US Economic Nexus, Global Digital VAT/GST,
 * and Stripe Tax vs. Merchant of Record (Paddle / LemonSqueezy / Polar) vs. Base USDC Breakeven Engine.
 */

export const US_STATE_NEXUS = [
  { code: "AL", name: "Alabama", salesUsd: 250000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt_mostly", avgRatePct: 9.29, notes: "Simplified Sellers Use Tax 8% flat option; custom software exempt, canned/SaaS mixed." },
  { code: "AK", name: "Alaska", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "local_only", avgRatePct: 1.82, notes: "No statewide sales tax; Alaska Remote Seller Sales Tax Commission enforces $100k or 200 tx across local boroughs." },
  { code: "AZ", name: "Arizona", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 8.38, notes: "TPT taxes SaaS as tangible personal property lease/rental." },
  { code: "AR", name: "Arkansas", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "exempt", avgRatePct: 9.45, notes: "Remotely accessed SaaS generally exempt; digital downloads taxable." },
  { code: "CA", name: "California", salesUsd: 500000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 8.85, notes: "Pure SaaS without tangible media transfer is exempt; $500k sales threshold." },
  { code: "CO", name: "Colorado", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "state_exempt_home_rule", avgRatePct: 7.81, notes: "State exempts SaaS, but select home-rule cities (e.g. Denver/Boulder) may tax software." },
  { code: "CT", name: "Connecticut", salesUsd: 100000, txCount: 200, ruleType: "and", saasTaxable: "taxable_b2b_1pct_b2c_635pct", avgRatePct: 6.35, notes: "Requires BOTH $100k AND 200 tx. B2B computer/data services taxed at 1%, B2C digital at 6.35%." },
  { code: "DE", name: "Delaware", salesUsd: null, txCount: null, ruleType: "no_sales_tax", saasTaxable: "exempt", avgRatePct: 0.0, notes: "No state or local sales tax." },
  { code: "DC", name: "District of Columbia", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable", avgRatePct: 6.0, notes: "Digital goods and SaaS taxed at 6.0%." },
  { code: "FL", name: "Florida", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 7.0, notes: "Pure SaaS is generally exempt in Florida; $100k threshold." },
  { code: "GA", name: "Georgia", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "exempt_saas_taxable_downloads", avgRatePct: 7.38, notes: "Prewritten software delivered electronically exempt unless downloaded digital goods (HB 170)." },
  { code: "HI", name: "Hawaii", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable_get", avgRatePct: 4.5, notes: "Hawaii GET (General Excise Tax) applies broadly to SaaS & services." },
  { code: "ID", name: "Idaho", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 6.03, notes: "Remotely accessed cloud SaaS exempt; downloaded software taxable." },
  { code: "IL", name: "Illinois", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt_state_chicago_lease", avgRatePct: 8.86, notes: "State dropped 200-tx threshold (effective 2026); state exempts SaaS, Chicago imposes 9-11% Personal Property Lease Tax." },
  { code: "IN", name: "Indiana", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 7.0, notes: "Dropped 200-tx rule; pure SaaS is generally exempt." },
  { code: "IA", name: "Iowa", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable_b2c_b2b_exempt", avgRatePct: 6.94, notes: "B2C SaaS taxable; commercial/B2B SaaS exempt under Iowa commercial enterprise rule." },
  { code: "KS", name: "Kansas", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 8.65, notes: "Remotely accessed SaaS generally exempt; prewritten downloaded software taxable." },
  { code: "KY", name: "Kentucky", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable", avgRatePct: 6.0, notes: "Prewritten software and digital property taxed at 6%." },
  { code: "LA", name: "Louisiana", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable_2025_expansion", avgRatePct: 9.56, notes: "Dropped 200-tx rule; digital products & SaaS taxed under 2025 digital tax reform." },
  { code: "ME", name: "Maine", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 5.5, notes: "Remotely accessed SaaS generally exempt; digital audio/video/books taxable." },
  { code: "MD", name: "Maryland", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable_b2b_3pct_b2c_6pct", avgRatePct: 6.0, notes: "SaaS & digital products taxed (B2C 6%, commercial IT/SaaS rules expanded)." },
  { code: "MA", name: "Massachusetts", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 6.25, notes: "SaaS is explicitly taxable at 6.25%." },
  { code: "MI", name: "Michigan", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "exempt", avgRatePct: 6.0, notes: "Pure cloud SaaS generally exempt unless downloaded client component is transferred." },
  { code: "MN", name: "Minnesota", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "exempt", avgRatePct: 8.04, notes: "Remotely accessed SaaS exempt; prewritten downloaded software taxable." },
  { code: "MS", name: "Mississippi", salesUsd: 250000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable_7pct", avgRatePct: 7.07, notes: "Computer software & SaaS treated as taxable; $250k sales threshold." },
  { code: "MO", name: "Missouri", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 8.39, notes: "Remotely accessed SaaS generally exempt." },
  { code: "MT", name: "Montana", salesUsd: null, txCount: null, ruleType: "no_sales_tax", saasTaxable: "exempt", avgRatePct: 0.0, notes: "No statewide general sales tax." },
  { code: "NE", name: "Nebraska", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "exempt", avgRatePct: 6.97, notes: "Prewritten downloaded software taxable; pure SaaS generally exempt." },
  { code: "NV", name: "Nevada", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "exempt", avgRatePct: 8.24, notes: "Remotely accessed SaaS generally exempt." },
  { code: "NH", name: "New Hampshire", salesUsd: null, txCount: null, ruleType: "no_sales_tax", saasTaxable: "exempt", avgRatePct: 0.0, notes: "No statewide general sales tax." },
  { code: "NJ", name: "New Jersey", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable_b2c_b2b_exempt", avgRatePct: 6.625, notes: "B2C SaaS taxable; B2B SaaS exempt if used directly and exclusively in business." },
  { code: "NM", name: "New Mexico", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable_grt", avgRatePct: 7.62, notes: "Gross Receipts Tax applies broadly to SaaS & services." },
  { code: "NY", name: "New York", salesUsd: 500000, txCount: 100, ruleType: "and", saasTaxable: "taxable", avgRatePct: 8.53, notes: "Requires BOTH $500k AND 100 transactions. NY strictly taxes prewritten SaaS at 8%+." },
  { code: "NC", name: "North Carolina", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 7.0, notes: "Dropped 200-tx threshold; pure cloud SaaS generally exempt." },
  { code: "ND", name: "North Dakota", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 7.04, notes: "Remotely accessed SaaS generally exempt." },
  { code: "OH", name: "Ohio", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable_b2b_mostly", avgRatePct: 7.24, notes: "Electronic information services / ADP for business use taxable; B2C SaaS exempt." },
  { code: "OK", name: "Oklahoma", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 8.99, notes: "Remotely accessed SaaS generally exempt." },
  { code: "OR", name: "Oregon", salesUsd: null, txCount: null, ruleType: "no_sales_tax", saasTaxable: "exempt", avgRatePct: 0.0, notes: "No general sales tax." },
  { code: "PA", name: "Pennsylvania", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 6.34, notes: "Canned software & SaaS accessed in PA taxed at 6% (7% Allegheny / 8% Philadelphia)." },
  { code: "RI", name: "Rhode Island", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable", avgRatePct: 7.0, notes: "Vendor-hosted prewritten software (SaaS) explicitly taxable at 7%." },
  { code: "SC", name: "South Carolina", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 7.5, notes: "Application Service Provider / SaaS access taxed as communications." },
  { code: "SD", name: "South Dakota", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 6.11, notes: "Dropped 200-tx rule; electronic services & SaaS taxable." },
  { code: "TN", name: "Tennessee", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 9.55, notes: "Remotely accessed computer software explicitly taxable." },
  { code: "TX", name: "Texas", salesUsd: 500000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable_80pct", avgRatePct: 8.2, notes: "SaaS taxed as data processing (20% exemption -> 80% of price taxed); $500k threshold." },
  { code: "UT", name: "Utah", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 7.25, notes: "Dropped 200-tx rule; remotely accessed software taxable." },
  { code: "VT", name: "Vermont", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable_2024_repeal", avgRatePct: 6.36, notes: "Vermont repealed the cloud SaaS exemption (Act 141), making SaaS taxable at 6%." },
  { code: "VA", name: "Virginia", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "exempt", avgRatePct: 5.77, notes: "Pure SaaS without tangible medium generally exempt." },
  { code: "WA", name: "Washington", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "taxable", avgRatePct: 9.38, notes: "Remote access software (SaaS) taxable under retail sales + B&O tax." },
  { code: "WV", name: "West Virginia", salesUsd: 100000, txCount: 200, ruleType: "or", saasTaxable: "taxable", avgRatePct: 6.57, notes: "Electronic data processing & SaaS generally taxable unless custom." },
  { code: "WI", name: "Wisconsin", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt_saas_taxable_downloads", avgRatePct: 5.7, notes: "Dropped 200-tx rule; true SaaS exempt while downloaded prewritten software is taxable." },
  { code: "WY", name: "Wyoming", salesUsd: 100000, txCount: null, ruleType: "sales_only", saasTaxable: "exempt", avgRatePct: 5.44, notes: "Dropped 200-tx rule; pure SaaS generally exempt." },
];

// GDP/SaaS-buyer share weights for top states + proportional remainder
const SAAS_STATE_WEIGHTS = {
  CA: 0.145, TX: 0.092, NY: 0.082, FL: 0.066, WA: 0.044, IL: 0.041,
  MA: 0.039, PA: 0.036, NJ: 0.034, VA: 0.032, GA: 0.031, NC: 0.030,
  CO: 0.028, OH: 0.027, MI: 0.025, AZ: 0.024, MN: 0.021, TN: 0.020,
  MD: 0.020, UT: 0.017, IN: 0.016, WI: 0.015, OR: 0.015, CT: 0.014,
};

export const GLOBAL_VAT_RULES = [
  {
    code: "EU_OSS_NON_EU",
    jurisdiction: "European Union (Non-EU Seller · Non-Union OSS)",
    currency: "EUR",
    thresholdLocal: 0,
    thresholdUsdApprox: 0,
    ratePct: 21.6,
    b2bReverseCharge: true,
    note: "CRITICAL TRAP: The €10,000 OSS threshold applies ONLY to EU-established sellers. Non-EU SaaS/digital sellers owe VAT from €0 on B2C sales unless B2B VAT-ID Reverse Charge or an MoR applies.",
  },
  {
    code: "UK",
    jurisdiction: "United Kingdom (HMRC)",
    currency: "GBP",
    thresholdLocal: 0,
    thresholdUsdApprox: 0,
    ratePct: 20.0,
    b2bReverseCharge: true,
    note: "£0 registration threshold for non-UK businesses supplying B2C digital services to UK consumers; B2B exempt via Reverse Charge with UK VAT number.",
  },
  {
    code: "AU",
    jurisdiction: "Australia (ATO Simplified GST)",
    currency: "AUD",
    thresholdLocal: 75000,
    thresholdUsdApprox: 49500,
    ratePct: 10.0,
    b2bReverseCharge: true,
    note: "AUD $75,000 rolling 12-month Australian B2C digital sales triggers 10% GST registration.",
  },
  {
    code: "CA",
    jurisdiction: "Canada (CRA Federal GST/HST + Provincial)",
    currency: "CAD",
    thresholdLocal: 30000,
    thresholdUsdApprox: 22000,
    ratePct: 11.0,
    b2bReverseCharge: true,
    note: "CAD $30,000 over 12 months triggers federal GST/HST (5%-15%); BC/QC/SK/MB have separate PST/QST thresholds.",
  },
  {
    code: "JP",
    jurisdiction: "Japan (NTA JCT)",
    currency: "JPY",
    thresholdLocal: 10000000,
    thresholdUsdApprox: 66000,
    ratePct: 10.0,
    b2bReverseCharge: true,
    note: "¥10M taxable sales in base period triggers 10% Japanese Consumption Tax on B2C digital services.",
  },
  {
    code: "SG",
    jurisdiction: "Singapore (IRAS OVR)",
    currency: "SGD",
    thresholdLocal: 100000,
    thresholdUsdApprox: 74000,
    ratePct: 9.0,
    b2bReverseCharge: true,
    note: "Dual test: >SGD $1M global turnover AND >SGD $100k B2C Singapore digital supplies triggers 9% GST.",
  },
  {
    code: "CH",
    jurisdiction: "Switzerland (FTA)",
    currency: "CHF",
    thresholdLocal: 100000,
    thresholdUsdApprox: 112000,
    ratePct: 8.1,
    b2bReverseCharge: false,
    note: "CHF 100,000 GLOBAL taxable turnover (if making even CHF 1 of Swiss supplies) triggers 8.1% Swiss VAT.",
  },
  {
    code: "IN",
    jurisdiction: "India (GST OIDAR)",
    currency: "INR",
    thresholdLocal: 0,
    thresholdUsdApprox: 0,
    ratePct: 18.0,
    b2bReverseCharge: true,
    note: "₹0 threshold for non-resident B2C digital/SaaS (OIDAR) providers selling to unregistered Indian consumers (18% IGST).",
  },
  {
    code: "NO",
    jurisdiction: "Norway (VOEC)",
    currency: "NOK",
    thresholdLocal: 50000,
    thresholdUsdApprox: 4700,
    ratePct: 25.0,
    b2bReverseCharge: true,
    note: "Low NOK 50,000 (~$4,700) 12-month threshold triggers 25% Norwegian VAT.",
  },
];

function isTaxableForProduct(state, productType, customerMix) {
  if (state.ruleType === "no_sales_tax") return false;
  const flag = state.saasTaxable;
  if (productType === "digital_download") {
    return flag !== "exempt" || state.code !== "DE";
  }
  if (flag === "exempt" || flag === "local_only") return false;
  if (flag === "exempt_saas_taxable_downloads") return productType === "digital_download";
  if (flag === "taxable_b2c_b2b_exempt") return customerMix !== "b2b_only";
  if (flag === "taxable_b2b_mostly") return customerMix !== "b2c_only";
  return true;
}

function buildStateDistribution(annualUsRevenueUsd, totalUsTxCount, customMap = null) {
  if (customMap && typeof customMap === "object" && Object.keys(customMap).length > 0) {
    const out = {};
    const totalCustom = Object.values(customMap).reduce((a, b) => a + Number(b || 0), 0) || 1;
    for (const s of US_STATE_NEXUS) {
      const rev = Number(customMap[s.code] || 0);
      const tx = Math.round((rev / totalCustom) * totalUsTxCount);
      out[s.code] = { revenueUsd: Math.round(rev), txCount: tx };
    }
    return out;
  }
  const assignedWeight = Object.values(SAAS_STATE_WEIGHTS).reduce((a, b) => a + b, 0);
  const unassignedCount = US_STATE_NEXUS.length - Object.keys(SAAS_STATE_WEIGHTS).length;
  const remWeight = (1 - assignedWeight) / Math.max(1, unassignedCount);

  const out = {};
  for (const s of US_STATE_NEXUS) {
    const w = SAAS_STATE_WEIGHTS[s.code] ?? remWeight;
    out[s.code] = {
      revenueUsd: Math.round(annualUsRevenueUsd * w),
      txCount: Math.round(totalUsTxCount * w),
    };
  }
  return out;
}

export function evaluateUsNexus(input = {}) {
  const annualUsRevenueUsd = Math.max(0, Number(input.annualUsRevenueUsd ?? input.annualRevenueUsd ?? 480000));
  const avgTicketUsd = Math.max(1, Number(input.avgTicketUsd ?? 29));
  const totalUsTxCount = Math.max(
    1,
    Number(input.totalUsTxCount ?? Math.round(annualUsRevenueUsd / avgTicketUsd))
  );
  const productType = ["saas", "digital_download", "api_usage"].includes(input.productType)
    ? input.productType
    : "saas";
  const customerMix = ["b2c_only", "b2b_only", "mixed"].includes(input.customerMix)
    ? input.customerMix
    : "mixed";

  let customMap = null;
  if (typeof input.stateRevenueMap === "string" && input.stateRevenueMap.trim()) {
    customMap = {};
    for (const pair of input.stateRevenueMap.split(",")) {
      const [k, v] = pair.split(":").map((x) => x.trim());
      if (k && v && Number.isFinite(Number(v))) customMap[k.toUpperCase()] = Number(v);
    }
  } else if (input.stateRevenueMap && typeof input.stateRevenueMap === "object") {
    customMap = input.stateRevenueMap;
  }

  const dist = buildStateDistribution(annualUsRevenueUsd, totalUsTxCount, customMap);
  const results = [];
  let triggeredCount = 0;
  let approachingCount = 0;
  let taxableTriggeredCount = 0;
  let estimatedAnnualExposureUsd = 0;

  for (const s of US_STATE_NEXUS) {
    const { revenueUsd, txCount } = dist[s.code];
    let status = "SAFE";
    let salesPct = 0;
    let txPct = 0;

    if (s.ruleType === "no_sales_tax") {
      status = "NO_SALES_TAX";
    } else {
      salesPct = s.salesUsd ? Math.round((revenueUsd / s.salesUsd) * 100) : 0;
      txPct = s.txCount ? Math.round((txCount / s.txCount) * 100) : 0;
      const salesHit = s.salesUsd !== null && revenueUsd >= s.salesUsd;
      const txHit = s.txCount !== null && txCount >= s.txCount;

      if (s.ruleType === "sales_only" && salesHit) status = "TRIGGERED";
      else if (s.ruleType === "or" && (salesHit || txHit)) status = "TRIGGERED";
      else if (s.ruleType === "and" && salesHit && txHit) status = "TRIGGERED";
      else if (
        (s.ruleType === "sales_only" && salesPct >= 75) ||
        (s.ruleType === "or" && (salesPct >= 75 || txPct >= 75)) ||
        (s.ruleType === "and" && salesPct >= 75 && txPct >= 75)
      ) {
        status = "APPROACHING";
      }
    }

    const taxable = isTaxableForProduct(s, productType, customerMix);
    const effectiveTaxFactor = s.saasTaxable === "taxable_80pct" ? 0.8 : 1.0;
    const annualRiskUsd =
      status === "TRIGGERED" && taxable
        ? Math.round(revenueUsd * (s.avgRatePct / 100) * effectiveTaxFactor)
        : 0;

    if (status === "TRIGGERED") {
      triggeredCount++;
      if (taxable) taxableTriggeredCount++;
    } else if (status === "APPROACHING") {
      approachingCount++;
    }
    estimatedAnnualExposureUsd += annualRiskUsd;

    results.push({
      code: s.code,
      name: s.name,
      revenueUsd,
      txCount,
      thresholdSalesUsd: s.salesUsd,
      thresholdTxCount: s.txCount,
      ruleType: s.ruleType,
      salesPct,
      txPct,
      status,
      productTaxable: taxable,
      avgRatePct: s.avgRatePct,
      annualTaxExposureUsd: annualRiskUsd,
      notes: s.notes,
    });
  }

  const priorityStates = results
    .filter((r) => r.status === "TRIGGERED" || r.status === "APPROACHING")
    .sort((a, b) => b.annualTaxExposureUsd - a.annualTaxExposureUsd || b.salesPct - a.salesPct);

  return {
    jurisdictionsChecked: results.length,
    annualUsRevenueUsd,
    avgTicketUsd,
    totalUsTxCount,
    productType,
    customerMix,
    triggeredCount,
    taxableTriggeredCount,
    approachingCount,
    estimatedAnnualExposureUsd,
    priorityStates: priorityStates.slice(0, 15),
    allStates: results,
  };
}

export function evaluateGlobalVat(input = {}) {
  const sellerCountry = String(input.sellerCountry || "US").toUpperCase();
  const annualNonUsRevenueUsd = Math.max(0, Number(input.annualNonUsRevenueUsd ?? 120000));
  const customerMix = ["b2c_only", "b2b_only", "mixed"].includes(input.customerMix)
    ? input.customerMix
    : "mixed";
  const b2cShare = customerMix === "b2b_only" ? 0 : customerMix === "b2c_only" ? 1 : 0.45;

  // Approximate SaaS regional split of non-US revenue
  const regionalShare = {
    EU_OSS_NON_EU: 0.34,
    UK: 0.18,
    CA: 0.14,
    AU: 0.10,
    JP: 0.08,
    SG: 0.05,
    CH: 0.04,
    IN: 0.05,
    NO: 0.02,
  };

  const jurisdictions = GLOBAL_VAT_RULES.map((r) => {
    const estLocalRevUsd = Math.round(annualNonUsRevenueUsd * (regionalShare[r.code] || 0.05));
    const estB2cRevUsd = Math.round(estLocalRevUsd * b2cShare);
    const effectiveThresholdUsd =
      r.code === "EU_OSS_NON_EU" && isEuCountry(sellerCountry) ? 10800 : r.thresholdUsdApprox;

    let triggered = false;
    if (r.code === "CH") {
      triggered = annualNonUsRevenueUsd >= r.thresholdUsdApprox && estLocalRevUsd > 0;
    } else if (effectiveThresholdUsd === 0) {
      triggered = estB2cRevUsd > 0 || (customerMix !== "b2b_only" && estLocalRevUsd > 0);
    } else {
      triggered = estB2cRevUsd >= effectiveThresholdUsd;
    }

    const vatExposureUsd = triggered ? Math.round(estB2cRevUsd * (r.ratePct / 100)) : 0;
    return {
      code: r.code,
      jurisdiction: r.jurisdiction,
      sellerCountry,
      estRegionalRevenueUsd: estLocalRevUsd,
      estB2cRevenueUsd: estB2cRevUsd,
      thresholdLocal: r.thresholdLocal,
      currency: r.currency,
      effectiveThresholdUsd,
      ratePct: r.ratePct,
      triggered,
      b2bReverseChargeShield: r.b2bReverseCharge && customerMix === "b2b_only",
      annualVatExposureUsd: vatExposureUsd,
      note: r.note,
    };
  });

  const triggeredCount = jurisdictions.filter((j) => j.triggered).length;
  const totalVatExposureUsd = jurisdictions.reduce((a, j) => a + j.annualVatExposureUsd, 0);

  return {
    sellerCountry,
    annualNonUsRevenueUsd,
    customerMix,
    triggeredCount,
    totalVatExposureUsd,
    jurisdictions,
  };
}

function isEuCountry(code) {
  const eu = new Set([
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
    "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  ]);
  return eu.has(String(code || "").toUpperCase());
}

export function compareTaxAndMorStacks(input = {}) {
  const mrrUsd = Math.max(100, Number(input.mrrUsd ?? 12000));
  const avgTicketUsd = Math.max(1, Number(input.avgTicketUsd ?? 29));
  const intlShare = Math.min(1, Math.max(0, Number(input.intlShare ?? 0.35)));
  const activeTaxRegistrations = Math.max(0, Number(input.activeTaxRegistrations ?? 4));
  const txCount = Math.max(1, Math.round(mrrUsd / avgTicketUsd));

  // Monthly compliance filing cost for DIY Stripe + Tax (registrations + returns amortized monthly)
  const diyComplianceOverheadMonthlyUsd =
    activeTaxRegistrations > 0 ? Math.round(99 + activeTaxRegistrations * 45) : 0;

  // 1. Stripe + Stripe Tax + Filing
  const stripeCardFee = mrrUsd * 0.029 + txCount * 0.3 + mrrUsd * intlShare * 0.015;
  const stripeTaxFee = mrrUsd * 0.005;
  const stripeTotalCost = stripeCardFee + stripeTaxFee + diyComplianceOverheadMonthlyUsd;

  // 2. Paddle MoR (5% + $0.50, handles all sales tax & VAT)
  const paddleCost = mrrUsd * 0.05 + txCount * 0.5;

  // 3. LemonSqueezy MoR (5% + $0.50 + 1.5% intl)
  const lemonCost = mrrUsd * 0.05 + txCount * 0.5 + mrrUsd * intlShare * 0.015;

  // 4. Polar.sh MoR (4% + $0.40 + 1.5% intl)
  const polarCost = mrrUsd * 0.04 + txCount * 0.4 + mrrUsd * intlShare * 0.015;

  // 5. Base USDC / x402 Direct (0% platform cut, self-custody)
  const usdcCost = 0;

  const stacks = [
    {
      id: "base_usdc_x402",
      name: "Base USDC / x402 Direct (B2B & Agent Settlement)",
      processingAndTaxFeesUsd: 0,
      complianceOverheadUsd: 0,
      totalMonthlyCostUsd: 0,
      netMonthlyUsd: Math.round(mrrUsd),
      effectiveTakeRatePct: 0,
      handlesGlobalTaxRemittance: false,
      note: "0% platform cut; pair with B2B VAT/EIN invoice exemption.",
    },
    {
      id: "polar_mor",
      name: "Polar.sh (Developer MoR · 4% + $0.40)",
      processingAndTaxFeesUsd: Math.round(polarCost),
      complianceOverheadUsd: 0,
      totalMonthlyCostUsd: Math.round(polarCost),
      netMonthlyUsd: Math.round(mrrUsd - polarCost),
      effectiveTakeRatePct: Number(((polarCost / mrrUsd) * 100).toFixed(2)),
      handlesGlobalTaxRemittance: true,
      note: "Acts as Merchant of Record for global VAT/US sales tax.",
    },
    {
      id: "paddle_mor",
      name: "Paddle (B2B SaaS MoR · 5% + $0.50)",
      processingAndTaxFeesUsd: Math.round(paddleCost),
      complianceOverheadUsd: 0,
      totalMonthlyCostUsd: Math.round(paddleCost),
      netMonthlyUsd: Math.round(mrrUsd - paddleCost),
      effectiveTakeRatePct: Number(((paddleCost / mrrUsd) * 100).toFixed(2)),
      handlesGlobalTaxRemittance: true,
      note: "Absorbs EU/UK/AU/US state sales tax registration and filings.",
    },
    {
      id: "stripe_plus_tax",
      name: "Stripe + Stripe Tax + Filing",
      processingAndTaxFeesUsd: Math.round(stripeCardFee + stripeTaxFee),
      complianceOverheadUsd: diyComplianceOverheadMonthlyUsd,
      totalMonthlyCostUsd: Math.round(stripeTotalCost),
      netMonthlyUsd: Math.round(mrrUsd - stripeTotalCost),
      effectiveTakeRatePct: Number(((stripeTotalCost / mrrUsd) * 100).toFixed(2)),
      handlesGlobalTaxRemittance: false,
      note: `Includes $${diyComplianceOverheadMonthlyUsd}/mo amortized registration/filing overhead for ${activeTaxRegistrations} jurisdictions.`,
    },
    {
      id: "lemonsqueezy_mor",
      name: "LemonSqueezy (MoR · 5% + $0.50 + 1.5% intl)",
      processingAndTaxFeesUsd: Math.round(lemonCost),
      complianceOverheadUsd: 0,
      totalMonthlyCostUsd: Math.round(lemonCost),
      netMonthlyUsd: Math.round(mrrUsd - lemonCost),
      effectiveTakeRatePct: Number(((lemonCost / mrrUsd) * 100).toFixed(2)),
      handlesGlobalTaxRemittance: true,
      note: "Zero filing overhead; 1.5% international surcharge makes it costlier at scale.",
    },
  ].sort((a, b) => a.totalMonthlyCostUsd - b.totalMonthlyCostUsd);

  // Compute exact MRR where Stripe + Tax + DIY filing equals Paddle MoR
  // Paddle rate ~ 0.05 + 0.50/ticket; Stripe rate ~ 0.034 + 0.015*intl + 0.30/ticket
  const paddlePerDollar = 0.05 + 0.5 / avgTicketUsd;
  const stripePerDollar = 0.029 + 0.005 + 0.015 * intlShare + 0.3 / avgTicketUsd;
  const spreadPerDollar = paddlePerDollar - stripePerDollar;
  const stripeVsPaddleBreakevenMrrUsd =
    spreadPerDollar > 0 && diyComplianceOverheadMonthlyUsd > 0
      ? Math.round(diyComplianceOverheadMonthlyUsd / spreadPerDollar)
      : 0;

  const recommendedCardStack =
    mrrUsd < stripeVsPaddleBreakevenMrrUsd || activeTaxRegistrations >= 2
      ? stacks.find((s) => s.id === "polar_mor" || s.id === "paddle_mor")
      : stacks.find((s) => s.id === "stripe_plus_tax");

  return {
    mrrUsd,
    avgTicketUsd,
    txCount,
    intlShare,
    activeTaxRegistrations,
    diyComplianceOverheadMonthlyUsd,
    stripeVsPaddleBreakevenMrrUsd,
    recommendedCardStackId: recommendedCardStack?.id,
    annualSavingsVsWorstUsd: Math.max(0, (stacks[stacks.length - 1].totalMonthlyCostUsd - stacks[1].totalMonthlyCostUsd) * 12),
    stacks,
  };
}

export function evaluateFullTaxAudit(input = {}) {
  const mrrUsd = Math.max(100, Number(input.mrrUsd ?? 25000));
  const intlShare = Math.min(0.95, Math.max(0, Number(input.intlShare ?? 0.35)));
  const annualTotal = mrrUsd * 12;
  const annualUsRevenueUsd = Number(input.annualUsRevenueUsd ?? Math.round(annualTotal * (1 - intlShare)));
  const annualNonUsRevenueUsd = Number(input.annualNonUsRevenueUsd ?? Math.round(annualTotal * intlShare));

  const usNexus = evaluateUsNexus({ ...input, annualUsRevenueUsd });
  const globalVat = evaluateGlobalVat({ ...input, annualNonUsRevenueUsd });
  const activeRegistrations = Math.max(
    1,
    usNexus.taxableTriggeredCount + globalVat.triggeredCount
  );
  const breakeven = compareTaxAndMorStacks({
    ...input,
    mrrUsd,
    intlShare,
    activeTaxRegistrations: activeRegistrations,
  });

  const totalAnnualTaxRiskUsd =
    usNexus.estimatedAnnualExposureUsd + globalVat.totalVatExposureUsd;

  let riskGrade = "A";
  if (totalAnnualTaxRiskUsd >= 15000 || usNexus.taxableTriggeredCount >= 4) riskGrade = "D";
  else if (totalAnnualTaxRiskUsd >= 5000 || usNexus.taxableTriggeredCount >= 2 || globalVat.triggeredCount >= 3) riskGrade = "C";
  else if (totalAnnualTaxRiskUsd > 0 || globalVat.triggeredCount >= 1) riskGrade = "B";

  return {
    companyName: String(input.companyName || "Acme SaaS Inc.").slice(0, 80),
    sellerCountry: globalVat.sellerCountry,
    productType: usNexus.productType,
    customerMix: usNexus.customerMix,
    mrrUsd,
    annualTotalRevenueUsd: annualTotal,
    riskGrade,
    totalAnnualTaxRiskUsd,
    usNexus,
    globalVat,
    breakeven,
  };
}
