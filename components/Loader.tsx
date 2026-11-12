"use client";

import React, { useEffect } from "react";
import gsap from "gsap";

interface LoaderProps {
  onLoaded: () => void;
}

export default function Loader({ onLoaded }: LoaderProps) {
  useEffect(() => {
    const loader = document.getElementById("loader");
    if (!loader) return;

    const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function killLoader(instant: boolean) {
      if (loader?.dataset.done) return;
      if (loader) loader.dataset.done = "1";

      if (instant) {
        if (loader) loader.style.display = "none";
        onLoaded();
        return;
      }

      gsap
        .timeline({
          onComplete: () => {
            if (loader) loader.style.display = "none";
          },
        })
        .to("#loader .l-mark,#loader .l-bar,#loader .l-num,#loader .l-skip", {
          opacity: 0,
          y: -10,
          duration: 0.4,
          ease: "power2.in",
          stagger: 0.03,
        })
        .to(
          loader,
          {
            yPercent: -100,
            duration: 0.9,
            ease: "power4.inOut",
            onStart: onLoaded,
          },
          "-=.05"
        );
    }

    if (REDUCE) {
      killLoader(true);
      return;
    }

    gsap.set("#loader .l-inner", { y: 0 });
    const lt = gsap.timeline();
    lt.fromTo(
      "#loader .l-mark",
      { opacity: 0, y: 14, filter: "blur(8px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.7,
        ease: "power3.out",
      }
    ).to(
      "#loader .l-glow",
      { opacity: 1, duration: 1.2, ease: "power2.out" },
      "-=.3"
    );

    const prog = { v: 0 };
    lt.to(
      prog,
      {
        v: 100,
        duration: 1.5,
        ease: "power1.inOut",
        onUpdate: () => {
          const n = Math.round(prog.v);
          const numEl = document.querySelector("#loader .l-num");
          const barEl = document.querySelector<HTMLElement>("#loader .l-bar i");
          if (numEl) numEl.textContent = String(n).padStart(3, "0");
          if (barEl) barEl.style.width = n + "%";
        },
      },
      "-=.9"
    );

    lt.add(() => {
      killLoader(false);
    });

    const onClick = () => {
      lt.kill();
      killLoader(false);
    };

    loader.addEventListener("click", onClick);

    return () => {
      loader.removeEventListener("click", onClick);
      lt.kill();
    };
  }, [onLoaded]);

  return (
    <div id="loader" aria-hidden="true">
      <div className="l-glow"></div>
      <div className="l-inner">
        <div className="l-mark">MM</div>
        <div className="l-bar">
          <i></i>
        </div>
        <div className="l-num">000</div>
      </div>
      <div className="l-skip">Click to skip</div>
    </div>
  );
}

