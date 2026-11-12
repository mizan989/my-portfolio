"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface EasterEggsProps {
  toastMsg: string | null;
  onToast: (msg: string) => void;
}

export default function EasterEggs({ toastMsg, onToast }: EasterEggsProps) {
  const eggRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 12 column grid creation
    const c = document.querySelector("#grid .g-cols");
    if (c && c.children.length === 0) {
      for (let i = 0; i < 12; i++) {
        c.appendChild(document.createElement("div"));
      }
    }

    // Grid toggle 'g'
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (
        activeEl &&
        /input|textarea/i.test(activeEl.tagName)
      ) {
        return;
      }

      if (e.key === "g" || e.key === "G") {
        const grid = document.getElementById("grid");
        if (grid) {
          const isOn = grid.classList.toggle("on");
          onToast(isOn ? "Design grid on" : "Design grid off");
        }
      }
    };

    // Konami code
    const seq = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let pos = 0;

    const handleKonami = (e: KeyboardEvent) => {
      pos = e.keyCode === seq[pos] ? pos + 1 : e.keyCode === seq[0] ? 1 : 0;
      if (pos === seq.length) {
        pos = 0;
        onToast("↑↑↓↓←→←→ B A — you found it ✦");
        gsap.fromTo(
          ".foot-word",
          { scale: 1 },
          {
            scale: 1.04,
            duration: 0.3,
            yoyo: true,
            repeat: 3,
            ease: "power1.inOut",
          }
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keydown", handleKonami);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keydown", handleKonami);
    };
  }, [onToast]);

  return (
    <>
      <div id="grid" aria-hidden="true">
        <div className="g-cols"></div>
      </div>
      <div
        id="egg"
        ref={eggRef}
        role="status"
        className={toastMsg ? "show" : ""}
      >
        {toastMsg}
      </div>
    </>
  );
}

