"use client";

import React from "react";

export default function MoreProjects() {
  return (
    <div className="shell" style={{ marginTop: "4rem" }}>
      <div className="mini-head anim">More projects</div>
      <div className="mini-grid">
        <div className="mini anim">
          <div className="mini-num">04</div>
          <div className="mini-name">TraceSearch AI</div>
          <p className="mini-desc">
            AI-powered web research engine that synthesizes answers and connects
            every claim back to verifiable source evidence, with structured
            citations and divergence alerts.
          </p>
          <div className="mini-tags">
            <span className="mini-tag">Next.js</span>
            <span className="mini-tag">TypeScript</span>
            <span className="mini-tag">Gemini AI</span>
          </div>
          <div className="mini-links">
            <a
              href="https://trace-search.vercel.app"
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
            >
              <span className="btn-t">View project</span>
            </a>
            <a
              href="https://github.com/mizan989/TraceSearch-AI_Researcher"
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VISIT"
            >
              <span className="btn-t">GitHub</span>
            </a>
          </div>
        </div>

        <div className="mini anim">
          <div className="mini-num">05</div>
          <div className="mini-name">Skylio</div>
          <p className="mini-desc">
            Minimalist, precision weather web application powered by the
            Open-Meteo API — featuring clean meteorological telemetry, hourly
            forecasts, and responsive design.
          </p>
          <div className="mini-tags">
            <span className="mini-tag">TypeScript</span>
            <span className="mini-tag">Open-Meteo API</span>
            <span className="mini-tag">Web App</span>
          </div>
          <div className="mini-links">
            <a
              href="https://skylio.vercel.app"
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
            >
              <span className="btn-t">View project</span>
            </a>
            <a
              href="https://github.com/mizan989/Skylio-Weather_App"
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VISIT"
            >
              <span className="btn-t">GitHub</span>
            </a>
          </div>
        </div>

        <div className="mini anim">
          <div className="mini-num">06</div>
          <div className="mini-name">GetABreak</div>
          <p className="mini-desc">
            Open-source Android digital wellbeing and focus utility that fights
            doomscrolling with intentional friction delays, daily time budgets,
            and app blocking.
          </p>
          <div className="mini-tags">
            <span className="mini-tag">Kotlin</span>
            <span className="mini-tag">Jetpack Compose</span>
            <span className="mini-tag">Android</span>
          </div>
          <div className="mini-links">
            <a
              href="https://github.com/mizan989/getabreak-focus_app"
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
            >
              <span className="btn-t">GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

