import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PAY_TO_ADDRESS } from "../src/config.js";
import { compareTaxAndMorStacks, evaluateFullTaxAudit, evaluateGlobalVat, evaluateUsNexus } from "../src/nexusEngine.js";
import { generateTaxMemoPdf } from "../src/pdfEngine.js";
import { routeRequest } from "../src/router.js";
import { buildZipBuffer, getKitManifest, verifyOnChainStablecoinOrder } from "../src/txVerifier.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function requestLocal(server, method, pathUrl, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    const req = http.request(
      { hostname: "127.0.0.1", port: addr.port, path: pathUrl, method, headers },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) });
        });
      }
    );
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

async function run() {
  // 1. US Nexus & Global VAT & Breakeven tests
  const us = evaluateUsNexus({ annualUsRevenueUsd: 900000, avgTicketUsd: 29, productType: "saas", customerMix: "mixed" });
  assert.equal(us.jurisdictionsChecked, 51);
  assert.ok(us.triggeredCount >= 3, "Expected >=3 triggered states at $900k US revenue");
  const ca = us.allStates.find((s) => s.code === "CA");
  assert.equal(ca.productTaxable, false, "California pure SaaS should be exempt");
  const wa = us.allStates.find((s) => s.code === "WA");
  assert.equal(wa.productTaxable, true, "Washington SaaS should be taxable");

  const vatNonEu = evaluateGlobalVat({ sellerCountry: "US", annualNonUsRevenueUsd: 100000, customerMix: "b2c_only" });
  const euRule = vatNonEu.jurisdictions.find((j) => j.code === "EU_OSS_NON_EU");
  assert.equal(euRule.triggered, true, "Non-EU B2C seller triggers EU VAT at €0");

  const vatB2b = evaluateGlobalVat({ sellerCountry: "US", annualNonUsRevenueUsd: 100000, customerMix: "b2b_only" });
  assert.equal(vatB2b.totalVatExposureUsd, 0, "Pure B2B reverse charge avoids B2C VAT");

  const brk = compareTaxAndMorStacks({ mrrUsd: 15000, avgTicketUsd: 29, activeTaxRegistrations: 4 });
  assert.equal(brk.stacks[0].id, "base_usdc_x402");
  assert.ok(brk.stripeVsPaddleBreakevenMrrUsd > 5000, "Breakeven MRR should be positive");

  console.log("PASS: 51-state US nexus, Global VAT €0 trap, and MoR breakeven engine");

  // 2. PDF 1.4 engine
  const pdfRes = generateTaxMemoPdf({ companyName: "Acme Test SaaS", mrrUsd: 35000, avgTicketUsd: 29 });
  assert.ok(pdfRes.buffer.subarray(0, 8).toString("latin1").startsWith("%PDF-1.4"));
  assert.ok(pdfRes.byteLength > 1500);
  console.log("PASS: Pure-Node %PDF-1.4 Tax Memo generator");

  // 3. 5-chain stablecoin verifier + ZIP
  const transferTopic = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
  const paddedTo = "0x" + "0".repeat(24) + PAY_TO_ADDRESS.slice(2).toLowerCase();
  const paddedFrom = "0x" + "0".repeat(24) + "1111111111111111111111111111111111111111";
  const mockFetch = async () => ({
    json: async () => ({
      result: {
        status: "0x1",
        from: "0x1111111111111111111111111111111111111111",
        logs: [
          {
            address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", // Arbitrum USDT
            topics: [transferTopic, paddedFrom, paddedTo],
            data: "0x" + (19_000_000).toString(16).padStart(64, "0"),
          },
        ],
      },
    }),
  });
  const txHash = "0x" + "a".repeat(64);
  const verified = await verifyOnChainStablecoinOrder({ chain: "arbitrum", txHash, minAmountUsd: 19, fetchFn: mockFetch });
  assert.equal(verified.verified, true);
  assert.equal(verified.tokenSymbol, "USDT");
  assert.ok(verified.orderToken.startsWith("TAXNEXUS-ORDER."));

  const manifest = getKitManifest();
  assert.equal(manifest.totalFiles, 9);
  const zip = buildZipBuffer();
  assert.equal(zip.subarray(0, 2).toString("latin1"), "PK");
  console.log("PASS: 5-chain USDC/USDT verifier, HMAC order token & PKZIP");

  // 4. HTTP router + 402-first + HEAD + MCP
  const server = http.createServer((req, res) => routeRequest(req, res));
  await new Promise((r) => server.listen(0, "127.0.0.1", r));

  try {
    const h = await requestLocal(server, "HEAD", "/");
    assert.equal(h.status, 200);
    const sm = await requestLocal(server, "HEAD", "/sitemap.xml");
    assert.equal(sm.status, 200);
    const x402Get = await requestLocal(server, "GET", "/api/nexus-audit");
    assert.equal(x402Get.status, 402);
    assert.ok(x402Get.headers["payment-required"]);
    assert.ok(x402Get.headers["access-control-expose-headers"].includes("PAYMENT-REQUIRED"));

    const x402Post = await requestLocal(server, "POST", "/api/nexus-audit", { "Content-Type": "application/json" }, JSON.stringify({ mrrUsd: 20000 }));
    assert.equal(x402Post.status, 402);

    const kitDl = await requestLocal(server, "GET", verified.downloadUrl);
    assert.equal(kitDl.status, 200);
    assert.equal(kitDl.body.subarray(0, 2).toString("latin1"), "PK");

    const mcpRes = await requestLocal(
      server,
      "POST",
      "/mcp",
      { "Content-Type": "application/json" },
      JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" })
    );
    assert.equal(mcpRes.status, 200);
    const mcpJson = JSON.parse(mcpRes.body.toString("utf8"));
    assert.equal(mcpJson.result.tools.length, 4);
    assert.equal(mcpJson.result.tools[0].annotations.readOnlyHint, true);

    const gRes = await requestLocal(server, "GET", "/guides/stripe-tax-vs-paddle-mor-breakeven-2026");
    assert.equal(gRes.status, 200);
    assert.ok(gRes.body.toString("utf8").includes("FAQPage"));
  } finally {
    server.close();
  }
  console.log("PASS: All HTTP routes, HEAD, dual GET/POST 402, PDF, ZIP & MCP annotations");

  // 5. stdio MCP round-trip
  await new Promise((resolve, reject) => {
    const cli = spawn("node", [path.resolve(__dirname, "../bin/cli.mjs"), "--stdio"], { stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    cli.stdout.on("data", (d) => {
      out += d.toString("utf8");
      if (out.includes('"tools"')) {
        cli.kill();
        const parsed = JSON.parse(out.trim().split("\n").pop());
        assert.equal(parsed.result.tools.length, 4);
        resolve();
      }
    });
    cli.on("error", reject);
    cli.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 9, method: "tools/list" }) + "\n");
  });
  console.log("PASS: stdio MCP round-trip verified");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
