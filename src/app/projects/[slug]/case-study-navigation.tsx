"use client";

import { useLenis } from "@studio-freight/react-lenis";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import styles from "./project-detail.module.css";

const sections = [
  { id: "screenshots", label: "Screenshots" },
  { id: "problem", label: "Problem" },
  { id: "what-i-built", label: "What I built" },
  { id: "outcome", label: "Outcome" },
];

export function CaseStudyNavigation() {
  const [active, setActive] = useState(sections[0].id);
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    let frame = 0;

    function update() {
      const readingLine = (navRef.current?.getBoundingClientRect().height ?? 0) + 28;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0;
      let current = sections[0].id;

      for (const { id } of sections) {
        const target = document.getElementById(id);
        if (target && target.getBoundingClientRect().top <= readingLine) current = id;
      }

      if (progress >= 0.995) {
        const focused = document.activeElement;
        const focusedSection = sections.find(({ id }) => id === focused?.id);
        const focusedTop = focused?.getBoundingClientRect().top ?? -1;
        current = focusedSection && focusedTop >= readingLine && focusedTop < window.innerHeight
          ? focusedSection.id
          : sections[sections.length - 1].id;
      }
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      setActive(current);
    }

    function scheduleUpdate() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const hash = `#${id}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    target.focus({ preventScroll: true });
    if (lenis) {
      const offset = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.resize();
      lenis.scrollTo(window.scrollY + target.getBoundingClientRect().top - offset, { immediate: reduceMotion });
    } else {
      target.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
    }
    setActive(id);
  }

  return (
    <nav aria-label="Case study sections" className={styles.caseNavigation} ref={navRef}>
      {sections.map(({ id, label }) => (
        <a
          aria-current={id === active ? "location" : undefined}
          href={`#${id}`}
          key={id}
          onClick={(event) => jumpTo(event, id)}
        >
          {label}
        </a>
      ))}
      <span aria-hidden="true" className={styles.caseProgress} ref={progressRef} />
    </nav>
  );
}
