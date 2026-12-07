export interface FlowNode {
  label: string;
  /** label on the connector leading INTO this node */
  edge?: string;
  /** connector into this node is two-way */
  both?: boolean;
}

export interface ArchitectureNote {
  domain: string;
  flow: FlowNode[];
  tradeoff: string;
  stack: string[];
  title: string;
  problem: string;
  decisions: string[];
  result: string;
}

// Project names, links and screenshots are intentionally not shown — only the architecture.
export const architectureNotes: ArchitectureNote[] = [
  {
    domain: "Jewellery retail operations platform",
    flow: [
      { label: "Kiosk · staff dashboard" },
      { label: "Express API", edge: "public / session" },
      { label: "Permission check", edge: "role · user · branch" },
      { label: "PostgreSQL", edge: "scoped queries" },
    ],
    tradeoff:
      "Role definitions must agree in three places — shared constants, the auth library's role map and the database templates. One constant drives most of it; the rest is kept in sync by review.",
    stack: ["React", "Express", "PostgreSQL", "Prisma"],
    title: "One API behind a public kiosk and a staff dashboard.",
    problem:
      "Two jewellery brands needed in-store customer feedback, repair tracking and custom-order management across branches — for staff in six roles who must only see their own branch, plus a kiosk anyone can tap without logging in.",
    decisions: [
      "One Express API is the only thing that touches the database. The no-login kiosk and the role-scoped dashboard are separate React apps sharing Zod schemas and permission constants in one monorepo.",
      "Hybrid RBAC + PBAC: role templates, per-user overrides and branch access are resolved on the server for every request. Hidden links in the UI are convenience, not security.",
      "The public invoice page reads through its own restricted query, so a field added to the repair model later can't leak to customers by accident.",
      "Each app ships as its own container on its own subdomain. Postgres is reachable only on the internal network, migrations run on container start and backups go out daily.",
    ],
    result: "Feedback, repair and order modules running in production for two brands.",
  },
  {
    domain: "Lubricant distribution ERP",
    flow: [
      { label: "Verified payment" },
      { label: "Customer wallet", edge: "credit" },
      { label: "Invoice", edge: "VAT first" },
      { label: "Delivery challan", edge: "earliest-expiry packs" },
    ],
    tradeoff:
      "Tracking every pack means one row and one printed label per pack instead of a quantity counter — more data and more labels, accepted for traceability at tens of thousands of packs a year.",
    stack: ["React PWA", "Express", "PostgreSQL"],
    title: "Money that never touches a float.",
    problem:
      "A new lubricant business needed one system for its whole sales chain — customers, requisitions, payments, invoices, warehouse stock and delivery — used by sales staff on their phones and office teams on desktop.",
    decisions: [
      "Every pack is its own row with a generated serial and barcode label, so batch, expiry and delivery are traceable per pack, not per lot.",
      "Money is numeric in Postgres and integer paisa in code, rounded half-up. JavaScript floats never touch money — not even for display.",
      "Invoices reserve exact packs with SELECT … FOR UPDATE SKIP LOCKED in earliest-expiry order, and a row lock on the customer stops two invoices spending the same wallet money.",
      "Ledgers are insert-only — corrections are reversing rows — and every state change writes an audit row in the same transaction.",
    ],
    result: "The whole sales operation, requisition to delivery, runs on one mobile-first app with exact ledgers.",
  },
  {
    domain: "Nationwide dealer management system",
    flow: [
      { label: "Dealer requisition" },
      { label: "Sales order", edge: "review" },
      { label: "Payment verified", edge: "money receipt" },
      { label: "Invoice · challan", edge: "dispatch" },
      { label: "Dealer receiving", edge: "delivery" },
    ],
    tradeoff:
      "Clustering means notifications have to cross worker boundaries — more moving parts than one process, taken on because a single Node process left most of the server's cores idle.",
    stack: ["React", "Express", "PostgreSQL", "Socket.IO"],
    title: "Load-tested before the dealers found the limits.",
    problem:
      "Dealers across Bangladesh order stock through a multi-step chain — requisition, sales order, payment verification, invoice, delivery, receiving — with company staff and dealer partners working in the same app.",
    decisions: [
      "One client for every role, staff and dealers alike. Pages and navigation are filtered by permission, and the server enforces the same permissions on every call.",
      "Load-tested with k6 against production-sized data: 200 concurrent users at p95 ~57 ms, with the ceiling measured at ~400 users.",
      "Testing caught a login query running bcrypt against every user row (1.7 s). Matching the user first cut it to 127 ms, and a regression test guards it.",
      "Node runs as a cluster. Notifications are saved to Postgres first, then relayed between workers so they reach the user's Socket.IO connection on any worker.",
    ],
    result: "Dealer operations run on one app, with capacity measured and written down before it was needed.",
  },
  {
    domain: "Electric vehicle commerce site",
    flow: [
      { label: "Editor saves in CMS" },
      { label: "Revalidate hook", edge: "after save" },
      { label: "Shared data cache", edge: "clears one tag" },
      { label: "Pages (EN · BN)", edge: "re-render on next visit" },
    ],
    tradeoff:
      "Rendering on first visit means the first visitor after a content change pays the render cost — in exchange, a build can never break because the database is down.",
    stack: ["Next.js", "Payload CMS", "PostgreSQL", "Cloudflare R2"],
    title: "A CMS-driven site whose build never touches the database.",
    problem:
      "A bilingual (English / Bangla) EV brand site with a shop, customer accounts, an AI assistant and a CMS marketing can edit — that has to stay fast and keep working when parts are switched off.",
    decisions: [
      "The build never reads the database. Pages render on first visit and are cached; CMS save hooks clear one cache tag, so edits go live without a rebuild.",
      "The 174 KB Bangla dictionary stays on the server. Client components receive only their strings as props, checked by searching the build output.",
      "Media is stored on Cloudflare R2 in four WebP sizes. The production database has no public port and is backed up daily.",
      "Features degrade instead of breaking: with online payment off, orders are confirmed and paid via WhatsApp; without an AI key, the assistant falls back to WhatsApp too.",
    ],
    result: "Live in production, bilingual, with marketing editing content directly.",
  },
];
