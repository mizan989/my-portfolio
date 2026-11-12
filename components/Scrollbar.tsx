"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Scrollbar() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    let hideTimer: number | undefined;
    let isVisible = false;

    gsap.set(track, { opacity: 0 });
    gsap.set(thumb, { top: "0svh" });

    const updateThumb = (scroll: number, limit: number) => {
      if (document.documentElement.classList.contains("nav")) {
        if (isVisible) {
          isVisible = false;
          gsap.to(track, { opacity: 0, duration: 0.2, overwrite: "auto" });
        }
        return;
      }

      if (limit <= 0) return;
      const ratio = Math.min(1, Math.max(0, scroll / limit));
      const topSvh = Math.min(74, ratio * 74);

      if (!isVisible) {
        isVisible = true;
        gsap.to(track, { opacity: 1, duration: 0.3, overwrite: "auto" });
      }

      gsap.to(thumb, {
        top: `${topSvh}svh`,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (hideTimer) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        isVisible = false;
        gsap.to(track, { opacity: 0, duration: 0.5, overwrite: "auto" });
      }, 1500);
    };

    const onWindowScroll = () => {
      const scroll = window.scrollY || window.pageYOffset || 0;
      const limit = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0
      );
      updateThumb(scroll, limit);
    };

    const onMenuToggle = () => {
      if (document.documentElement.classList.contains("nav")) {
        if (hideTimer) window.clearTimeout(hideTimer);
        isVisible = false;
        gsap.to(track, { opacity: 0, duration: 0.2, overwrite: "auto" });
      }
    };

    window.addEventListener("scroll", onWindowScroll, { passive: true });
    let boundLenis: any = null;
    const onLenisScroll = ({ scroll, limit }: { scroll: number; limit: number }) => {
      updateThumb(scroll, limit);
    };
    const bindLenis = () => {
      const lenis = (window as any).__lenis;
      if (lenis && boundLenis !== lenis && typeof lenis.on === "function") {
        boundLenis = lenis;
        lenis.on("scroll", onLenisScroll);
      }
    };
    bindLenis();
    window.addEventListener("lenis-ready", bindLenis);

    const obs = new MutationObserver(onMenuToggle);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      if (hideTimer) window.clearTimeout(hideTimer);
      window.removeEventListener("scroll", onWindowScroll);
      window.removeEventListener("lenis-ready", bindLenis);
      if (boundLenis && typeof boundLenis.off === "function") {
        boundLenis.off("scroll", onLenisScroll);
      }
      obs.disconnect();
    };
  }, []);

  return (
    <div
      id="scrollbar"
      ref={trackRef}
      className="gm-scrollbar"
      aria-hidden="true"
    >
      <div ref={thumbRef} className="gm-scrollbar-inner" />
    </div>
  );
}
