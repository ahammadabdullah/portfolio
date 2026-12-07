"use client";

import React, { useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "@/providers/MotionProvider";

// Stacked-card scroll: each section sticks once its bottom reaches the viewport bottom
// (CSS sticky), and the next one rotates in over it (scroll-linked, Framer Motion).
// Replaces a GSAP + ScrollTrigger version — same look, ~54 KB gzipped less JS.

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(" ");
}

export interface FlowSectionProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  "aria-label"?: string;
  id?: string;
  /** set by FlowArt */
  index?: number;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  style = {},
  children,
  "aria-label": ariaLabel,
  id,
  index = 0,
}) => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [maxRotation, setMaxRotation] = useState(30);

  // Stick when the section's bottom meets the viewport bottom: top = min(0, 100svh - height).
  // svh (viewport with the mobile URL bar shown) keeps it steady while the bar hides/shows —
  // recomputing from innerHeight on every resize made pinned sections jump on phones.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const update = () => {
      setHeight(el.offsetHeight);
      setMaxRotation(window.innerWidth < 768 ? 15 : 30);
    };
    update();
    const ro = new ResizeObserver(update); // fires on width changes too, since text reflows
    ro.observe(el);
    return () => ro.disconnect();
  }, [reduced]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [maxRotation, 0]);
  const animated = index > 0 && !reduced;

  return (
    <section
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      className={cx("relative w-full overflow-hidden", !reduced && "sticky", className)}
      style={height === undefined ? undefined : { top: `min(0px, calc(100svh - ${height}px))` }}
    >
      <m.div
        className="flow-art-container relative flex w-full flex-col justify-between gap-6 px-[4vw] pt-[clamp(2rem,8vw,4vw)] pb-[4vw]"
        style={{ transformOrigin: "bottom left", ...style, ...(animated ? { rotate } : {}) }}
      >
        {children}
      </m.div>
    </section>
  );
};

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

const FlowArt: React.FC<FlowArtProps> = ({ children, className, "aria-label": ariaLabel = "Story scroll" }) => (
  // overflow-x-clip, not hidden: hidden would make <main> a scroll container and break sticky
  <main aria-label={ariaLabel} className={cx("w-full overflow-x-clip", className)}>
    {React.Children.map(children, (child, i) =>
      React.isValidElement<FlowSectionProps>(child) ? React.cloneElement(child, { index: i }) : child
    )}
  </main>
);

export default FlowArt;
