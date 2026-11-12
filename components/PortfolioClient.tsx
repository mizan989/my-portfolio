"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "@/lib/SplitText";

import Atmosphere from "./Atmosphere";
import Loader from "./Loader";
import Nav from "./Nav";
import Hero from "./Hero";
import Marquee from "./Marquee";
import About from "./About";
import Services from "./Services";
import Work from "./Work";
import MoreProjects from "./MoreProjects";
import Publications from "./Publications";
import Contact from "./Contact";
import Footer from "./Footer";
import EasterEggs from "./EasterEggs";
import FluidCursor from "./FluidCursor";
import Scrollbar from "./Scrollbar";

export default function PortfolioClient() {
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMsg(null);
    }, 2600);
  }, []);

  // Set up Lenis & GSAP plugins
  useEffect(() => {
    const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const html = document.documentElement;

    if (FINE) html.classList.add("fine");
    if (!REDUCE) html.classList.add("fx");

    gsap.registerPlugin(ScrollTrigger);
    if (SplitText) {
      gsap.registerPlugin(SplitText);
    }

    let lenis: Lenis | null = null;
    if (!REDUCE) {
      lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 1,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      (window as any).__lenis = lenis;
      window.dispatchEvent(new CustomEvent("lenis-ready"));

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis?.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    (window as any).goTo = (sel: string) => {
      const el = document.querySelector(sel);
      if (!el) return;
      if (lenis) {
        lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth" });
      }
    };

    // Spotlight tracking
    if (!REDUCE) {
      const spot = document.getElementById("spot");
      const hero = document.getElementById("hero");

      const onMouseMove = (e: MouseEvent) => {
        if (spot) {
          spot.style.setProperty("--mx", `${e.clientX}px`);
          spot.style.setProperty("--my", `${e.clientY}px`);
        }
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });

      const onHeroEnter = () => {
        if (spot) spot.style.opacity = "1";
      };
      const onHeroLeave = () => {
        if (spot) spot.style.opacity = "0";
      };

      if (hero) {
        hero.addEventListener("mouseenter", onHeroEnter);
        hero.addEventListener("mouseleave", onHeroLeave);
      }
    }

    // Magnetic buttons & links
    if (FINE && !REDUCE) {
      const magnetics = document.querySelectorAll(
        ".btn,.nav-cta,.f-submit,.nav-link,.social"
      );

      magnetics.forEach((el) => {
        const s =
          el.classList.contains("nav-link") || el.classList.contains("social")
            ? 0.25
            : 0.4;

        const onMouseMove = (e: Event) => {
          const mouseEvent = e as MouseEvent;
          const r = (el as HTMLElement).getBoundingClientRect();
          const dx = (mouseEvent.clientX - (r.left + r.width / 2)) * s;
          const dy = (mouseEvent.clientY - (r.top + r.height / 2)) * s;
          gsap.to(el, {
            x: dx,
            y: dy,
            duration: 0.4,
            ease: "power3.out",
          });
        };

        const onMouseLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.4)",
          });
        };

        el.addEventListener("mousemove", onMouseMove);
        el.addEventListener("mouseleave", onMouseLeave);
      });
    }

    return () => {
      lenis?.destroy();
      (window as any).__lenis = null;
    };
  }, []);

  // Build ScrollTrigger and start reveals after loader
  const startReveals = useCallback(() => {
    const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;

    if (REDUCE) {
      document.querySelectorAll(".anim").forEach((e) => {
        (e as HTMLElement).style.opacity = "1";
      });
      return;
    }

    // Hero Reveal timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (SplitText) {
      try {
        const sp = new SplitText(".hero-line > span", {
          type: "chars",
          charsClass: "char",
        });
        gsap.set(sp.chars, {
          yPercent: 120,
          opacity: 0,
          filter: "blur(12px)",
        });
        tl.to(
          sp.chars,
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            stagger: 0.035,
          },
          0
        );
      } catch (err) {
        tl.from(".hero-line > span", { yPercent: 120, opacity: 0, duration: 1, stagger: 0.1 }, 0);
      }
    } else {
      tl.from(".hero-line > span", { yPercent: 120, opacity: 0, duration: 1, stagger: 0.1 }, 0);
    }

    tl.to(".hero-sub", { opacity: 1, y: 0, duration: 0.8 }, 0.5)
      .to(".hero-actions", { opacity: 1, y: 0, duration: 0.8 }, 0.65)
      .to(".hero-top .mono,.hero-eyebrow", { opacity: 1, y: 0, duration: 0.7, stagger: 0.05 }, 0.4);

    gsap.set(".hero-sub,.hero-actions", { y: 18 });
    gsap.set(".hero-top .mono,.hero-eyebrow", { y: -8 });

    // Scroll-driven story
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero depth on scroll
      gsap.to(".hero-inner", {
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
        yPercent: 14,
        scale: 0.94,
        opacity: 0.35,
        filter: "blur(3px)",
        ease: "none",
        transformOrigin: "left bottom",
      });

      // Section header lines draw in
      gsap.utils.toArray<HTMLElement>(".sec-line").forEach((l) => {
        gsap.from(l, {
          scaleX: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: l, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>(".sec-title").forEach((t) => {
        gsap.from(t, {
          yPercent: 110,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: t, start: "top 88%" },
        });
      });

      // About: statement word-by-word
      const hello = document.getElementById("about-hello");
      if (hello && SplitText) {
        try {
          const hs = new SplitText(hello, {
            type: "words",
            wordsClass: "word",
          });
          gsap.from(hs.words, {
            yPercent: 120,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.04,
            scrollTrigger: { trigger: hello, start: "top 82%" },
          });
        } catch {}
      }

      // Counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = +(el.dataset.count || 0);
        const suf = el.dataset.suffix || "";
        const o = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(o, {
              v: end,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = Math.round(o.v) + suf;
              },
            });
          },
        });
      });

      // Timeline rows
      gsap.fromTo(
        ".t-row",
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".timeline", start: "top 82%" },
        }
      );

      // About body + certs
      gsap.to(".about-body", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-body", start: "top 86%" },
      });
      gsap.set(".about-body", { y: 16 });

      gsap.to(".certs .cert", {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: ".certs", start: "top 90%" },
      });
      gsap.set(".certs .cert", { y: 14 });

      // Portrait reveal
      gsap.from("#portrait", {
        clipPath: "inset(100% 0 0 0)",
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: "#portrait", start: "top 85%" },
      });

      // Services rows
      gsap.utils.toArray<HTMLElement>(".svc-row").forEach((row) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 86%" },
        });
        tl.to(row, { opacity: 1, duration: 0.1 })
          .from(
            row.querySelector(".svc-name"),
            {
              xPercent: -4,
              opacity: 0,
              skewX: 4,
              duration: 0.8,
              ease: "power3.out",
            },
            0
          )
          .from(
            row.querySelectorAll(".svc-tag"),
            {
              y: 14,
              opacity: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: "power2.out",
            },
            0.15
          )
          .from(
            row.querySelector(".svc-num"),
            { opacity: 0, duration: 0.5 },
            0
          );
      });

      // Work panels
      gsap.utils.toArray<HTMLElement>(".panel").forEach((panel) => {
        const phone = panel.querySelector(".phone");
        const mark = panel.querySelector(".panel-bgmark");

        if (FINE) {
          gsap.fromTo(
            phone,
            { y: 26 },
            {
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        } else {
          gsap.fromTo(
            phone,
            { rotateY: -16, rotateX: 7, y: 26 },
            {
              rotateY: 10,
              rotateX: -4,
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }

        gsap.fromTo(
          mark,
          { yPercent: 18 },
          {
            yPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );

        const info = panel.querySelector(".panel-info");
        if (info) {
          const ptl = gsap.timeline({
            scrollTrigger: { trigger: panel, start: "top 60%" },
          });

          ptl.from(
            panel.querySelector(".ph-stage"),
            {
              rotationX: 16,
              y: 80,
              opacity: 0,
              transformOrigin: "50% 100%",
              duration: 1.1,
              ease: "power3.out",
            },
            0
          )
            .from(
              info.querySelector(".panel-num"),
              { opacity: 0, x: -14, duration: 0.5, ease: "power2.out" },
              0.1
            )
            .from(
              info.querySelector(".panel-title"),
              {
                opacity: 0,
                yPercent: 40,
                duration: 0.7,
                ease: "power3.out",
              },
              "-=.2"
            )
            .from(
              info.querySelector(".panel-desc"),
              { opacity: 0, y: 18, duration: 0.6, ease: "power2.out" },
              "-=.35"
            )
            .from(
              info.querySelectorAll(".panel-tag"),
              {
                opacity: 0,
                y: 12,
                scale: 0.9,
                duration: 0.4,
                stagger: 0.05,
                ease: "back.out(1.7)",
              },
              "-=.3"
            )
            .from(
              info.querySelectorAll(".panel-links .btn"),
              {
                opacity: 0,
                y: 12,
                duration: 0.45,
                stagger: 0.08,
                ease: "power2.out",
              },
              "-=.2"
            );
        }
      });

      // Mini projects
      gsap.to(".mini", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".mini-grid", start: "top 85%" },
      });
      gsap.set(".mini", { y: 30 });

      gsap.to(".mini-head", {
        opacity: 1,
        duration: 0.6,
        scrollTrigger: { trigger: ".mini-head", start: "top 90%" },
      });

      // Contact
      const ch = document.getElementById("contact-head");
      if (ch && SplitText) {
        try {
          const cs = new SplitText(ch, {
            type: "words",
            wordsClass: "word",
          });
          gsap.from(cs.words, {
            yPercent: 115,
            opacity: 0,
            duration: 0.9,
            ease: "power4.out",
            stagger: 0.06,
            scrollTrigger: { trigger: ch, start: "top 80%" },
          });
        } catch {}
      }

      gsap.to(".contact-sub,.socials .social,.form .f-field,.form .f-submit", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: "#contact", start: "top 60%" },
      });
      gsap.set(".contact-sub,.socials .social,.form .f-field,.form .f-submit", {
        y: 20,
      });

      gsap.fromTo(
        ".contact-glow",
        { scale: 0.6, opacity: 0.4 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#contact",
            start: "top bottom",
            end: "center center",
            scrub: true,
          },
        }
      );

      // Footer letters separate on scroll
      const fw = document.getElementById("foot-word");
      if (fw && SplitText) {
        try {
          const fs = new SplitText(fw, {
            type: "chars",
            charsClass: "fchar",
          });
          gsap.fromTo(
            fs.chars,
            {
              x: (i: number) => (i - (fs.chars.length - 1) / 2) * -5,
            },
            {
              x: (i: number) => (i - (fs.chars.length - 1) / 2) * 16,
              ease: "none",
              scrollTrigger: {
                trigger: "footer",
                start: "top bottom",
                end: "bottom bottom",
                scrub: 0.8,
              },
            }
          );
        } catch {}
      }
    });

    // 3D tilt interactions
    if (FINE && !REDUCE) {
      document.querySelectorAll<HTMLElement>(".panel-visual").forEach((pv) => {
        const mark = pv.querySelector<HTMLElement>(".panel-bgmark");
        const phone = pv.querySelector<HTMLElement>(".phone");
        if (!phone) return;

        const ry = gsap.quickTo(phone, "rotationY", {
          duration: 0.7,
          ease: "power3.out",
        });
        const rx = gsap.quickTo(phone, "rotationX", {
          duration: 0.7,
          ease: "power3.out",
        });
        const sc = gsap.quickTo(phone, "scale", {
          duration: 0.6,
          ease: "power3.out",
        });

        const glares = Array.from(
          pv.querySelectorAll<HTMLElement>(".ph-glare")
        ).map((g) =>
          gsap.quickTo(g, "xPercent", { duration: 0.8, ease: "power2.out" })
        );

        const mx = mark
          ? gsap.quickTo(mark, "x", { duration: 1, ease: "power3.out" })
          : null;
        const my = mark
          ? gsap.quickTo(mark, "y", { duration: 1, ease: "power3.out" })
          : null;

        const onMouseMove = (e: MouseEvent) => {
          const r = pv.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;

          ry(nx * 24);
          rx(-ny * 18);
          sc(1.03);

          glares.forEach((g) => g(nx * 140));

          if (mx && my) {
            mx(nx * -34);
            my(ny * -24);
          }
        };

        const onMouseLeave = () => {
          ry(0);
          rx(0);
          sc(1);
          glares.forEach((g) => g(0));
          if (mx && my) {
            mx(0);
            my(0);
          }
        };

        pv.addEventListener("mousemove", onMouseMove);
        pv.addEventListener("mouseleave", onMouseLeave);
      });

      document.querySelectorAll<HTMLElement>(".mini").forEach((card) => {
        const rY = gsap.quickTo(card, "rotationY", {
          duration: 0.5,
          ease: "power2.out",
        });
        const rX = gsap.quickTo(card, "rotationX", {
          duration: 0.5,
          ease: "power2.out",
        });
        const yy = gsap.quickTo(card, "y", {
          duration: 0.5,
          ease: "power2.out",
        });

        const onMouseMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          rY(nx * 9);
          rX(-ny * 7);
          yy(-6);
        };

        const onMouseLeave = () => {
          rY(0);
          rX(0);
          yy(0);
        };

        card.addEventListener("mousemove", onMouseMove);
        card.addEventListener("mouseleave", onMouseLeave);
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      {/* Background atmosphere */}
      <Atmosphere />

      {/* Giats-style Navier-Stokes fluid cursor trail & floating scrollbar */}
      <FluidCursor />
      <Scrollbar />

      {/* Loader */}
      <Loader onLoaded={startReveals} />

      {/* Easter Eggs (Design grid, toasts, konami) */}
      <EasterEggs toastMsg={toastMsg} onToast={showToast} />

      {/* Navigation */}
      <Nav onToast={showToast} />

      {/* Main Content Stage (scales cleanly when giats-style menu opens) */}
      <div id="site-stage" className="site-stage">
        <div id="stage-inner" className="stage-inner">
          <main id="main">
            <Hero onToast={showToast} />
            <Marquee />
            <About />
            <Services />
            <Work />
            <MoreProjects />
            <Publications />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </div>
        <div id="stage-frame" className="stage-frame" aria-hidden="true" />
      </div>
    </>
  );
}

