import { useEffect } from "react";

/**
 * Progressive-enhancement effects for the landing page.
 * Server-rendered markup is fully visible; everything here only arms on the client,
 * so hydration is unaffected and no-JS visitors still see all content.
 */
export default function useImmersive() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // Scroll progress + header state
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--arena-progress", String(max > 0 ? window.scrollY / max : 0));
        document.querySelector(".arena-header")?.toggleAttribute("data-stuck", window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    // Reveal on scroll (only elements currently below the fold are armed)
    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-revealed", "true");
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;
        el.setAttribute("data-armed", "true");
        io.observe(el);
      });
      cleanups.push(() => io.disconnect());
    }

    // Cursor spotlight on cards + hero parallax
    const hero = document.querySelector<HTMLElement>(".arena-hero");
    let heroFrame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const spot = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-spot]");
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        spot.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }
      if (hero && !reduced) {
        cancelAnimationFrame(heroFrame);
        heroFrame = requestAnimationFrame(() => {
          const rect = hero.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) return;
          hero.style.setProperty("--px", String((event.clientX / window.innerWidth - 0.5) * 2));
          hero.style.setProperty("--py", String(((event.clientY - rect.top) / rect.height - 0.5) * 2));
        });
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(heroFrame);
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);
}
