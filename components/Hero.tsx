"use client";

import React, { useEffect, useState } from "react";

interface HeroProps {
  onToast: (msg: string) => void;
}

export default function Hero({ onToast }: HeroProps) {
  const roles = [
    "scalable web applications",
    "zero-knowledge security tools",
    "AI-powered SaaS platforms",
    "resilient Linux systems",
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleOpacity, setRoleOpacity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleOpacity(0);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setRoleOpacity(1);
      }, 350);
    }, 3200);

    return () => clearInterval(interval);
  }, [roles.length]);

  const handleScrollTo = (target: string) => {
    if (typeof (window as any).goTo === "function") {
      (window as any).goTo(target);
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero">
      <div className="hero-top">
        <div className="hero-eyebrow">
          <span
            className="dot"
            id="dot"
            title="psst…"
            onClick={() => onToast("Yes, really available :)")}
          ></span>
          <span className="mono">Available for work</span>
        </div>
        <div className="hero-copyright">
          <div className="mono">©2026</div>
          <div className="mono">/ Creating since 2022</div>
        </div>
      </div>

      <div className="shell hero-inner">
        <h1 className="hero-name" aria-label="Md Mizan">
          <span className="hero-line">
            <span>Md</span>
          </span>
          <span className="hero-line">
            <span>Mizan</span>
          </span>
        </h1>
        <div className="hero-meta">
          <p className="hero-sub anim">
            Full-Stack Developer &amp; Cybersecurity Student in Kolkata building{" "}
            <span
              id="hero-role"
              style={{
                transition: "opacity 0.35s ease",
                opacity: roleOpacity,
                fontWeight: 500,
                color: "var(--accent)",
              }}
            >
              {roles[roleIndex]}
            </span>{" "}
            with TypeScript, Next.js, Node.js, and Linux.
          </p>
          <div className="hero-actions anim">
            <a
              href="#work"
              className="btn btn-solid"
              data-cursor="VIEW"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#work");
              }}
            >
              <span className="btn-t">
                View work
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path
                    d="M2 11L11 2M11 2H4.5M11 2V8.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
            <a
              href="#contact"
              className="btn btn-ghost"
              data-cursor="SEND"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#contact");
              }}
            >
              <span className="btn-t">Let&apos;s talk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
