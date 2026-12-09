/**
 * Streamable HTTP + stdio MCP Server for TaxNexus x402 (4 read-only annotated tools).
 */

import { SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";
import { compareTaxAndMorStacks, evaluateFullTaxAudit, evaluateGlobalVat, evaluateUsNexus } from "./nexusEngine.js";

const READONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

export const MCP_TOOLS = [
  {
    name: "evaluate_us_nexus",
    description:
      "Evaluate economic nexus thresholds ($100k/$250k/$500k and 200-tx rules) and SaaS/digital taxability across all 50 US states + DC.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        annualUsRevenueUsd: { type: "number", description: "Annual US revenue in USD (default 480000)" },
        avgTicketUsd: { type: "number", description: "Average transaction ticket in USD (default 29)" },
        productType: { type: "string", enum: ["saas", "digital_download", "api_usage"] },
        customerMix: { type: "string", enum: ["mixed", "b2c_only", "b2b_only"] },
        stateRevenueMap: { type: "string", description: "Optional overrides like 'CA:150000,NY:510000,WA:110000'" },
      },
    },
  },
  {
    name: "evaluate_global_vat",
    description:
      "Evaluate international digital VAT/GST registration thresholds including EU Non-Union OSS (€0 trap), UK (£0), AU, CA, JP, SG, CH, IN OIDAR, and NO.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        sellerCountry: { type: "string", description: "ISO2 seller country (e.g. US, GB, DE, SG)" },
        annualNonUsRevenueUsd: { type: "number", description: "Annual non-US revenue in USD (default 120000)" },
        customerMix: { type: "string", enum: ["mixed", "b2c_only", "b2b_only"] },
      },
    },
  },
  {
    name: "compare_stripe_tax_vs_mor",
    description:
      "Compute exact monthly cost, net take-home, and MRR breakeven comparing Stripe + Stripe Tax + filing vs Paddle MoR, LemonSqueezy MoR, Polar MoR, and Base USDC.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        mrrUsd: { type: "number", description: "Monthly recurring revenue in USD (default 15000)" },
        avgTicketUsd: { type: "number", description: "Average checkout ticket in USD (default 29)" },
        intlShare: { type: "number", description: "International share 0..1 (default 0.35)" },
        activeTaxRegistrations: { type: "integer", description: "Number of active state/country registrations (default 4)" },
      },
    },
  },
  {
    name: "generate_tax_memo_summary",
    description:
      "Compile a full 51-US + 9-global tax exposure dossier with risk grade (A-D) and recommended payment/MoR stack.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        companyName: { type: "string", description: "Company or SaaS product name" },
        mrrUsd: { type: "number", description: "Monthly recurring revenue in USD" },
        avgTicketUsd: { type: "number", description: "Average transaction ticket in USD" },
        sellerCountry: { type: "string", description: "Seller ISO2 country code" },
        productType: { type: "string", enum: ["saas", "digital_download", "api_usage"] },
        customerMix: { type: "string", enum: ["mixed", "b2c_only", "b2b_only"] },
      },
    },
  },
];

export async function handleMcpRequest(body) {
  if (!body || typeof body !== "object") {
    return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid JSON-RPC request" } };
  }

  const { id = null, method, params = {} } = body;

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2025-03-26",
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: SERVICE_NAME, title: SERVICE_ID, version: SERVICE_VERSION },
      },
    };
  }

  if (method === "notifications/initialized" || method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: MCP_TOOLS } };
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const args = params?.arguments || {};

    let payload;
    if (toolName === "evaluate_us_nexus") {
      payload = evaluateUsNexus(args);
    } else if (toolName === "evaluate_global_vat") {
      payload = evaluateGlobalVat(args);
    } else if (toolName === "compare_stripe_tax_vs_mor") {
      payload = compareTaxAndMorStacks(args);
    } else if (toolName === "generate_tax_memo_summary") {
      payload = evaluateFullTaxAudit(args);
    } else {
      return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown MCP tool: ${toolName}` } };
    }

    return {
      jsonrpc: "2.0",
      id,
      result: {
        content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
        structuredContent: payload,
      },
    };
  }

  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}
