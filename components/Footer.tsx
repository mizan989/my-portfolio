"use client";

import React from "react";

export default function Footer() {
  const handleScrollTo = (target: string) => {
    if (typeof (window as any).goTo === "function") {
      (window as any).goTo(target);
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer>
      <div className="shell">
        <div className="foot-grid">
          <div className="foot-statement">
            Building secure software, deliberately.
          </div>
          <div className="foot-col">
            <h4>Quick links</h4>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#hero");
              }}
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#about");
              }}
            >
              About me
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#skills");
              }}
            >
              Skills
            </a>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#work");
              }}
            >
              Works
            </a>
            <a
              href="#journey"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#journey");
              }}
            >
              Journey
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#contact");
              }}
            >
              Contact
            </a>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href="mailto:mizanmuhammad20@gmail.com">
              mizanmuhammad20@gmail.com
            </a>
            <p>Kolkata, India</p>
            <a
              href="https://github.com/mizan989"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mizann989/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/mizanmohammadd"
              target="_blank"
              rel="noopener noreferrer"
            >
              X (Twitter)
            </a>
          </div>
        </div>
      </div>
      <div className="foot-word" id="foot-word" aria-label="Mizan">
        Mizan
      </div>
      <div className="shell">
        <div className="foot-bottom">
          <span>© 2026 Md Mizan</span>
          <span>Designed &amp; built by Mizan</span>
        </div>
      </div>
    </footer>
  );
}
