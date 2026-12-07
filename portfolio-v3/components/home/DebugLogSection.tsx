// One real production bug, told as a post-mortem. Facts from the dealer management system's
// load-testing notes and the fix commit; table names simplified.

const steps = [
  {
    label: "Symptom",
    body: "Load testing a dealer system before launch: at just 20 concurrent users, login p95 was 1.7 s.",
  },
  {
    label: "Measured",
    body: "One login cost 1.7 s of database CPU with only 206 users in the table — the cost grew with the number of users, not with traffic.",
  },
  {
    label: "Root cause",
    body: "The password check — crypt() against the bcrypt hash — sat in the same WHERE clause as the identifier match. Because the identifier could also match a column from a joined table, Postgres ran crypt() on every user row it scanned: one bcrypt per user, per login.",
  },
  {
    label: "Fix",
    body: "Match the identifier first in a MATERIALIZED CTE — a fence the query planner can't merge back — then run bcrypt only on the rows that matched.",
  },
  {
    label: "Guard",
    body: "A regression test plants a decoy user whose hash makes crypt() throw. If login ever hashes a row it didn't match, the test fails outright instead of just getting slower.",
  },
];

const before = `SELECT u.*, …
FROM users u
LEFT JOIN partners p ON p.user_id = u.id
WHERE u.status = 'ACTIVE'
  AND (u.username = $1
       OR lower(u.email) = lower($1)
       OR p.partner_code = $1)
  AND u.password_hash = crypt($2, u.password_hash)
  -- ↑ evaluated for every row scanned`;

const after = `WITH candidates AS MATERIALIZED (
  SELECT u.*, …
  FROM users u
  LEFT JOIN partners p ON p.id = u.partner_id
  WHERE u.status = 'ACTIVE'
    AND (u.username = $1
         OR lower(u.email) = lower($1))
)
SELECT * FROM candidates
WHERE password_hash = crypt($2, password_hash)
-- ↑ evaluated only for matches
LIMIT 1;`;

function Sql({ title, code, tone }: { title: string; code: string; tone: "bad" | "good" }) {
  return (
    <figure className={`min-w-0 overflow-hidden rounded-2xl border ${tone === "bad" ? "border-slop-red/25" : "border-border-accent"}`}>
      <figcaption className={`border-b px-4 py-3 text-xs font-semibold uppercase tracking-widest ${tone === "bad" ? "border-slop-red/20 text-slop-red" : "border-border-accent text-accent"}`}>
        {title}
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-(--color-text-primary)">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

export default function DebugLogSection() {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">
        04 — Debugging Log
      </p>

      <hr className="border-t border-white/10" />

      <div>
        <h2 className="text-[clamp(3rem,10vw,10rem)] font-black leading-[0.88] uppercase tracking-tight text-(--color-text-primary)">
          Found.<br />
          Fixed.<br />
          <span className="text-accent">Guarded.</span>
        </h2>
      </div>

      <hr className="border-t border-white/10" />

      <dl className="flex flex-col gap-4">
        {steps.map((s) => (
          <div key={s.label} className="grid gap-2 border-t border-white/10 pt-4 first:border-t-0 first:pt-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">{s.label}</dt>
            <dd className="max-w-[70ch] text-[clamp(0.95rem,1.4vw,1.15rem)] leading-relaxed text-(--color-text-secondary)">{s.body}</dd>
          </div>
        ))}
        <div className="grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
          <dt className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">Result</dt>
          <dd className="text-[clamp(1.25rem,2.5vw,2rem)] font-black leading-tight tracking-tight text-(--color-text-primary)">
            1.7 s → <span className="text-accent">127 ms</span>
            <span className="mt-1 block text-sm font-normal tracking-normal text-(--color-text-secondary)">
              Login p95 at 20 users, 13× faster. The query itself: 10 ms.
            </span>
          </dd>
        </div>
      </dl>

      <div className="grid gap-5 lg:grid-cols-2">
        <Sql title="Before — bcrypt per user" code={before} tone="bad" />
        <Sql title="After — bcrypt per match" code={after} tone="good" />
      </div>
    </>
  );
}
