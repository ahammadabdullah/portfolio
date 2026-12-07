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
    domain: "Insurance aggregation platform",
    flow: [
      { label: "Product schema" },
      { label: "Form engine", edge: "fields · rules · branches" },
      { label: "Multi-step UI", edge: "renders" },
      { label: "Zustand store", edge: "persists", both: true },
    ],
    tradeoff:
      "New field types or behaviours need engine work plus a schema change — more design up front than hand-building a single form.",
    stack: ["Next.js", "TypeScript", "Zustand"],
    title: "One form engine, every product.",
    problem:
      "Each insurance product needs its own multi-step form — different fields, validation and branching. Hand-building each one means rewriting UI every time a product is added.",
    decisions: [
      "A schema defines field types, validation rules and conditional branching. The UI only renders the schema.",
      "Swapping the product type rewires the entire form without touching UI code.",
      "Zustand state survives page navigation, so multi-step progress is never lost. Granular RBAC controls who sees what.",
    ],
    result: "8+ product types, 40+ fields per form — in production without rewriting UI per product.",
  },
  {
    domain: "Desktop developer toolkit",
    flow: [
      { label: "Next.js UI (renderer)" },
      { label: "IPC bridge", edge: "messages", both: true },
      { label: "Electron main", edge: "messages", both: true },
      { label: "Clipboard · file system", edge: "Node APIs" },
    ],
    tradeoff:
      "Electron ships a full browser runtime, so the install is larger than a native app — the price of one codebase for web and desktop.",
    stack: ["Electron", "Next.js", "TypeScript"],
    title: "A web UI that ships as an offline desktop app.",
    problem:
      "Everyday developer utilities — JSON formatting, base64, hashing, regex testing — live in scattered tools. The goal: one app that works fully offline.",
    decisions: [
      "Next.js renders the UI inside Electron's renderer process. The same code runs in the browser and in Electron with no conditional branching.",
      "IPC bridges handle clipboard and file-system access, so Node APIs are never exposed to the renderer.",
      "Cross-platform packaging with code-signing and auto-update.",
    ],
    result: "A zero-dependency tool that works fully offline on every platform.",
  },
  {
    domain: "Multi-tenant digital storefront",
    flow: [
      { label: "Storefront" },
      { label: "Supabase auth", edge: "session" },
      { label: "RLS policies", edge: "per-store rules" },
      { label: "Signed download URL", edge: "gated delivery" },
    ],
    tradeoff:
      "Access rules live in SQL policies, not app code, so they need their own tests — a wrong policy fails quietly by returning nothing.",
    stack: ["Next.js", "Supabase", "Stripe"],
    title: "Isolation in the database, not the middleware.",
    problem:
      "A platform for selling software, communities and digital products — from storefront to checkout to delivery — where every store's data and files must stay isolated.",
    decisions: [
      "Supabase handles auth, storage and real-time. Row-level security policies isolate each store's data.",
      "Product delivery is gated by RLS policies — no server middleware needed for auth.",
      "Stripe webhooks are idempotent, and download links are signed URLs that expire after use.",
    ],
    result: "Multi-tenant SaaS with payments and secure file delivery — zero custom auth middleware.",
  },
];
