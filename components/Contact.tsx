"use client";

import React, { useState } from "react";
import gsap from "gsap";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");

        try {
      const res = await fetch("https://formspree.io/f/mqerdqpk", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      setError(false);
    } catch {
      setError(true);
      setStatus("idle");
      return;
        }

    gsap.to(form, {
      opacity: 0,
      y: -8,
      duration: 0.4,
      onComplete: () => {
        setStatus("sent");
        const ok = document.getElementById("form-ok");
        if (ok) {
          ok.classList.add("show");
          gsap.from(ok, {
            opacity: 0,
            scale: 0.96,
            y: 10,
            duration: 0.5,
            ease: "back.out(1.5)",
          });
        }
      },
    });
  };

  return (
    <section id="contact">
      <div className="contact-glow" aria-hidden="true"></div>
      <div className="shell">
        <div className="sec-head">
          <span className="tag">Get in touch</span>
          <span className="sec-line"></span>
        </div>
        <h2 className="contact-head" id="contact-head">
          Let&apos;s start a <em>conversation.</em>
        </h2>
        <div className="contact-grid">
          <div>
            <p className="contact-sub anim">
              Whether you have a project idea, want to collaborate, or just want
              to talk about systems, security, and Linux — my inbox is always
              open.
            </p>
            <div className="socials">
              <a
                className="social anim"
                href="mailto:mizanmuhammad20@gmail.com"
                data-cursor="SEND"
              >
                Email <span className="arr">↗</span>
              </a>
              <a
                className="social anim"
                href="https://github.com/mizan989"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
              >
                GitHub <span className="arr">↗</span>
              </a>
              <a
                className="social anim"
                href="https://www.linkedin.com/in/mizann989/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
              >
                LinkedIn <span className="arr">↗</span>
              </a>
              <a
                className="social anim"
                href="https://x.com/mizanmohammadd"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
              >
                X (Twitter) <span className="arr">↗</span>
              </a>
              <a
                className="social anim"
                href="/resume.pdf"
                download="Mizan_Resume.pdf"
                id="resume"
                data-cursor="OPEN"
              >
                Resume <span className="arr">↓</span>
              </a>
            </div>
          </div>
          <div>
            {status !== "sent" && (
              <form
                className="form"
                id="contact-form"
                
                onSubmit={handleSubmit}
              >
                <div className="f-row">
                  <div className="f-field anim">
                    <label className="f-label" htmlFor="name">
                      Name
                    </label>
                    <input
                      className="f-input"
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="f-field anim">
                    <label className="f-label" htmlFor="email">
                      Email
                    </label>
                    <input
                      className="f-input"
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="f-field anim">
                  <label className="f-label" htmlFor="message">
                    Your message
                  </label>
                  <textarea
                    className="f-textarea"
                    id="message"
                    name="message"
                    placeholder="Tell me about it…"
                    required
                  ></textarea>
                </div>
                  {error && (
                  <p role="alert">Couldn&apos;t send. Try again or email me directly.</p>
                )}
                <button
                  type="submit"
                  className="f-submit anim"
                  data-cursor="SEND"
                  style={{ opacity: status === "sending" ? 0.7 : 1 }}
                >
                  <span className="fs-t">
                    {status === "sending" ? "Sending…" : "Send message"}
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                    >
                      <path
                        d="M1 6.5h11M7.5 2l5 4.5-5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </form>
            )}
            <div id="form-ok" className={status === "sent" ? "show" : ""}>
              <div className="ok-t">Message sent ✦</div>
              <div className="ok-s">I&apos;ll get back to you within 24 hours.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
