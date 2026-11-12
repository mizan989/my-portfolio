"use client";

import React from "react";

export default function Publications() {
  return (
    <section id="journey">
      <div className="shell">
        <div className="sec-head">
          <span className="tag">Background</span>
          <span className="sec-line"></span>
          <span className="sec-title">Journey &amp; Education</span>
        </div>

        <article className="publication-card">
          <div className="publication-copy">
            <div className="publication-type">Security &amp; Engineering · 2022 – 2026</div>
            <h3 className="publication-title">
              From Linux Systems to Full-Stack Security Engineering &amp; Applied Cryptography
            </h3>
            <p className="publication-journal">
              Independent Engineering &amp; Open-Source
            </p>
            <p className="publication-meta">
              Md Mizan · github.com/mizan989 · Kolkata, India
            </p>
            <p className="publication-summary">
              Beginning with daily-driving Linux distributions (Kali, Ubuntu,
              Arch) and Bash scripting in 2023, progressing into full-stack
              TypeScript and Next.js engineering in 2024, cybersecurity
              fundamentals (SIEM, IDS/IPS) in 2025, and penetration testing labs
              and zero-knowledge architecture today.
            </p>
            <div className="publication-links">
              <a
                href="https://github.com/mizan989"
                className="btn btn-solid"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="btn-t">Explore GitHub</span>
              </a>
              <a
                href="/resume.pdf"
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="btn-t">View resume</span>
              </a>
            </div>
          </div>
          <div className="publication-findings" aria-label="Engineering highlights">
            <div className="publication-stat">
              <span className="publication-stat-value">20+</span>
              <span className="publication-stat-label">
                Public repositories across web, AI, and security tooling
              </span>
            </div>
            <div className="publication-stat">
              <span className="publication-stat-value">AES-256</span>
              <span className="publication-stat-label">
                Client-side zero-knowledge encryption with Argon2id key derivation
              </span>
            </div>
            <div className="publication-stat">
              <span className="publication-stat-value">2022</span>
              <span className="publication-stat-label">
                Active on GitHub building open-source software
              </span>
            </div>
          </div>
        </article>

        <article className="publication-card">
          <div className="publication-copy">
            <div className="publication-type">Education · 2021 – Ongoing</div>
            <h3 className="publication-title">
              B.Com in Accountancy &amp; Finance and Business Administration
            </h3>
            <p className="publication-journal">
              Acharya Jagdish Chandra Bose College · Aliah University
            </p>
            <p className="publication-meta">
              Md Mizan · Kolkata, West Bengal
            </p>
            <p className="publication-summary">
              Currently pursuing a B.Com in Accountancy and Finance at Acharya
              Jagdish Chandra Bose College (09/2025 – Ongoing), following an
              Undergraduate Certificate in Business Administration at Aliah
              University (08/2024 – 07/2025) and ICSE / ISC schooling at Grace
              Ling Liang English School.
            </p>
            <div className="publication-links">
              <a
                href="https://www.linkedin.com/in/mizann989/"
                className="btn btn-solid"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="btn-t">LinkedIn</span>
              </a>
            </div>
          </div>
          <div className="publication-findings" aria-label="Academic highlights">
            <div className="publication-stat">
              <span className="publication-stat-value">2025–Now</span>
              <span className="publication-stat-label">
                B.Com in Accountancy &amp; Finance — AJC Bose College
              </span>
            </div>
            <div className="publication-stat">
              <span className="publication-stat-value">2024–25</span>
              <span className="publication-stat-label">
                UG Certificate in Business Administration — Aliah University
              </span>
            </div>
            <div className="publication-stat">
              <span className="publication-stat-value">82%</span>
              <span className="publication-stat-label">
                ICSE (2021–22) · 76% ISC (2023–24), Grace Ling Liang English School
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
