export const PORT = Number(process.env.PORT || 3420);
export const SERVICE_ID = "io.github.gewenbo01-debug/taxnexus-x402";
export const SERVICE_NAME = "TaxNexus x402";
export const SERVICE_VERSION = "1.0.0";
export const CANONICAL_URL = "https://taxnexus.psyverse.fun";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const ENS_NAME = "gewenbo.eth";
export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.payai.network";

export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const PAYPAL_KIT_URL = "https://paypal.me/gewenbo888/19";
export const GITHUB_REPO_URL = "https://github.com/gewenbo01-debug/taxnexus-x402";

export const LICENSE_SIGNING_SECRET =
  process.env.LICENSE_SIGNING_SECRET || "taxnexus-x402-v1-hmac-signing-key-gewenbo";

export const PRICING = {
  auditUsd: 0.01,
  auditAtomic: "10000", // $0.01 Base USDC (6 decimals)
  kitUsd: 19,
};

export const EVM_PAYMENT_CHAINS = {
  base: {
    id: "base",
    chainId: 8453,
    name: "Base Mainnet",
    rpc: process.env.BASE_RPC_URL || "https://mainnet.base.org",
    tokens: {
      USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    },
    decimals: 6,
    explorer: "https://basescan.org/tx/",
  },
  arbitrum: {
    id: "arbitrum",
    chainId: 42161,
    name: "Arbitrum One",
    rpc: process.env.ARBITRUM_RPC_URL || "https://arb1.arbitrum.io/rpc",
    tokens: {
      USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      USDT: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    },
    decimals: 6,
    explorer: "https://arbiscan.io/tx/",
  },
  polygon: {
    id: "polygon",
    chainId: 137,
    name: "Polygon PoS",
    rpc: process.env.POLYGON_RPC_URL || "https://polygon-bor-rpc.publicnode.com",
    tokens: {
      USDC: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
    },
    decimals: 6,
    explorer: "https://polygonscan.com/tx/",
  },
  ethereum: {
    id: "ethereum",
    chainId: 1,
    name: "Ethereum Mainnet",
    rpc: process.env.ETH_RPC_URL || "https://ethereum-rpc.publicnode.com",
    tokens: {
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    },
    decimals: 6,
    explorer: "https://etherscan.io/tx/",
  },
  optimism: {
    id: "optimism",
    chainId: 10,
    name: "Optimism",
    rpc: process.env.OPTIMISM_RPC_URL || "https://mainnet.optimism.io",
    tokens: {
      USDC: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
      USDT: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",
    },
    decimals: 6,
    explorer: "https://optimistic.etherscan.io/tx/",
  },
};

export const GUIDE_SLUGS = [
  {
    slug: "stripe-tax-vs-paddle-mor-breakeven-2026",
    title: "Stripe Tax vs Paddle / LemonSqueezy / Polar MoR: Exact MRR Breakeven Math (2026)",
    description:
      "When does a 5% Merchant of Record save money compared to Stripe (2.9% + $0.30) + Stripe Tax (0.5%) + multi-state VAT/sales-tax registration fees?",
    keywords: ["Stripe Tax vs Paddle", "Merchant of Record breakeven", "SaaS sales tax cost"],
    faqs: [
      {
        q: "At what MRR does Stripe + Stripe Tax beat a 5% Merchant of Record?",
        a: "On pure transaction fees alone, Stripe (2.9% + $0.30) plus Stripe Tax (0.5%) costs ~3.4% + $0.30 versus Paddle (5.0% + $0.50). However, once you cross foreign VAT/US state nexus and pay $150-$450/mo in registration, filing, and accountant fees, MoRs often stay cheaper below ~$15,000-$35,000 MRR.",
      },
      {
        q: "Does Stripe Tax file and remit my state sales tax automatically?",
        a: "Stripe Tax calculates and tracks thresholds, and offers partner filing integrations, but registration and remittance still incur per-jurisdiction filing fees unless you use an all-in-one Merchant of Record.",
      },
    ],
  },
  {
    slug: "us-economic-nexus-thresholds-saas-2026",
    title: "US Economic Nexus Thresholds for SaaS & Digital Goods Across All 50 States (2026)",
    description:
      "Which US states enforce $100,000 vs $500,000 sales thresholds, which eliminated the 200-transaction cliff, and where B2B SaaS is taxable vs exempt.",
    keywords: ["US economic nexus SaaS", "200 transaction threshold states", "SaaS sales taxability"],
    faqs: [
      {
        q: "Is SaaS taxable in California, Florida, and Texas?",
        a: "Pure remotely accessed SaaS is generally exempt in California and Florida (unless bundled with tangible media), while Texas taxes SaaS at 80% of the sales price under data processing rules once you cross the $500,000 TX threshold.",
      },
      {
        q: "Why do low-ticket $9/mo SaaS founders trigger nexus faster than enterprise SaaS?",
        a: "States that retain a 200-transaction rule (or NY's $500k + 100 transactions rule, or IL/NJ/etc. legacy rules) can trigger registration obligations on high-volume micro-transactions well before hitting $100k.",
      },
    ],
  },
  {
    slug: "eu-vat-zero-threshold-non-eu-saas",
    title: "The EU VAT €0 First-Euro Trap for US & Non-EU SaaS Founders",
    description:
      "Why the €10,000 EU OSS threshold only applies to EU-established businesses, while US, UK, and Asian SaaS sellers owe B2C VAT from their very first €1 EU sale.",
    keywords: ["EU VAT non-EU SaaS", "EU OSS 10000 threshold myth", "Non-Union OSS"],
    faqs: [
      {
        q: "Does the €10,000 EU VAT threshold protect US LLCs?",
        a: "No. Under EU Directive 2006/112/EC, the €10,000 micro-business threshold applies strictly to businesses established in an EU Member State. Non-EU sellers owe B2C VAT from the first euro unless selling exclusively B2B with validated customer VAT IDs (Reverse Charge) or via a Merchant of Record.",
      },
      {
        q: "How do B2B SaaS sellers legally avoid EU VAT registration?",
        a: "For pure B2B sales, capturing and validating the buyer's EU VAT ID (VIES) shifts tax liability to the buyer under Article 196 Reverse Charge; otherwise, a Merchant of Record absorbs Non-Union OSS obligations.",
      },
    ],
  },
  {
    slug: "uk-australia-canada-digital-gst-vat-thresholds",
    title: "UK £0, Australia AUD $75k, Canada CAD $30k: Global Digital Tax Thresholds Compared",
    description:
      "Compare exact foreign digital VAT/GST thresholds across the UK, Australia, Canada, Japan, Singapore, Switzerland, and India OIDAR rules.",
    keywords: ["UK digital VAT threshold", "Australia GST non-resident SaaS", "India OIDAR SaaS"],
    faqs: [
      {
        q: "What is the UK VAT registration threshold for non-UK digital sellers?",
        a: "£0. Non-established taxable persons supplying digital services to UK consumers have zero registration threshold and must register from their first B2C sale unless selling through an online marketplace or MoR.",
      },
      {
        q: "Does India charge 18% OIDAR GST on foreign SaaS?",
        a: "Yes. Foreign OIDAR (Online Information and Database Access or Retrieval) providers supplying B2C digital services to non-GST-registered customers in India face a ₹0 threshold and 18% IGST.",
      },
    ],
  },
  {
    slug: "usdc-x402-crypto-payments-saas-vat-rules",
    title: "Does Accepting Base USDC / x402 Exempt SaaS From Sales Tax & VAT?",
    description:
      "Why stablecoin settlement removes card processing fees (0% cut) but does not erase statutory VAT/sales-tax nexus, plus how B2B invoicing solves it.",
    keywords: ["USDC SaaS sales tax", "x402 crypto VAT compliance", "Base USDC merchant tax"],
    faqs: [
      {
        q: "Does getting paid in USDC eliminate sales tax or VAT?",
        a: "No. Tax authorities classify stablecoin checkout as consideration for the underlying software/API service. You eliminate 2.9%-5% payment/MoR cuts, while statutory taxability depends on customer location, B2B vs B2C status, and nexus thresholds.",
      },
      {
        q: "How do API and AI agent vendors stay tax-clean with x402 USDC?",
        a: "By positioning x402 API calls as B2B/developer infrastructure, tracking customer jurisdiction & VAT/resale certificates for high-volume buyers, and running automated nexus threshold monitoring.",
      },
    ],
  },
];
