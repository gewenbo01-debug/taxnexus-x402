#!/usr/bin/env node
/**
 * TaxNexus x402 CLI & Local stdio MCP Server
 * Usage:
 *   npx -y github:gewenbo01-debug/taxnexus-x402 --stdio
 *   npx -y github:gewenbo01-debug/taxnexus-x402 --nexus 480000 29 saas
 *   npx -y github:gewenbo01-debug/taxnexus-x402 --breakeven 15000 29 4
 *   npx -y github:gewenbo01-debug/taxnexus-x402 --pdf ./taxnexus-memo.pdf 25000
 */

import fs from "node:fs";
import readline from "node:readline";
import { handleMcpRequest } from "../src/mcp.js";
import { compareTaxAndMorStacks, evaluateUsNexus } from "../src/nexusEngine.js";
import { generateTaxMemoPdf } from "../src/pdfEngine.js";

const args = process.argv.slice(2);

if (args.includes("--stdio")) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const req = JSON.parse(trimmed);
      const resp = await handleMcpRequest(req);
      if (req.id !== undefined) process.stdout.write(JSON.stringify(resp) + "\n");
    } catch (err) {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } }) + "\n");
    }
  });
} else if (args[0] === "--nexus") {
  const annualUsRevenueUsd = Number(args[1] || 480000);
  const avgTicketUsd = Number(args[2] || 29);
  const productType = args[3] || "saas";
  const res = evaluateUsNexus({ annualUsRevenueUsd, avgTicketUsd, productType });
  console.log(JSON.stringify({
    jurisdictionsChecked: res.jurisdictionsChecked,
    triggeredCount: res.triggeredCount,
    taxableTriggeredCount: res.taxableTriggeredCount,
    approachingCount: res.approachingCount,
    estimatedAnnualExposureUsd: res.estimatedAnnualExposureUsd,
    priorityStates: res.priorityStates.slice(0, 8),
  }, null, 2));
} else if (args[0] === "--breakeven") {
  const mrrUsd = Number(args[1] || 15000);
  const avgTicketUsd = Number(args[2] || 29);
  const activeTaxRegistrations = Number(args[3] || 4);
  console.log(JSON.stringify(compareTaxAndMorStacks({ mrrUsd, avgTicketUsd, activeTaxRegistrations }), null, 2));
} else if (args[0] === "--pdf") {
  const outPath = args[1] || "./taxnexus-memo.pdf";
  const mrrUsd = Number(args[2] || 25000);
  const pdfRes = generateTaxMemoPdf({ mrrUsd });
  fs.writeFileSync(outPath, pdfRes.buffer);
  console.log(JSON.stringify({ ok: true, outPath, bytes: pdfRes.byteLength, sha256: pdfRes.sha256 }));
} else {
  console.log(`TaxNexus x402 CLI
  --stdio                          Run as stdio MCP server (4 tools)
  --nexus [revUsd] [ticket] [type] Audit 51 US jurisdictions
  --breakeven [mrr] [ticket] [reg] Compare Stripe Tax vs Paddle/Polar/Lemon MoR vs Base USDC
  --pdf [out.pdf] [mrr]            Generate deterministic %PDF-1.4 tax memo`);
}
