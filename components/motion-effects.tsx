"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function MotionEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const cursor = cursorRef.current;
    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".hero-content, .hero-side-note, .hero-bottom, .section-top, .intro-grid, .section-heading, .principles article, .program-row, .coach-card, .results-band > div, .quiet-section > *, .tier-card, .visit-section > div, .contact-copy, .contact-form, .club-life-hero-copy, .club-hero-index, .club-section-heading > *, .club-gallery-card, .club-events-heading > *, .event-card, .club-events-empty, .club-visit-cta > *",
    );

    let observer: IntersectionObserver | undefined;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let lastFrameTime = 0;
    let cursorPositioned = false;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      revealTargets.forEach((target, index) => {
        target.dataset.reveal = "pending";
        target.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target as HTMLElement;
            target.dataset.reveal = "visible";
            observer?.unobserve(target);
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
      );

      revealTargets.forEach((target) => observer?.observe(target));
    }

    let removeCursorListeners: (() => void) | undefined;
    if (cursor && finePointer.matches) {
      const followCursor = (time: number) => {
        const elapsed = lastFrameTime ? Math.min(time - lastFrameTime, 50) : 16;
        lastFrameTime = time;
        const follow = 1 - Math.exp(-elapsed / 125);
        cursorX += (targetX - cursorX) * follow;
        cursorY += (targetY - cursorY) * follow;
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

        if (Math.abs(targetX - cursorX) > 0.1 || Math.abs(targetY - cursorY) > 0.1) {
          frame = requestAnimationFrame(followCursor);
        } else {
          cursorX = targetX;
          cursorY = targetY;
          cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
          lastFrameTime = 0;
          frame = 0;
        }
      };

      const moveCursor = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        root.classList.add("has-halo-cursor");
        targetX = event.clientX;
        targetY = event.clientY;
        if (!cursorPositioned) {
          cursorX = targetX;
          cursorY = targetY;
          cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
          cursorPositioned = true;
        }
        if (!frame) frame = requestAnimationFrame(followCursor);
        const target = event.target;
        cursor.classList.toggle(
          "is-hovering",
          target instanceof Element &&
            Boolean(target.closest('a, button, [role="button"]')),
        );
      };

      const hideCursor = () => cursor.classList.add("is-hidden");
      const showCursor = () => cursor.classList.remove("is-hidden");
      const pressCursor = () => cursor.classList.add("is-pressed");
      const releaseCursor = () => cursor.classList.remove("is-pressed");

      window.addEventListener("pointermove", moveCursor, { passive: true });
      window.addEventListener("pointerdown", pressCursor);
      window.addEventListener("pointerup", releaseCursor);
      document.addEventListener("pointerleave", hideCursor);
      document.addEventListener("pointerenter", showCursor);

      removeCursorListeners = () => {
        window.removeEventListener("pointermove", moveCursor);
        window.removeEventListener("pointerdown", pressCursor);
        window.removeEventListener("pointerup", releaseCursor);
        document.removeEventListener("pointerleave", hideCursor);
        document.removeEventListener("pointerenter", showCursor);
        root.classList.remove("has-halo-cursor");
        cancelAnimationFrame(frame);
        frame = 0;
        cursorPositioned = false;
      };
    }

    return () => {
      observer?.disconnect();
      removeCursorListeners?.();
      revealTargets.forEach((target) => {
        delete target.dataset.reveal;
        target.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return (
    <div ref={cursorRef} className="cursor-halo" aria-hidden="true">
      <span />
    </div>
  );
}
