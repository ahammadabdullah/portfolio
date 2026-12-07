"use client";

import { Fragment } from "react";
import { m } from "@/providers/MotionProvider";
import { architectureNotes, type FlowNode } from "@/components/work/ArchitectureData";

const step = 0.3;
const nodeVariants = {
  hidden: { opacity: 0, y: 8 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.35, delay: i * step } }),
};
// Uniform scale from the top-left corner draws a horizontal line left→right and a vertical one top→bottom.
const lineVariants = {
  hidden: { scale: 0 },
  show: (i: number) => ({ scale: 1, transition: { duration: 0.35, delay: i * step - step / 2, ease: "easeOut" as const } }),
};

function FlowDiagram({ flow }: { flow: FlowNode[] }) {
  return (
    <figure>
      {/* Visual diagram: vertical on small screens, horizontal from lg */}
      <m.div
        aria-hidden
        className="flex flex-col lg:flex-row lg:items-stretch"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {flow.map((node, i) => (
          <Fragment key={node.label}>
            {i > 0 && (
              <div className="flex items-center gap-3 py-1 pl-5 lg:min-w-[5.5rem] lg:flex-1 lg:flex-col lg:justify-center lg:gap-1.5 lg:px-2 lg:py-0 lg:pl-2">
                <m.span
                  className="block h-7 w-px origin-top-left bg-accent lg:h-px lg:w-full"
                  variants={lineVariants}
                  custom={i}
                />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[--color-text-muted] lg:text-center">
                  <span className="text-sm text-accent lg:hidden">{node.both ? "↕" : "↓"} </span>
                  <span className="hidden text-sm text-accent lg:inline">{node.both ? "↔" : "→"} </span>
                  {node.edge}
                </span>
              </div>
            )}
            <m.div
              className="rounded-xl border border-border-accent bg-accent-dim px-4 py-3 text-sm font-semibold text-[--color-text-primary] lg:flex lg:flex-[2] lg:items-center lg:justify-center lg:text-center"
              variants={nodeVariants}
              custom={i}
            >
              {node.label}
            </m.div>
          </Fragment>
        ))}
      </m.div>
      <figcaption className="sr-only">
        Architecture flow: {flow.map((n) => n.label).join(", then ")}.
      </figcaption>
    </figure>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6">
      <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[--color-text-muted]">{label}</dt>
      <dd className="text-[clamp(0.9rem,1.3vw,1.05rem)] leading-relaxed text-[--color-text-secondary]">{children}</dd>
    </div>
  );
}

export default function ArchitectureSection() {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[--color-text-muted]">
        03 — Architecture Notes
      </p>

      <hr className="border-t border-white/10" />

      <div>
        <h2 className="text-[clamp(3rem,10vw,10rem)] font-black leading-[0.88] uppercase tracking-tight text-[--color-text-primary]">
          The method.<br />
          Applied.
        </h2>
      </div>

      <hr className="border-t border-white/10" />

      <ol className="flex flex-col">
        {architectureNotes.map((note, i) => (
          <li key={note.domain} className="flex flex-col gap-8 border-b border-white/10 py-10 first:pt-0">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[--color-text-muted]">
                {String(i + 1).padStart(2, "0")} — {note.domain}
              </p>
              <h3 className="text-[clamp(1.5rem,3.5vw,3rem)] font-black leading-[1.05] tracking-tight text-[--color-text-primary]">
                {note.title}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-[--color-text-muted]">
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
