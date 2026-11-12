"use client";

import React from "react";

export default function Atmosphere() {
  return (
    <>
      <div className="atmos" aria-hidden="true"></div>
      <div className="spot" id="spot" aria-hidden="true"></div>
      <div className="orb orb-1" aria-hidden="true"></div>
      <div className="orb orb-2" aria-hidden="true"></div>
      <div className="orb orb-3" aria-hidden="true"></div>
      <div id="progress"></div>
    </>
  );
}

