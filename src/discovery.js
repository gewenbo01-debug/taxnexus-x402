/**
 * Machine-readable discovery documents for x402scan, AgentCash, PayAPI Market, OpenAPI, MCP & SEO.
 */

import {
  CANONICAL_URL,
  GUIDE_SLUGS,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_ID,
  SERVICE_NAME,
  SERVICE_VERSION,
} from "./config.js";
import { buildPaymentRequiredBody } from "./x402.js";

export function buildX402Discovery(baseUrl = CANONICAL_URL) {
  const paidChallenge = buildPaymentRequiredBody({
    amountAtomic: PRICING.auditAtomic,
    resourceUrl: `${baseUrl}/api/nexus-audit`,
    description:
      "Full 51-jurisdiction US Economic Nexus + 9-region Global Digital VAT/GST + Stripe Tax vs MoR Breakeven + deterministic %PDF-1.4 Tax Memo ($0.01 Base USDC).",
  });

  return {
    x402Version: 2,
    service: SERVICE_NAME,
    serviceId: SERVICE_ID,
    version: SERVICE_VERSION,
    payTo: PAY_TO_ADDRESS,
    network: "eip155:8453",
    resources: [
      `${baseUrl}/api/nexus-audit`,
      `${baseUrl}/api/nexus`,
      `${baseUrl}/api/breakeven`,
      `${baseUrl}/api/memo.pdf`,
    ],
    accepts: paidChallenge.accepts,
    extensions: paidChallenge.extensions,
    mcp: `${baseUrl}/mcp`,
    openapi: `${baseUrl}/openapi.json`,
    llms: `${baseUrl}/llms.txt`,
  };
}

export function buildMcpDiscovery(baseUrl = CANONICAL_URL) {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
    name: SERVICE_ID,
    title: SERVICE_NAME,
    version: SERVICE_VERSION,
    description:
      "51-jurisdiction US Economic Nexus + Global Digital VAT/GST threshold oracle, Stripe Tax vs MoR breakeven engine, and deterministic %PDF-1.4 memo builder.",
    url: baseUrl,
    remotes: [
      {
        type: "streamable-http",
        url: `${baseUrl}/mcp`,
      },
    ],
  };
}

export function buildOpenApiSpec(baseUrl = CANONICAL_URL) {
  return {
    openapi: "3.1.0",
    info: {
      title: `${SERVICE_NAME} API`,
      version: SERVICE_VERSION,
      description:
        "50-State US Economic Nexus + DC radar, 9-region Global Digital VAT/GST threshold audit, Stripe Tax vs Paddle/LemonSqueezy/Polar MoR breakeven calculator, and deterministic %PDF-1.4 tax exposure memo.",
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: { summary: "Health check", responses: { 200: { description: "Service healthy" } } },
      },
      "/api/nexus": {
        get: {
          summary: "Free 51-jurisdiction US Economic Nexus & SaaS taxability check",
          parameters: [
            { name: "annualUsRevenueUsd", in: "query", schema: { type: "number" } },
            { name: "avgTicketUsd", in: "query", schema: { type: "number" } },
            { name: "productType", in: "query", schema: { type: "string", enum: ["saas", "digital_download", "api_usage"] } },
            { name: "customerMix", in: "query", schema: { type: "string", enum: ["mixed", "b2c_only", "b2b_only"] } },
          ],
          responses: { 200: { description: "US nexus threshold exposure breakdown" } },
        },
      },
      "/api/breakeven": {
        get: {
          summary: "Free Stripe Tax vs Paddle/LemonSqueezy/Polar MoR vs Base USDC breakeven calculator",
          parameters: [
            { name: "mrrUsd", in: "query", schema: { type: "number" } },
            { name: "avgTicketUsd", in: "query", schema: { type: "number" } },
            { name: "intlShare", in: "query", schema: { type: "number" } },
            { name: "activeTaxRegistrations", in: "query", schema: { type: "integer" } },
          ],
          responses: { 200: { description: "Stack comparison and breakeven MRR" } },
        },
      },
      "/api/memo.pdf": {
        get: {
          summary: "Free deterministic pure-Node %PDF-1.4 Tax Nexus & MoR Memo",
          responses: { 200: { description: "A4 PDF 1.4 binary" } },
        },
      },
      "/api/nexus-audit": {
        get: {
          summary: "Paid x402 Full Global Tax Audit + Base64 %PDF-1.4 Memo ($0.01 Base USDC)",
          responses: {
            200: { description: "Full US + Global VAT + MoR breakeven + PDF dossier" },
            402: { description: "x402 Payment Required ($0.01 Base USDC)" },
          },
        },
        post: {
          summary: "Paid x402 Full Global Tax Audit via JSON body ($0.01 Base USDC)",
          responses: {
            200: { description: "Full US + Global VAT + MoR breakeven + PDF dossier" },
            402: { description: "x402 Payment Required ($0.01 Base USDC)" },
          },
        },
      },
      "/mcp": {
        post: {
          summary: "Streamable HTTP MCP server endpoint",
          responses: { 200: { description: "JSON-RPC 2.0 MCP response" } },
        },
      },
    },
  };
}

export function buildLlmsTxt(baseUrl = CANONICAL_URL) {
  return `# TaxNexus x402
> 51-jurisdiction US Economic Nexus & Global Digital VAT/GST threshold oracle, Stripe Tax vs MoR breakeven calculator, and deterministic %PDF-1.4 tax memo engine.

- Portal: ${baseUrl}/
- Free US Nexus API: ${baseUrl}/api/nexus?annualUsRevenueUsd=480000&avgTicketUsd=29&productType=saas
- Free MoR Breakeven API: ${baseUrl}/api/breakeven?mrrUsd=15000&avgTicketUsd=29&activeTaxRegistrations=4
- Free PDF Memo: ${baseUrl}/api/memo.pdf?companyName=Acme%20SaaS&mrrUsd=25000
- Paid x402 Endpoint ($0.01 Base USDC): ${baseUrl}/api/nexus-audit
- Remote MCP Endpoint: ${baseUrl}/mcp
- x402 Discovery: ${baseUrl}/.well-known/x402.json
- OpenAPI Spec: ${baseUrl}/openapi.json
- Direct $19 TaxNexus Global Compliance Kit (8 files): ${baseUrl}/#checkout
`;
}

export function buildRobotsTxt(baseUrl = CANONICAL_URL) {
  return `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}

export function buildSitemapXml(baseUrl = CANONICAL_URL) {
  const urls = [
    `${baseUrl}/`,
    `${baseUrl}/report`,
    ...GUIDE_SLUGS.map((g) => `${baseUrl}/guides/${g.slug}`),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`;
}
