"use client";

import { bio, competitiveProgramming, experienceData } from "@/components/about/AboutData";
import SiteStats from "./SiteStats";
import { GitFork, Mail, MessageCircle, ExternalLink } from "lucide-react";

const socials = [
  { label: "WhatsApp", href: "https://wa.me/880140453183", icon: MessageCircle },
  { label: "GitHub", href: "https://github.com/ahammadabdullah", icon: GitFork },
  { label: "LinkedIn", href: "https://linkedin.com/in/ahammad-abdullah", icon: ExternalLink },
  { label: "Email", href: "mailto:hi@ahammadabdullah.dev", icon: Mail },
];

export default function AboutContactSection() {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">
        07 — Who I Am
      </p>

      <hr className="border-t border-white/10" />

      <div>
        <h2 className="text-[clamp(3rem,10vw,10rem)] font-black leading-[0.88] uppercase tracking-tight text-(--color-text-primary)">
          Ahammad<br />
          Abdullah.
        </h2>
      </div>

      <hr className="border-t border-white/10" />

      <p className="max-w-[50ch] text-[clamp(1rem,2vw,1.5rem)] font-normal leading-relaxed text-(--color-text-secondary)">
        {bio}
      </p>

      <hr className="border-t border-white/10" />

      <ol className="flex flex-col">
        {experienceData.map((job) => (
          <li key={`${job.company}-${job.duration}`}
            className="grid gap-2 border-b border-white/10 pb-5 mb-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-[3vw]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-(--color-text-muted)">{job.duration}</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-wider text-(--color-text-primary)">{job.title}</p>
              <p className="text-sm text-accent">{job.company}</p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-(--color-text-secondary) opacity-75">
                {job.description}
              </p>
              {job.outcomes && (
                <ul className="list-disc pl-5 text-sm leading-relaxed text-(--color-text-secondary) opacity-75">
                  {job.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              )}
              <div className="flex flex-wrap gap-1.5">
                {job.technologies.map((tech) => (
                  <span key={tech} className="tag text-[10px]">{tech}</span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-2 border-b border-white/10 pb-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-[3vw]">
        <p className="text-sm font-bold uppercase tracking-wider text-(--color-text-primary)">Competitive programming</p>
        <div className="flex flex-col gap-3">
          <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-(--color-text-secondary) opacity-75">
            {competitiveProgramming.description}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {competitiveProgramming.profiles.map((p) => (
              <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer"
                className="py-2 text-sm text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                {p.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-accent text-(--color-text-secondary) hover:text-(--color-text-primary) text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              <Icon className="w-4 h-4" />
              {label}
            </a>
          ))}
        </div>
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-(--color-text-muted)">
          <span className="w-1.5 h-1.5 bg-(--color-clean-green) rounded-full animate-pulse" />
          Available for projects · 2026
        </span>
      </div>

      <hr className="border-t border-white/10" />

      <div className="flex flex-col gap-2">
        <SiteStats />
        <a
          href="https://github.com/ahammadabdullah/portfolio/blob/main/portfolio-v3/doc/decisions.md"
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit font-mono text-[11px] text-(--color-text-secondary) underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          How this site is built — CI, JS budget, decision log ↗
        </a>
      </div>
    </>
  );
}
