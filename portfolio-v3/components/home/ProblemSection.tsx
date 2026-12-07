"use client";

import { useState } from "react";
import { m } from "@/providers/MotionProvider";

const badCode = [
  { line: `async function getUser(id) {`, badge: null },
  { line: `  const res = await fetch(`, badge: null },
  { line: `    "https://api.example.com/users/" + id,`, badge: "Hardcoded URL" },
  { line: `    { headers: { "x-api-key": "sk-live-abc123" } }`, badge: "Exposed credential" },
  { line: `  )`, badge: null },
  { line: `  const data = await res.json()`, badge: null },
  { line: `  // TODO: handle errors later`, badge: "Zero error handling" },
  { line: `  return data`, badge: null },
  { line: `}`, badge: null },
  { line: ``, badge: null },
  { line: `function UserList() {`, badge: null },
  { line: `  const [users, setUsers] = useState([])`, badge: "No TypeScript" },
  { line: `  users.forEach(async (u) => {`, badge: "Unawaited forEach" },
  { line: `    await getUser(u.id)`, badge: null },
  { line: `  })`, badge: null },
  { line: `}`, badge: null },
];

const cleanCode = [
  { line: `const userService = {`, badge: null },
  { line: `  async getById(id: string): Promise<User> {`, badge: "Typed" },
  { line: `    const res = await fetch(`, badge: null },
  { line: `      \`\${env.API_URL}/users/\${id}\`,`, badge: "Env var" },
  { line: `      { headers: { "x-api-key": env.API_KEY } }`, badge: "Injected secret" },
  { line: `    )`, badge: null },
  { line: `    if (!res.ok) throw new ApiError(res.status)`, badge: "Error handled" },
  { line: `    return userSchema.parse(await res.json())`, badge: "Validated" },
  { line: `  },`, badge: null },
  { line: ``, badge: null },
  { line: `  async getMany(ids: string[]): Promise<User[]> {`, badge: null },
  { line: `    return Promise.all(ids.map(this.getById))`, badge: "Awaited in parallel" },
  { line: `  },`, badge: null },
  { line: `}`, badge: null },
];

function CodePanel({ lines, variant }: { lines: typeof badCode; variant: "bad" | "clean" }) {
  const isBad = variant === "bad";
  return (
    <div
      className={`relative rounded-2xl border overflow-hidden ${
        isBad
          ? "border-[rgba(239,68,68,0.20)] bg-[rgba(239,68,68,0.04)] shadow-slop"
          : "border-(--color-border-accent) bg-[rgba(124,58,237,0.04)]"
      }`}
    >
      {isBad && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" aria-hidden>
          <span className="text-[10rem] font-black text-(--color-slop-red) rotate-[-25deg] opacity-[0.05] leading-none">SLOP</span>
        </div>
      )}
      <div className={`flex items-center justify-between px-4 py-3 border-b ${isBad ? "border-[rgba(239,68,68,0.15)]" : "border-(--color-border-accent)"}`}>
        <span className={`text-xs uppercase tracking-widest font-semibold ${isBad ? "text-(--color-slop-red)" : "text-accent"}`}>
          {isBad ? "AI draft — shipped as-is" : "After review"}
        </span>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-full ${isBad ? "bg-[rgba(239,68,68,0.30)]" : "bg-[rgba(124,58,237,0.30)]"}`} />
          ))}
        </div>
      </div>
      <div className="p-4 font-mono text-xs overflow-x-auto">
        {lines.map((item, i) => (
          <m.div
            key={i}
            initial={{ opacity: 0, x: isBad ? -8 : 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.03 }}
            className="flex items-center gap-3 leading-relaxed min-h-[1.6em]"
          >
            <span className="shrink-0 w-6 text-right text-(--color-text-muted) text-[11px] select-none">{i + 1}</span>
            <span className={`whitespace-pre ${isBad ? "text-(--color-text-secondary)" : "text-(--color-text-primary)"}`}>{item.line}</span>
            {item.badge && (
              <span className={`ml-auto shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${isBad ? "bg-(--color-slop-red)/15 text-(--color-slop-red)" : "bg-accent/15 text-accent"}`}>
                {item.badge}
              </span>
            )}
          </m.div>
        ))}
      </div>
    </div>
  );
}

const reviewNotes = [
  { issue: "Secret key committed in source", fix: "Secret injected from env" },
  { issue: "Hardcoded API URL", fix: "URL read from env" },
  { issue: "Failures silently ignored", fix: "Non-OK responses throw a typed error" },
  { issue: "Untyped, unvalidated response", fix: "Typed and schema-validated" },
  { issue: "Async forEach never awaited", fix: "Requests awaited in parallel" },
];

function ReviewDiff() {
  const [reviewed, setReviewed] = useState(false);
  const modes = [
    { value: false, label: "AI draft" },
    { value: true, label: "After review" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <div role="group" aria-label="Code version" className="inline-flex rounded-full border border-white/15 p-1">
          {modes.map((mode) => (
            <button
              key={mode.label}
              type="button"
              aria-pressed={reviewed === mode.value}
              onClick={() => setReviewed(mode.value)}
              className={`min-h-11 rounded-full px-4 py-2 text-xs lg:min-h-0 font-semibold uppercase tracking-wider transition-colors ${
                reviewed === mode.value
                  ? mode.value ? "bg-accent text-white" : "bg-slop-red text-white"
                  : "text-(--color-text-secondary) hover:text-(--color-text-primary)"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-(--color-text-muted)">
          {reviewed ? "Same feature. Five problems caught before shipping." : "Toggle to see what a review catches."}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <CodePanel key={String(reviewed)} lines={reviewed ? cleanCode : badCode} variant={reviewed ? "clean" : "bad"} />

        <ul aria-live="polite" className="flex flex-col gap-3">
          {reviewNotes.map((note, i) => (
            <m.li
              key={`${note.issue}-${reviewed}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.06 }}
              className={`flex gap-3 rounded-xl border px-4 py-3 text-sm leading-snug ${
                reviewed
                  ? "border-border-accent text-(--color-text-primary)"
                  : "border-[rgba(239,68,68,0.20)] text-(--color-text-secondary)"
              }`}
            >
              <span aria-hidden className={reviewed ? "text-clean-green" : "text-slop-red"}>
                {reviewed ? "✓" : "✕"}
              </span>
              <span>
                <span className="sr-only">{reviewed ? "Fixed: " : "Problem: "}</span>
                {reviewed ? note.fix : note.issue}
              </span>
            </m.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ProblemSection() {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">
        01 — The Problem
      </p>

      <hr className="border-t border-white/10" />

      <div>
        <h2 className="text-[clamp(3rem,10vw,10rem)] font-black leading-[0.88] uppercase tracking-tight text-(--color-text-primary)">
          Slop<br />
          ships<br />
          <span className="text-(--color-slop-red)">fast.</span>
        </h2>
      </div>

      <hr className="border-t border-white/10" />

      <p className="max-w-[60ch] text-[clamp(1rem,2vw,1.5rem)] font-normal leading-relaxed text-(--color-text-secondary)">
        Your sprint velocity doubles. Your maintenance bill triples. Developers who ship AI output without review create a debt their clients pay for years.
      </p>

      <hr className="border-t border-white/10" />

      <ReviewDiff />
    </>
  );
}
