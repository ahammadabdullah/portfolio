import { architectureNotes } from "@/components/work/ArchitectureData";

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
          <li key={note.domain}
            className="grid gap-6 border-b border-white/10 py-8 first:pt-0 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-[3vw]">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[--color-text-muted]">
                {String(i + 1).padStart(2, "0")} — {note.domain}
              </p>
              <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] font-black leading-[1.05] tracking-tight text-[--color-text-primary]">
                {note.title}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-[--color-text-muted]">
                {note.stack.join(" / ")}
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-[clamp(0.95rem,1.4vw,1.15rem)] leading-relaxed text-[--color-text-secondary]">
                {note.problem}
              </p>
              <ul className="flex flex-col gap-3">
                {note.decisions.map((d) => (
                  <li key={d} className="flex gap-3 text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[--color-text-secondary] opacity-75">
                    <span aria-hidden className="text-accent">→</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs font-semibold uppercase leading-relaxed tracking-wider text-accent">
                {note.result}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
