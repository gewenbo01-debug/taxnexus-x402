# TaxNexus x402

[![TaxNexus Audited](https://taxnexus.psyverse.fun/badge.svg?mrrUsd=25000)](https://taxnexus.psyverse.fun)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gewenbo01-debug-taxnexus-x402-c3c6fbe4/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gewenbo01-debug-taxnexus-x402-c3c6fbe4)

51-jurisdiction US Economic Nexus + 9-region Global Digital VAT/GST threshold oracle, Stripe Tax vs. Merchant of Record (Paddle / LemonSqueezy / Polar) vs. Base USDC breakeven calculator, deterministic `%PDF-1.4` tax memo generator, and x402 / Remote MCP service.

## Live Links

- **Live Portal:** [taxnexus.psyverse.fun](https://taxnexus.psyverse.fun)
- **Remote MCP:** `https://taxnexus.psyverse.fun/mcp`
- **x402 Paid Endpoint ($0.01 Base USDC):** `https://taxnexus.psyverse.fun/api/nexus-audit`
- **Free PDF Memo:** `https://taxnexus.psyverse.fun/api/memo.pdf?mrrUsd=25000`
- **GitHub:** [github.com/gewenbo01-debug/taxnexus-x402](https://github.com/gewenbo01-debug/taxnexus-x402)
- **Bundle Hub:** [sovereign-ai.psyverse.fun](https://sovereign-ai.psyverse.fun)

## Quick Start (CLI & stdio MCP)

```bash
npx -y github:gewenbo01-debug/taxnexus-x402 --nexus 480000 29 saas
npx -y github:gewenbo01-debug/taxnexus-x402 --breakeven 15000 29 4
npx -y github:gewenbo01-debug/taxnexus-x402 --stdio
```

## Part of Psyverse

Built by [Gewenbo](https://psyverse.fun) · [Sovereign Payment](https://psyverse.fun/payment)
