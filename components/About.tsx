"use client";

import React from "react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about">
      <div className="shell">
        <div className="sec-head">
          <span className="tag">About</span>
          <span className="sec-line"></span>
        </div>
        <div className="about-grid">
          <div>
            <h2 className="about-hello" id="about-hello">
              Learning how systems break to build ones that <em>don&apos;t.</em>
            </h2>
            <p className="about-body anim">
              I&apos;m a <b>Full-Stack Developer</b> and{" "}
              <b>Cybersecurity student</b> based in <b>Kolkata, India</b>. I
              build production web applications, collaborative SaaS platforms,
              and security tools with <b>TypeScript</b>, <b>Next.js</b>,{" "}
              <b>React</b>, <b>Node.js</b>, and <b>PostgreSQL</b>.
            </p>
            <p className="about-body anim">
              Driven by curiosity about how systems fail and what it takes to
              make them resilient, I spend my time between full-stack
              engineering, <b>Linux</b> administration, and practical
              application security — from client-side <b>AES-256-GCM</b>{" "}
              cryptography to automated <b>Nmap</b> &amp; CVE vulnerability
              auditing.
            </p>
            <div className="certs">
              <span className="cert anim">TypeScript &amp; Next.js</span>
              <span className="cert anim">Applied Cryptography</span>
              <span className="cert anim">Linux &amp; Systems</span>
              <span className="cert anim">App Security</span>
              <span className="cert anim">PostgreSQL &amp; Docker</span>
            </div>
          </div>
          <div>
            <div className="about-portrait" id="portrait">
              <Image
                className="portrait-img portrait-dark"
                src="/images/mizan-portrait-dark.webp"
                alt="Md Mizan"
                width={600}
                height={759}
                priority
              />
              <Image
                className="portrait-img portrait-light"
                src="/images/mizan-portrait-light.webp"
                alt=""
                aria-hidden="true"
                width={600}
                height={759}
                priority
              />
              <div className="corner">
                <div>
                  <div
                    className="portrait-stat"
                    data-count="20"
                    data-suffix="+"
                  >
                  20+
                  </div>
                  <div className="mono" style={{ marginTop: "0.3rem" }}>
                    Public repositories
                  </div>
                </div>
                <div className="mono" style={{ textAlign: "right" }}>
                  Kolkata,
                  <br />
                  India
                </div>
              </div>
            </div>
            <div className="timeline">
              <div className="t-row anim">
                <div className="t-year">Now</div>
                <div>
                  <div className="t-role">Building Secure Systems</div>
                  <div className="t-place">
                    Next.js · TypeScript · Zero-Knowledge · App Security
                  </div>
                </div>
              </div>

              <div className="t-row anim">
                <div className="t-year">2026</div>
                <div>
                  <div className="t-role">Penetration Testing</div>
                  <div className="t-place">
                    Offensive Security · CTFs · Vulnerability Auditing
                  </div>
                </div>
              </div>

              <div className="t-row anim">
                <div className="t-year">2025</div>
                <div>
                  <div className="t-role">Cybersecurity Fundamentals</div>
                  <div className="t-place">
                    Networking · SIEM · IDS/IPS · B.Com at AJC Bose College
                  </div>
                </div>
              </div>

              <div className="t-row anim">
                <div className="t-year">2024</div>
                <div>
                  <div className="t-role">Full-Stack Web Development</div>
                  <div className="t-place">
                    React · Node.js · PostgreSQL · MongoDB
                  </div>
                </div>
              </div>

              <div className="t-row anim">
                <div className="t-year">2023</div>
                <div>
                  <div className="t-role">Started Learning Linux</div>
                  <div className="t-place">
                    Kali Linux · Ubuntu · Arch Linux · Bash Scripting
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
