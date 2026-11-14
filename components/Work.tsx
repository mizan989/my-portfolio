"use client";

import React, { useState, useEffect, useRef } from "react";
import { Iphone } from "./ui/iphone";

const SHOTS = {
  cybersentinel: [
    "/images/CyberSentinel/CyberSentinel1.webp",
    "/images/CyberSentinel/CyberSentinel2.webp",
    "/images/CyberSentinel/CyberSentinel3.webp",
    "/images/CyberSentinel/CyberSentinel4.webp",
    "/images/CyberSentinel/CyberSentinel5.webp",
    "/images/CyberSentinel/CyberSentinel6.webp",
  ],
  novault: [
    "/images/NoVAult/NoVAult1.webp",
    "/images/NoVAult/NoVAult2.webp",
    "/images/NoVAult/NoVAult3.webp",
    "/images/NoVAult/NoVAult4.webp",
    "/images/NoVAult/NoVAult5.webp",
    "/images/NoVAult/NoVAult6.webp",
  ],
  loosenotion: [
    "/images/LooseNotion/LooseNotion1.webp",
    "/images/LooseNotion/LooseNotion2.webp",
    "/images/LooseNotion/LooseNotion3.webp",
    "/images/LooseNotion/LooseNotion4.webp",
    "/images/LooseNotion/LooseNotion5.webp",
    "/images/LooseNotion/LooseNotion6.webp",
  ],
};

interface PhoneMockupProps {
  shotKey: keyof typeof SHOTS;
  label: string;
}

function PhoneMockup({ shotKey, label }: PhoneMockupProps) {
  const urls = SHOTS[shotKey] || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (REDUCE || isPaused || urls.length <= 1) return;

    intervalRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % urls.length);
    }, 3000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, urls.length]);

  return (
    <div
      className="ph-stage"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="phone-float">
        <div className="phone" data-shots={shotKey} aria-label={label}>
          <Iphone className="iphone-mockup" aria-hidden="true">
            <div className={`ph-screen ${isPaused ? "paused" : ""}`}>
              <div className="ph-glare" aria-hidden="true"></div>
              {urls.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`${label} screenshot ${idx + 1}`}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  className={`ph-shot ${idx === currentIdx ? "on" : ""}`}
                />
              ))}
            </div>
          </Iphone>
        </div>
        <div className="ph-ground" aria-hidden="true"></div>
      </div>
      <div className="ph-dots" data-dots={shotKey} aria-label={label}>
        {urls.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`pdot ${idx === currentIdx ? "on" : ""}`}
            aria-label={`Screenshot ${idx + 1} of ${urls.length}`}
            onClick={() => setCurrentIdx(idx)}
          />
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work">
      <div className="shell">
        <div className="sec-head">
          <span className="tag">Selected work</span>
          <span className="sec-line"></span>
          <span className="sec-title">Things I&apos;ve built</span>
        </div>
      </div>

      <div className="stack">
        {/* Panel 1: CyberSentinel */}
        <article
          className="panel"
          style={{ "--tint": "rgba(150, 170, 255, 0.06)" } as React.CSSProperties}
        >
          <div className="shell panel-grid">
            <div className="panel-visual" data-cursor="VIEW">
              <span className="panel-bgmark">CS</span>
              <PhoneMockup
                shotKey="cybersentinel"
                label="CyberSentinel screenshots"
              />
            </div>
            <div className="panel-info">
              <div className="panel-num">01 — Vulnerability Scanner</div>
              <h3 className="panel-title">CyberSentinel</h3>
              <p className="panel-desc">
                An automated network vulnerability scanner and security
                reporting dashboard — featuring scope guardrails, TCP port
                probing, service banner &amp; OS fingerprinting, offline CVE
                correlation with CVSS scoring, subnet discovery, and PDF audit
                exports.
              </p>
              <div className="panel-tags">
                <span className="panel-tag">Python</span>
                <span className="panel-tag">Flask</span>
                <span className="panel-tag">Nmap</span>
                <span className="panel-tag">SQLite</span>
                <span className="panel-tag">ReportLab</span>
                <span className="panel-tag">Docker</span>
              </div>
              <div className="panel-links">
                <a
                  href="https://cybersentinel-mizan.onrender.com/"
                  className="btn btn-solid"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                >
                  <span className="btn-t">
                    View project
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M1 11L11 1M11 1H4M11 1V8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </a>
                <a
                  href="https://github.com/mizan989/CyberSentinel-Vulnerability_Scanner"
                  className="btn btn-ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VISIT"
                >
                  <span className="btn-t">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Panel 2: NoVAult */}
        <article
          className="panel flip"
          style={{ "--tint": "rgba(150, 255, 190, 0.05)" } as React.CSSProperties}
        >
          <div className="shell panel-grid">
            <div className="panel-visual" data-cursor="VIEW">
              <span className="panel-bgmark">NV</span>
              <PhoneMockup shotKey="novault" label="NoVAult screenshots" />
            </div>
            <div className="panel-info">
              <div className="panel-num">02 — Zero-Knowledge Vault</div>
              <h3 className="panel-title">NoVAult</h3>
              <p className="panel-desc">
                A zero-knowledge password manager and encrypted notes locker
                powered by client-side AES-256-GCM encryption and Argon2id key
                derivation — featuring vault health scoring, password &amp;
                passphrase generation with entropy analysis, and memory-only key
                handling so servers never see your master password.
              </p>
              <div className="panel-tags">
                <span className="panel-tag">TypeScript</span>
                <span className="panel-tag">Next.js</span>
                <span className="panel-tag">React</span>
                <span className="panel-tag">AES-256-GCM</span>
                <span className="panel-tag">Argon2id</span>
                <span className="panel-tag">Zero-Knowledge</span>
              </div>
              <div className="panel-links">
                <a
                  href="https://novault.vercel.app"
                  className="btn btn-solid"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                >
                  <span className="btn-t">
                    View project
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M1 11L11 1M11 1H4M11 1V8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </a>
                <a
                  href="https://github.com/mizan989/NoVAult-Password_Manager"
                  className="btn btn-ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VISIT"
                >
                  <span className="btn-t">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Panel 3: LooseNotion */}
        <article
          className="panel"
          style={{ "--tint": "rgba(255, 180, 140, 0.05)" } as React.CSSProperties}
        >
          <div className="shell panel-grid">
            <div className="panel-visual" data-cursor="VIEW">
              <span className="panel-bgmark">LN</span>
              <PhoneMockup
                shotKey="loosenotion"
                label="LooseNotion screenshots"
              />
            </div>
            <div className="panel-info">
              <div className="panel-num">03 — Productivity SaaS</div>
              <h3 className="panel-title">LooseNotion</h3>
              <p className="panel-desc">
                A fast, distraction-free Notion alternative with rich block
                editing via Tiptap, inline databases, infinite nested page
                organization, instant Ctrl+K command search, and Markdown/JSON
                exports powered by Next.js and Supabase.
              </p>
              <div className="panel-tags">
                <span className="panel-tag">TypeScript</span>
                <span className="panel-tag">Next.js</span>
                <span className="panel-tag">React</span>
                <span className="panel-tag">Tiptap</span>
                <span className="panel-tag">Supabase</span>
                <span className="panel-tag">Tailwind CSS</span>
              </div>
              <div className="panel-links">
                <a
                  href="https://loosenotion.vercel.app"
                  className="btn btn-solid"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                >
                  <span className="btn-t">
                    View project
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M1 11L11 1M11 1H4M11 1V8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </a>
                <a
                  href="https://github.com/mizan989/LooseNotion-Notion_Clone"
                  className="btn btn-ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VISIT"
                >
                  <span className="btn-t">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

