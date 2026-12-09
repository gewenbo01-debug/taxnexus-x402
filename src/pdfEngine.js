/**
 * Zero-Dependency Pure-Node PDF 1.4 Tax Nexus & MoR Breakeven Memo Engine.
 * Produces deterministic A4 binary PDF buffers (<5ms, zero Chromium).
 */

import crypto from "node:crypto";
import { evaluateFullTaxAudit } from "./nexusEngine.js";

function sanitizePdfAscii(str) {
  return String(str ?? "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u20AC/g, "EUR ")
    .replace(/\u00A3/g, "GBP ")
    .replace(/\u00A5/g, "JPY ")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .trim();
}

export function generateTaxMemoPdf(rawInput = {}) {
  const audit = evaluateFullTaxAudit(rawInput);
  const cmds = [];

  const textLine = (font, size, x, y, str, rgb = "0.08 0.11 0.16") => {
    cmds.push(`BT /${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x} ${y} Tm (${sanitizePdfAscii(str)}) Tj ET`);
  };
  const rectFill = (x, y, w, h, rgb) => {
    cmds.push(`${rgb} rg ${x} ${y} ${w} ${h} re f`);
  };
  const lineDraw = (x1, y1, x2, y2, rgb = "0.84 0.87 0.91", width = 0.75) => {
    cmds.push(`${width} w ${rgb} RG ${x1} ${y1} m ${x2} ${y2} l S`);
  };

  // Header Banner (A4: 595 x 842)
  rectFill(0, 756, 595, 86, "0.04 0.08 0.14");
  rectFill(0, 752, 595, 4, "0.22 0.74 0.97");
  textLine("F2", 18, 44, 798, "GLOBAL TAX NEXUS & MOR MEMO", "1 1 1");
  textLine("F1", 9.5, 44, 776, "Compiled deterministically by TaxNexus x402 (taxnexus.psyverse.fun)", "0.65 0.75 0.88");
  textLine("F2", 11, 392, 800, `Risk Grade: ${audit.riskGrade}`, "0.20 0.83 0.60");
  textLine("F1", 9.5, 392, 783, `MRR: $${audit.mrrUsd.toLocaleString()} | Seller: ${audit.sellerCountry}`, "0.85 0.90 0.96");
  textLine("F1", 9.5, 392, 769, `Tax Exposure: $${audit.totalAnnualTaxRiskUsd.toLocaleString()}/yr`, "0.98 0.75 0.15");

  // Summary Panels
  rectFill(44, 648, 246, 88, "0.96 0.98 0.99");
  rectFill(305, 648, 246, 88, "0.95 0.99 0.97");
  textLine("F2", 9, 56, 720, "US ECONOMIC NEXUS (51 JURISDICTIONS)", "0.06 0.45 0.65");
  textLine("F2", 10.5, 56, 703, audit.companyName.slice(0, 32));
  textLine("F1", 9, 56, 687, `Triggered States: ${audit.usNexus.triggeredCount} (${audit.usNexus.taxableTriggeredCount} taxable)`, "0.25 0.30 0.38");
  textLine("F1", 9, 56, 672, `Approaching (>=75%): ${audit.usNexus.approachingCount} states`, "0.25 0.30 0.38");
  textLine("F1", 9, 56, 657, `US Tax Risk: $${audit.usNexus.estimatedAnnualExposureUsd.toLocaleString()}/yr`, "0.25 0.30 0.38");

  textLine("F2", 9, 317, 720, "GLOBAL VAT/GST & MOR BREAKEVEN", "0.06 0.55 0.39");
  textLine("F2", 11, 317, 703, `Rec: ${audit.breakeven.recommendedCardStackId || "paddle_mor"}`, "0.05 0.45 0.32");
  textLine("F1", 9, 317, 687, `Global VAT Triggers: ${audit.globalVat.triggeredCount} regions`, "0.20 0.25 0.32");
  textLine("F1", 9, 317, 672, `Stripe vs Paddle Breakeven: $${audit.breakeven.stripeVsPaddleBreakevenMrrUsd.toLocaleString()} MRR`, "0.20 0.25 0.32");
  textLine("F1", 9, 317, 657, `Global VAT Risk: $${audit.globalVat.totalVatExposureUsd.toLocaleString()}/yr`, "0.20 0.25 0.32");

  // Top Triggered / Approaching US States
  rectFill(44, 610, 507, 22, "0.09 0.13 0.20");
  textLine("F2", 9, 54, 617, "TOP US STATE NEXUS & TAXABILITY EXPOSURE", "1 1 1");

  let y = 590;
  const topStates = audit.usNexus.priorityStates.slice(0, 6);
  if (topStates.length === 0) {
    textLine("F1", 9, 52, y, "No US state economic nexus thresholds triggered or >=75% at current revenue.", "0.22 0.28 0.36");
    y -= 22;
  } else {
    for (const st of topStates) {
      textLine("F2", 9, 52, y, `${st.code} (${st.name})`, "0.14 0.19 0.26");
      textLine("F1", 9, 200, y, `${st.status} | $${st.revenueUsd.toLocaleString()} (${st.salesPct}%) | ${st.productTaxable ? "TAXABLE" : "EXEMPT"}`, "0.20 0.26 0.34");
      textLine("F2", 9, 470, y, `$${st.annualTaxExposureUsd.toLocaleString()}/yr`, "0.06 0.45 0.65");
      lineDraw(44, y - 7, 551, y - 7);
      y -= 20;
    }
  }

  // Global VAT/GST Table
  y -= 10;
  rectFill(44, y, 507, 22, "0.09 0.13 0.20");
  textLine("F2", 9, 54, y + 7, "GLOBAL DIGITAL VAT / GST THRESHOLDS", "1 1 1");
  y -= 20;
  for (const j of audit.globalVat.jurisdictions.slice(0, 6)) {
    textLine("F2", 8.8, 52, y, j.jurisdiction.slice(0, 34), "0.14 0.19 0.26");
    textLine("F1", 8.8, 280, y, `${j.ratePct}% | Triggered: ${j.triggered ? "YES" : "NO"}`, "0.20 0.26 0.34");
    textLine("F2", 8.8, 470, y, `$${j.annualVatExposureUsd.toLocaleString()}/yr`, "0.06 0.55 0.39");
    lineDraw(44, y - 6, 551, y - 6);
    y -= 18;
  }

  // Payment Stack Comparison
  y -= 10;
  rectFill(44, y, 507, 22, "0.09 0.13 0.20");
  textLine("F2", 9, 54, y + 7, "PAYMENT & TAX STACK COST COMPARISON (MONTHLY)", "1 1 1");
  y -= 20;
  for (const s of audit.breakeven.stacks) {
    textLine("F2", 8.8, 52, y, s.name.slice(0, 44), "0.14 0.19 0.26");
    textLine("F1", 8.8, 340, y, `Fee+Tax: $${s.totalMonthlyCostUsd}/mo (${s.effectiveTakeRatePct}%)`, "0.20 0.26 0.34");
    textLine("F2", 8.8, 480, y, `Net: $${s.netMonthlyUsd}`, "0.05 0.45 0.32");
    lineDraw(44, y - 6, 551, y - 6);
    y -= 18;
  }

  // Footer
  lineDraw(44, 48, 551, 48, "0.80 0.85 0.90", 0.5);
  textLine("F1", 8, 44, 34, "Informational tax engineering model, not formal CPA/legal advice. Source: https://taxnexus.psyverse.fun", "0.45 0.50 0.58");

  const stream = cmds.join("\n");
  const objects = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  objects.push(
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n"
  );
  objects.push("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n");
  objects.push("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n");
  objects.push(
    `6 0 obj\n<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream\nendobj\n`
  );

  const header = "%PDF-1.4\n";
  const offsets = [0];
  let body = header;
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, "latin1"));
    body += obj;
  }
  const xrefOffset = Buffer.byteLength(body, "latin1");
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  const buffer = Buffer.from(body + xref + trailer, "latin1");
  const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
  const slug = audit.companyName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "saas";

  return {
    filename: `taxnexus-memo-${slug}.pdf`,
    byteLength: buffer.length,
    sha256,
    buffer,
    pdfBase64: buffer.toString("base64"),
    audit,
  };
}
