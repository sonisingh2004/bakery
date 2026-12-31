"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!targets.length) return;

    const revealVisible = () => {
      const cutoff = window.innerHeight + 60;
      for (const el of targets) {
        if (el.getAttribute("data-reveal") === "in") continue;
        if (el.getBoundingClientRect().top <= cutoff) {
          el.setAttribute("data-reveal", "in");
        }
      }
    };

    for (const el of targets) {
      if (el.getBoundingClientRect().top > window.innerHeight + 60) {
        el.setAttribute("data-reveal", "pending");
      } else {
        el.setAttribute("data-reveal", "in");
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 60px 0px" },
    );

    for (const el of targets) {
      if (el.getAttribute("data-reveal") === "pending") {
        observer.observe(el);
      }
    }

    window.addEventListener("scroll", revealVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealVisible);
    };
  }, []);

  return null;
}
