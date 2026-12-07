"use client";

import { m } from "@/providers/MotionProvider";
import { architectureNotes, type FlowNode } from "@/components/work/ArchitectureData";

const step = 0.25;
const nodeVariants = {
  hidden: { opacity: 0, y: 6 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.35, delay: i * step } }),
};
// Uniform scale from the top-left draws the segment left→right on desktop and top→bottom on mobile.
const segmentVariants = {
  hidden: { scale: 0 },
  show: (i: number) => ({ scale: 1, transition: { duration: 0.3, delay: i * step + 0.15, ease: "easeOut" as const } }),
};

// A transit-line diagram: dots on a rail, step number + how it connects, then the step.
// Vertical below lg, one column per step from lg.
function FlowDiagram({ flow }: { flow: FlowNode[] }) {
  return (
    <figure>
      <m.ol
        aria-hidden
        className="grid gap-6 pl-7 lg:grid-flow-col lg:auto-cols-fr lg:gap-0 lg:pl-0 lg:pt-7"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {flow.map((node, i) => (
          <m.li key={node.label} className="relative lg:pr-6" variants={nodeVariants} custom={i}>
            <span className="absolute -left-7 top-[3px] size-[11px] rounded-full bg-accent shadow-[0_0_0_4px_rgba(124,58,237,0.18)] lg:left-0 lg:-top-7" />
            {i < flow.length - 1 && (
              <m.span
                className="absolute -left-[23px] top-[18px] -bottom-[23px] w-px origin-top-left bg-accent/60 lg:left-[17px] lg:right-[6px] lg:-top-[23px] lg:bottom-auto lg:h-px lg:w-auto"
                variants={segmentVariants}
                custom={i}
              />
            )}
            <p className="font-mono text-[11px] uppercase tracking-widest text-(--color-text-muted)">
              {String(i + 1).padStart(2, "0")}
              {node.edge && (
                <>
                  {" · "}
                  {node.both && <span className="text-accent">↔ </span>}
                  {node.edge}
                </>
              )}
            </p>
            <p className="mt-1 text-[clamp(1rem,1.4vw,1.15rem)] font-bold leading-snug text-(--color-text-primary)">
              {node.label}
            </p>
          </m.li>
        ))}
      </m.ol>
      <figcaption className="sr-only">
        Architecture flow: {flow.map((n) => n.label).join(", then ")}.
      </figcaption>
    </figure>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6">
      <dt className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">{label}</dt>
      <dd className="text-[clamp(0.9rem,1.3vw,1.05rem)] leading-relaxed text-(--color-text-secondary)">{children}</dd>
    </div>
  );
}

export default function ArchitectureSection() {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">
        03 — Architecture Notes
      </p>

      <hr className="border-t border-white/10" />

      <div>
        <h2 className="text-[clamp(3rem,10vw,10rem)] font-black leading-[0.88] uppercase tracking-tight text-(--color-text-primary)">
          The method.<br />
          Applied.
        </h2>
      </div>

      <hr className="border-t border-white/10" />

      <ol className="flex flex-col">
        {architectureNotes.map((note, i) => (
          <li key={note.domain} className="flex flex-col gap-8 border-b border-white/10 py-10 first:pt-0">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">
                {String(i + 1).padStart(2, "0")} — {note.domain}
              </p>
              <h3 className="text-[clamp(1.5rem,3.5vw,3rem)] font-black leading-[1.05] tracking-tight text-(--color-text-primary)">
                {note.title}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-(--color-text-muted)">
                {note.stack.join(" / ")}
              </p>
            </div>

            <FlowDiagram flow={note.flow} />

            <dl className="flex flex-col gap-4">
              <Row label="Context">{note.problem}</Row>
              <Row label="Decision">
                <ul className="flex flex-col gap-2">
                  {note.decisions.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span aria-hidden className="text-accent">→</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </Row>
              <Row label="Trade-off">{note.tradeoff}</Row>
              <Row label="Result">
                <span className="font-semibold text-accent">{note.result}</span>
              </Row>
            </dl>
          </li>
        ))}
      </ol>
    </>
  );
}
