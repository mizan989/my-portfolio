"use client";

import React from "react";

const items = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Kali Linux",
  "Arch Linux",
  "AWS",
  "Git",
];

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, idx) => (
          <span key={`m1-${idx}`} className="marquee-item">
            {item}
          </span>
        ))}
        {items.map((item, idx) => (
          <span key={`m2-${idx}`} className="marquee-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
