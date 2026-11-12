"use client";

import React from "react";

export default function Services() {
  return (
    <section id="skills">
      <div className="shell">
        <div className="sec-head">
          <span className="tag">Skills</span>
          <span className="sec-line"></span>
          <span className="sec-title">What I work with</span>
        </div>

        <div className="svc-row anim">
          <div className="svc-num">01</div>
          <div className="svc-name">Frontend &amp; Interactive Web</div>
          <div className="svc-tags">
            <span className="svc-tag">TypeScript</span>
            <span className="svc-tag">JavaScript</span>
            <span className="svc-tag">Next.js</span>
            <span className="svc-tag">React</span>
            <span className="svc-tag">Tailwind CSS</span>
            <span className="svc-tag">GSAP / Lenis</span>
          </div>
        </div>

        <div className="svc-row anim">
          <div className="svc-num">02</div>
          <div className="svc-name">Backend &amp; Databases</div>
          <div className="svc-tags">
            <span className="svc-tag">Node.js</span>
            <span className="svc-tag">Express</span>
            <span className="svc-tag">Python</span>
            <span className="svc-tag">Flask</span>
            <span className="svc-tag">PostgreSQL</span>
            <span className="svc-tag">MongoDB</span>
          </div>
        </div>

        <div className="svc-row anim">
          <div className="svc-num">03</div>
          <div className="svc-name">Security &amp; Cryptography</div>
          <div className="svc-tags">
            <span className="svc-tag">AES-256-GCM</span>
            <span className="svc-tag">Argon2id</span>
            <span className="svc-tag">Nmap</span>
            <span className="svc-tag">CVE Analysis</span>
            <span className="svc-tag">JWT / RLS</span>
            <span className="svc-tag">Pentesting</span>
          </div>
        </div>

        <div className="svc-row anim">
          <div className="svc-num">04</div>
          <div className="svc-name">Systems, Cloud &amp; AI</div>
          <div className="svc-tags">
            <span className="svc-tag">Kali Linux</span>
            <span className="svc-tag">Arch Linux</span>
            <span className="svc-tag">Docker</span>
            <span className="svc-tag">AWS / Azure</span>
            <span className="svc-tag">Gemini API</span>
            <span className="svc-tag">Git / GitHub</span>
          </div>
        </div>
      </div>
    </section>
  );
}
