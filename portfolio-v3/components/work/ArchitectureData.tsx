export interface ArchitectureNote {
  domain: string;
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
