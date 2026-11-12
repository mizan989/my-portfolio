"use client";

import { useEffect, useRef } from "react";

interface Splat {
  mouseX: number;
  mouseY: number;
  velocityX: number;
  velocityY: number;
}

interface SingleFBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
}

interface DoubleFBO {
  read: SingleFBO;
  write: SingleFBO;
  swap: () => void;
}

const BASE_VERT = `
attribute vec2 aPosition;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform vec2 texelSize;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const SPLAT_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 uColor;
uniform vec2 uPointer;
uniform float uRadius;

void main() {
  vec2 p = vUv - uPointer.xy;
  p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / uRadius) * uColor;
  vec3 base = texture2D(uTarget, vUv).xyz;
  gl_FragColor = vec4(base + splat, 1.0);
}
`;

const CURL_FRAG = `
precision highp float;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;

void main() {
  float L = texture2D(uVelocity, vL).y;
  float R = texture2D(uVelocity, vR).y;
  float T = texture2D(uVelocity, vT).x;
  float B = texture2D(uVelocity, vB).x;
  float vorticity = R - L - T + B;
  gl_FragColor = vec4(vorticity, 0.0, 0.0, 1.0);
}
`;

const VORTICITY_FRAG = `
precision highp float;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float uCurlValue;
uniform float dt;

void main() {
  float L = texture2D(uCurl, vL).x;
  float R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x;
  float B = texture2D(uCurl, vB).x;
  float C = texture2D(uCurl, vUv).x;

  vec2 force = vec2(abs(T) - abs(B), abs(R) - abs(L)) * 0.5;
  force /= length(force) + 1.0;
  force *= uCurlValue * C;
  force.y *= -1.0;

  vec2 vel = texture2D(uVelocity, vUv).xy;
  gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
}
`;

const DIVERGENCE_FRAG = `
precision highp float;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uVelocity;

void main() {
  float L = texture2D(uVelocity, vL).x;
  float R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y;
  float B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;
  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }
  float div = 0.5 * (R - L + T - B);
  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
}
`;

const CLEAR_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uClearValue;

void main() {
  gl_FragColor = uClearValue * texture2D(uTexture, vUv);
}
`;

const PRESSURE_FRAG = `
precision highp float;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;

void main() {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  float divergence = texture2D(uDivergence, vUv).x;
  float pressure = (L + R + B + T - divergence) * 0.25;
  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
}
`;

const GRADIENT_SUBTRACT_FRAG = `
precision highp float;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;

void main() {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  velocity.xy -= vec2(R - L, T - B);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}
`;

const ADVECTION_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float uDissipation;

void main() {
  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
  gl_FragColor = uDissipation * texture2D(uSource, coord);
  gl_FragColor.a = 1.0;
}
`;

const DISPLAY_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tFluid;
uniform vec3 uColor;
uniform float uIntensity;

void main() {
  vec3 fluid = texture2D(tFluid, vUv).rgb;
  float len = length(fluid);
  float intensity = 1.0 - exp(-len * uIntensity);
  vec3 finalCol = clamp(uColor * intensity, 0.0, 1.0);
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

export default function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl2 = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl2) return;

    const colorFloatExt = gl2.getExtension("EXT_color_buffer_float");
    const linearFloatExt = gl2.getExtension("OES_texture_float_linear");
    if (!colorFloatExt) return;

    const texType = gl2.HALF_FLOAT;
    const internalFormat = gl2.RGBA16F;
    const filter = linearFloatExt ? gl2.LINEAR : gl2.NEAREST;

    const compileShader = (type: number, source: string) => {
      const sh = gl2.createShader(type);
      if (!sh) return null;
      gl2.shaderSource(sh, source);
      gl2.compileShader(sh);
      if (!gl2.getShaderParameter(sh, gl2.COMPILE_STATUS)) {
        gl2.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const createProgram = (fragSrc: string) => {
      const vs = compileShader(gl2.VERTEX_SHADER, BASE_VERT);
      const fs = compileShader(gl2.FRAGMENT_SHADER, fragSrc);
      if (!vs || !fs) return null;
      const prog = gl2.createProgram();
      if (!prog) return null;
      gl2.attachShader(prog, vs);
      gl2.attachShader(prog, fs);
      gl2.linkProgram(prog);
      gl2.deleteShader(vs);
      gl2.deleteShader(fs);
      if (!gl2.getProgramParameter(prog, gl2.LINK_STATUS)) {
        gl2.deleteProgram(prog);
        return null;
      }
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const count = gl2.getProgramParameter(prog, gl2.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl2.getActiveUniform(prog, i);
        if (info) uniforms[info.name] = gl2.getUniformLocation(prog, info.name);
      }
      return { prog, uniforms, aPosition: gl2.getAttribLocation(prog, "aPosition") };
    };

    const createFBO = (w: number, h: number, filtering: number): SingleFBO | null => {
      const texture = gl2.createTexture();
      const fbo = gl2.createFramebuffer();
      if (!texture || !fbo) return null;

      gl2.activeTexture(gl2.TEXTURE0);
      gl2.bindTexture(gl2.TEXTURE_2D, texture);
      gl2.texParameteri(gl2.TEXTURE_2D, gl2.TEXTURE_MIN_FILTER, filtering);
      gl2.texParameteri(gl2.TEXTURE_2D, gl2.TEXTURE_MAG_FILTER, filtering);
      gl2.texParameteri(gl2.TEXTURE_2D, gl2.TEXTURE_WRAP_S, gl2.CLAMP_TO_EDGE);
      gl2.texParameteri(gl2.TEXTURE_2D, gl2.TEXTURE_WRAP_T, gl2.CLAMP_TO_EDGE);
      gl2.texImage2D(gl2.TEXTURE_2D, 0, internalFormat, w, h, 0, gl2.RGBA, texType, null);

      gl2.bindFramebuffer(gl2.FRAMEBUFFER, fbo);
      gl2.framebufferTexture2D(gl2.FRAMEBUFFER, gl2.COLOR_ATTACHMENT0, gl2.TEXTURE_2D, texture, 0);
      gl2.viewport(0, 0, w, h);
      gl2.clearColor(0, 0, 0, 0);
      gl2.clear(gl2.COLOR_BUFFER_BIT);

      const status = gl2.checkFramebufferStatus(gl2.FRAMEBUFFER);
      gl2.bindFramebuffer(gl2.FRAMEBUFFER, null);
      if (status !== gl2.FRAMEBUFFER_COMPLETE) {
        gl2.deleteTexture(texture);
        gl2.deleteFramebuffer(fbo);
        return null;
      }
      return { texture, fbo, width: w, height: h };
    };

    const createDoubleFBO = (w: number, h: number, filtering: number): DoubleFBO | null => {
      const first = createFBO(w, h, filtering);
      const second = createFBO(w, h, filtering);
      if (!first || !second) return null;
      const dfbo: DoubleFBO = {
        read: first,
        write: second,
        swap() {
          const tmp = dfbo.read;
          dfbo.read = dfbo.write;
          dfbo.write = tmp;
        },
      };
      return dfbo;
    };

    const programs = {
      splat: createProgram(SPLAT_FRAG),
      curl: createProgram(CURL_FRAG),
      vorticity: createProgram(VORTICITY_FRAG),
      divergence: createProgram(DIVERGENCE_FRAG),
      clear: createProgram(CLEAR_FRAG),
      pressure: createProgram(PRESSURE_FRAG),
      gradientSubtract: createProgram(GRADIENT_SUBTRACT_FRAG),
      advection: createProgram(ADVECTION_FRAG),
      display: createProgram(DISPLAY_FRAG),
    };

    if (Object.values(programs).some((p) => !p)) return;

    const isMobile = window.innerWidth < 812;
    const simRes = isMobile ? 16 : 50;
    const dyeRes = isMobile ? 64 : 256;
    const force = 1.0;
    const radius = isMobile ? 0.13 : 0.16;
    const curlStrength = 2.4;
    const swirlIterations = 3;
    const pressureDissipation = 0.0;
    const densityDissipation = isMobile ? 0.95 : 0.956;
    const velocityDissipation = 0.93;
    const intensity = 0.022;

    const aspect = window.innerWidth / Math.max(window.innerHeight + 400, 1);
    const simW = Math.max(16, Math.round(simRes * aspect));
    const simH = simRes;
    const dyeW = Math.max(64, Math.round(dyeRes * aspect));
    const dyeH = dyeRes;

    const velocity = createDoubleFBO(simW, simH, filter);
    const density = createDoubleFBO(dyeW, dyeH, filter);
    const pressure = createDoubleFBO(simW, simH, gl2.NEAREST);
    const divergence = createFBO(simW, simH, gl2.NEAREST);
    const curl = createFBO(simW, simH, gl2.NEAREST);

    if (!velocity || !density || !pressure || !divergence || !curl) return;

    const quad = gl2.createBuffer();
    gl2.bindBuffer(gl2.ARRAY_BUFFER, quad);
    gl2.bufferData(
      gl2.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl2.STATIC_DRAW
    );

    const blit = (target: SingleFBO | null) => {
      if (target) {
        gl2.bindFramebuffer(gl2.FRAMEBUFFER, target.fbo);
        gl2.viewport(0, 0, target.width, target.height);
      } else {
        gl2.bindFramebuffer(gl2.FRAMEBUFFER, null);
        gl2.viewport(0, 0, canvas.width, canvas.height);
      }
      gl2.drawArrays(gl2.TRIANGLES, 0, 6);
    };

    const bindTex = (unit: number, tex: WebGLTexture) => {
      gl2.activeTexture(gl2.TEXTURE0 + unit);
      gl2.bindTexture(gl2.TEXTURE_2D, tex);
    };

    const resize = () => {
      const dpr = 0.5;
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    };
    resize();

    const splats: Splat[] = [];
    let lastX = 0;
    let lastY = 0;
    let hasMoved = false;
    let activeUntil = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (document.documentElement.classList.contains("nav")) return;
      const x = e.clientX;
      const y = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        lastX = x;
        lastY = y;
        return;
      }
      const prevX = lastX;
      const prevY = lastY;
      const dx = Math.max(-65, Math.min(65, x - prevX));
      const dy = Math.max(-65, Math.min(65, y - prevY));
      lastX = x;
      lastY = y;
      if (dx === 0 && dy === 0) return;

      const dist = Math.hypot(dx, dy);
      const subSteps = dist > 26 ? Math.min(3, Math.ceil(dist / 22)) : 1;
      for (let i = 1; i <= subSteps; i++) {
        const t = i / subSteps;
        const sx = prevX + (x - prevX) * t;
        const sy = prevY + (y - prevY) * t;
        splats.push({
          mouseX: sx / Math.max(window.innerWidth, 1),
          mouseY: 1 - sy / Math.max(window.innerHeight, 1),
          velocityX: (dx / subSteps) * force,
          velocityY: (-dy / subSteps) * force,
        });
      }
      activeUntil = performance.now() + 3200;
      if (!rafId) rafId = window.requestAnimationFrame(step);
    };

    const useProg = (p: NonNullable<ReturnType<typeof createProgram>>, tw: number, th: number) => {
      gl2.useProgram(p.prog);
      gl2.bindBuffer(gl2.ARRAY_BUFFER, quad);
      gl2.enableVertexAttribArray(p.aPosition);
      gl2.vertexAttribPointer(p.aPosition, 2, gl2.FLOAT, false, 0, 0);
      if (p.uniforms.texelSize) {
        gl2.uniform2f(p.uniforms.texelSize, 1 / tw, 1 / th);
      }
    };

    const step = (now: number) => {
      rafId = 0;
      const menuOpen = document.documentElement.classList.contains("nav");
      if (menuOpen) {
        splats.length = 0;
        gl2.bindFramebuffer(gl2.FRAMEBUFFER, null);
        gl2.clearColor(0, 0, 0, 0);
        gl2.clear(gl2.COLOR_BUFFER_BIT);
        return;
      }

      gl2.disable(gl2.BLEND);

      while (splats.length > 0) {
        const s = splats.pop()!;
        const speed = Math.hypot(s.velocityX, s.velocityY);
        const sp = programs.splat!;
        useProg(sp, simW, simH);
        gl2.uniform1f(sp.uniforms.aspectRatio, window.innerWidth / Math.max(window.innerHeight, 1));
        gl2.uniform2f(sp.uniforms.uPointer, s.mouseX, s.mouseY);
        gl2.uniform1f(sp.uniforms.uRadius, radius / 100);
        gl2.uniform3f(sp.uniforms.uColor, s.velocityX, s.velocityY, 0);

        bindTex(0, velocity.read.texture);
        gl2.uniform1i(sp.uniforms.uTarget, 0);
        blit(velocity.write);
        velocity.swap();

        useProg(sp, dyeW, dyeH);
        gl2.uniform1f(sp.uniforms.aspectRatio, window.innerWidth / Math.max(window.innerHeight, 1));
        gl2.uniform2f(sp.uniforms.uPointer, s.mouseX, s.mouseY);
        gl2.uniform1f(sp.uniforms.uRadius, radius / 100);
        gl2.uniform3f(sp.uniforms.uColor, s.velocityX, s.velocityY, Math.min(26, speed * 0.75 + 2.5));
        bindTex(0, density.read.texture);
        gl2.uniform1i(sp.uniforms.uTarget, 0);
        blit(density.write);
        density.swap();
      }

      // Curl
      const cp = programs.curl!;
      useProg(cp, simW, simH);
      bindTex(0, velocity.read.texture);
      gl2.uniform1i(cp.uniforms.uVelocity, 0);
      blit(curl);

      // Vorticity
      const vp = programs.vorticity!;
      useProg(vp, simW, simH);
      bindTex(0, velocity.read.texture);
      gl2.uniform1i(vp.uniforms.uVelocity, 0);
      bindTex(1, curl.texture);
      gl2.uniform1i(vp.uniforms.uCurl, 1);
      gl2.uniform1f(vp.uniforms.uCurlValue, curlStrength);
      gl2.uniform1f(vp.uniforms.dt, 0.016);
      blit(velocity.write);
      velocity.swap();

      // Divergence
      const dp = programs.divergence!;
      useProg(dp, simW, simH);
      bindTex(0, velocity.read.texture);
      gl2.uniform1i(dp.uniforms.uVelocity, 0);
      blit(divergence);

      // Clear pressure
      const clp = programs.clear!;
      useProg(clp, simW, simH);
      bindTex(0, pressure.read.texture);
      gl2.uniform1i(clp.uniforms.uTexture, 0);
      gl2.uniform1f(clp.uniforms.uClearValue, pressureDissipation);
      blit(pressure.write);
      pressure.swap();

      // Jacobi pressure solver
      const pp = programs.pressure!;
      useProg(pp, simW, simH);
      bindTex(1, divergence.texture);
      gl2.uniform1i(pp.uniforms.uDivergence, 1);
      for (let i = 0; i < swirlIterations; i++) {
        bindTex(0, pressure.read.texture);
        gl2.uniform1i(pp.uniforms.uPressure, 0);
        blit(pressure.write);
        pressure.swap();
      }

      // Gradient subtract
      const gp = programs.gradientSubtract!;
      useProg(gp, simW, simH);
      bindTex(0, pressure.read.texture);
      gl2.uniform1i(gp.uniforms.uPressure, 0);
      bindTex(1, velocity.read.texture);
      gl2.uniform1i(gp.uniforms.uVelocity, 1);
      blit(velocity.write);
      velocity.swap();

      // Advect velocity & density
      const ap = programs.advection!;
      useProg(ap, simW, simH);
      bindTex(0, velocity.read.texture);
      gl2.uniform1i(ap.uniforms.uVelocity, 0);
      gl2.uniform1i(ap.uniforms.uSource, 0);
      gl2.uniform1f(ap.uniforms.dt, 0.016);
      gl2.uniform1f(ap.uniforms.uDissipation, velocityDissipation);
      blit(velocity.write);
      velocity.swap();

      useProg(ap, simW, simH);
      bindTex(0, velocity.read.texture);
      gl2.uniform1i(ap.uniforms.uVelocity, 0);
      bindTex(1, density.read.texture);
      gl2.uniform1i(ap.uniforms.uSource, 1);
      gl2.uniform1f(ap.uniforms.dt, 0.016);
      gl2.uniform1f(ap.uniforms.uDissipation, densityDissipation);
      blit(density.write);
      density.swap();

      // Composite via mix-blend-mode: difference over black identity background
      const disp = programs.display!;
      gl2.disable(gl2.BLEND);
      gl2.bindFramebuffer(gl2.FRAMEBUFFER, null);
      gl2.clearColor(0, 0, 0, 1);
      gl2.clear(gl2.COLOR_BUFFER_BIT);

      const isLight = document.documentElement.classList.contains("light");
      useProg(disp, canvas.width, canvas.height);
      bindTex(0, density.read.texture);
      gl2.uniform1i(disp.uniforms.tFluid, 0);
      gl2.uniform1f(disp.uniforms.uIntensity, intensity);
      if (isLight) {
        // Warm pale gray exclusion-blends over #efeae1 into silky obsidian ink swirls
        gl2.uniform3f(disp.uniforms.uColor, 228 / 255, 224 / 255, 217 / 255);
      } else {
        // #ece8e1 exclusion-blends over #0c0c0d into smooth bone swirls without dark edge halos
        gl2.uniform3f(disp.uniforms.uColor, 236 / 255, 232 / 255, 225 / 255);
      }
      blit(null);

      if (now < activeUntil) {
        rafId = window.requestAnimationFrame(step);
      } else {
        gl2.clearColor(0, 0, 0, 0);
        gl2.clear(gl2.COLOR_BUFFER_BIT);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="fluidCanvas" className="fluid-canvas" aria-hidden="true" />;
}
