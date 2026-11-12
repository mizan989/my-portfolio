"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import gsap from "gsap";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

interface NavProps {
  onToast: (msg: string) => void;
}

export default function Nav({ onToast }: NavProps) {
  const [isLight, setIsLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [logoClicks, setLogoClicks] = useState(0);

  const menuRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<number>(0);

  const restoreStage = useCallback((restoreScroll: boolean) => {
    const stage = document.getElementById("site-stage");
    const stageInner = document.getElementById("stage-inner");
    const stageFrame = document.getElementById("stage-frame");
    const bg = document.getElementById("gm-stage-bg");
    const menu = menuRef.current;

    if (stage) {
      stage.classList.remove("is-open");
      gsap.set(stage, {
        clearProps:
          "position,top,left,width,height,overflow,zIndex,transform,transformOrigin,borderRadius,pointerEvents,boxShadow",
      });
    }
    if (stageInner) {
      gsap.set(stageInner, { clearProps: "transform,opacity" });
    }
    if (stageFrame) {
      gsap.set(stageFrame, { clearProps: "opacity" });
    }
    if (bg) {
      gsap.set(bg, { autoAlpha: 0, visibility: "hidden" });
    }
    if (menu) {
      gsap.set(menu, { autoAlpha: 0, pointerEvents: "none" });
    }

    document.body.style.minHeight = "";
    document.documentElement.classList.remove("nav");

    if (restoreScroll) {
      window.scrollTo(0, savedScrollYRef.current);
    }

    const lenis = (window as any).__lenis;
    if (lenis) lenis.start();
  }, []);

  const openMenuAnim = useCallback(() => {
    const stage = document.getElementById("site-stage");
    const stageInner = document.getElementById("stage-inner");
    const stageFrame = document.getElementById("stage-frame");
    const bg = document.getElementById("gm-stage-bg");
    const nav = document.getElementById("nav");
    const menu = menuRef.current;
    if (!menu) return;

    const lenis = (window as any).__lenis;
    if (lenis) lenis.stop();

    const savedY = window.scrollY || window.pageYOffset || 0;
    savedScrollYRef.current = savedY;

    const isMobile = window.innerWidth <= 812;
    const shiftX = isMobile ? "-100vw" : "-40vw";
    const items = menu.querySelectorAll(".gm-anim");

    gsap.killTweensOf([stage, stageInner, stageFrame, bg, nav, menu, items]);

    document.documentElement.classList.add("nav");

    if (stage) {
      const stageHeight = stage.scrollHeight;
      document.body.style.minHeight = `${stageHeight}px`;
      stage.classList.add("is-open");
      gsap.set(stage, {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100svh",
        overflow: "hidden",
        zIndex: 1005,
        transformOrigin: "50% 50%",
        x: 0,
        scale: 1,
        borderRadius: "0vw",
        boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
        pointerEvents: "none",
      });
    }

    if (stageInner) {
      gsap.set(stageInner, { y: -savedY, opacity: 1 });
    }

    if (stageFrame) {
      gsap.set(stageFrame, { opacity: 0 });
    }

    if (bg) {
      gsap.set(bg, { autoAlpha: 0 });
    }

    gsap.set(menu, { pointerEvents: "none", autoAlpha: 0 });
    gsap.set(items, { x: "-100%", opacity: 0 });

    const tl = gsap.timeline({
      defaults: { duration: 0.92, ease: "expo.inOut" },
    });

    if (bg) {
      tl.to(bg, { autoAlpha: 1, duration: 0.72, ease: "power2.out" }, 0);
    }

    if (stage) {
      tl.to(
        stage,
        {
          borderRadius: "1.3889vw",
          scale: 0.9,
          x: shiftX,
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.45)",
          pointerEvents: "none",
        },
        0
      );
    }

    if (stageFrame) {
      tl.to(
        stageFrame,
        {
          opacity: 1,
          duration: 0.78,
          ease: "power2.inOut",
        },
        0.06
      );
    }

    if (nav) {
      nav.classList.add("menu-open");
      tl.to(
        nav,
        {
          autoAlpha: 0,
          x: shiftX,
          scale: 0.9,
          pointerEvents: "none",
        },
        0
      );
    }

    tl.to(menu, { autoAlpha: 1, pointerEvents: "auto" }, 0).to(
      items,
      {
        x: 0,
        opacity: 1,
        stagger: 0.016,
        pointerEvents: "auto",
      },
      0.04
    );
  }, []);

  const closeMenu = useCallback(
    (onAfterClose?: () => void) => {
      setMenuOpen(false);

      const stage = document.getElementById("site-stage");
      const stageInner = document.getElementById("stage-inner");
      const stageFrame = document.getElementById("stage-frame");
      const bg = document.getElementById("gm-stage-bg");
      const nav = document.getElementById("nav");
      const menu = menuRef.current;
      const items = menu ? menu.querySelectorAll(".gm-anim") : null;
      const duration = onAfterClose ? 0.58 : 0.85;

      gsap.killTweensOf([stage, stageInner, stageFrame, bg, nav, menu, items]);

      const tl = gsap.timeline({
        defaults: { duration, ease: "expo.inOut" },
        onComplete: () => {
          restoreStage(true);
          if (nav) {
            nav.classList.remove("menu-open");
            gsap.set(nav, {
              clearProps: "transform,opacity,visibility,pointerEvents",
            });
          }
          onAfterClose?.();
        },
      });

      if (items && items.length > 0) {
        tl.to(
          items,
          {
            x: "-100%",
            opacity: 0,
            stagger: { each: 0.01, from: "end" },
            duration: duration * 0.65,
          },
          0
        );
      }

      if (menu) {
        tl.to(
          menu,
          {
            autoAlpha: 0,
            pointerEvents: "none",
            duration: duration * 0.72,
          },
          0
        );
      }

      if (stageFrame) {
        tl.to(
          stageFrame,
          {
            opacity: 0,
            duration: duration * 0.55,
            ease: "power2.out",
          },
          0
        );
      }

      if (bg) {
        tl.to(
          bg,
          {
            autoAlpha: 0,
            duration: duration * 0.85,
          },
          0.08
        );
      }

      if (stage) {
        tl.to(
          stage,
          {
            x: 0,
            scale: 1,
            borderRadius: "0vw",
            boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
          },
          0
        );
      }

      if (nav) {
        tl.to(
          nav,
          {
            autoAlpha: 1,
            x: 0,
            scale: 1,
            pointerEvents: "auto",
          },
          0
        );
      }
    },
    [restoreStage]
  );

  useEffect(() => {
    const html = document.documentElement;
    setIsLight(html.classList.contains("light"));

    const nav = document.getElementById("nav");
    const progress = document.getElementById("progress");
    const sections = document.querySelectorAll("section[id]");

    if (progress) gsap.set(progress, { scaleX: 0 });

    const onScroll = () => {
      if (document.documentElement.classList.contains("nav")) return;
      const y = window.scrollY || window.pageYOffset;
      if (nav) nav.classList.toggle("float", y > 40);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && max > 0) {
        gsap.to(progress, {
          scaleX: y / max,
          duration: 0.2,
          ease: "none",
          transformOrigin: "left",
        });
      }

      let cur = "hero";
      sections.forEach((s) => {
        const el = s as HTMLElement;
        if (y >= el.offsetTop - 220) cur = el.id;
      });
      setActiveSection(cur);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, closeMenu]);

  const handleThemeChange = useCallback((nextTheme: "light" | "dark") => {
    const nextLight = nextTheme === "light";
    setIsLight(nextLight);
    try {
      localStorage.setItem("ak-theme", nextTheme);
    } catch {}
  }, []);

  const toggleMenu = () => {
    if (menuOpen) {
      closeMenu();
    } else {
      setMenuOpen(true);
      openMenuAnim();
    }
  };

  const scrollToTarget = (target: string) => {
    const runScroll = () => {
      if (typeof (window as any).goTo === "function") {
        (window as any).goTo(target);
      } else {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (menuOpen) {
      closeMenu(runScroll);
    } else {
      runScroll();
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    e.preventDefault();
    scrollToTarget(target);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToTarget("#hero");
    const nextClicks = logoClicks + 1;
    setLogoClicks(nextClicks);
    if (nextClicks >= 5) {
      const accents = [
        "#ece8e1",
        "#9db4ff",
        "#9fe6c0",
        "#ffb38a",
        "#e7a6ff",
      ];
      const a = accents[(nextClicks - 5) % accents.length];
      document.documentElement.style.setProperty("--accent", a);
      if (nextClicks === 5) onToast("Accent unlocked ✦");
    }
  };

  return (
    <>
      <div id="gm-stage-bg" className="gm-stage-bg" aria-hidden="true" />

      <nav id="nav" aria-label="Main navigation">
        <div className="nav-bg" aria-hidden="true"></div>
        <a
          href="#hero"
          className="nav-logo"
          id="logo"
          onClick={handleLogoClick}
        >
          Md Mizan
        </a>
        <div className="nav-actions">
          <AnimatedThemeToggler
            className="nav-theme"
            id="theme-toggle"
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            aria-pressed={isLight}
            title="Toggle theme"
            duration={450}
            theme={isLight ? "light" : "dark"}
            onThemeChange={handleThemeChange}
          />
          <button
            id="nav-burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="gm-backdrop"
          aria-hidden="true"
          onClick={() => closeMenu()}
        />
      )}

      <nav
        id="menu"
        ref={menuRef}
        className="gm-menu"
        aria-label="Menu drawer"
        aria-hidden={!menuOpen}
      >
        <div className="gm-controls">
          <AnimatedThemeToggler
            className="nav-theme gm-theme"
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            aria-pressed={isLight}
            title="Toggle theme"
            duration={450}
            theme={isLight ? "light" : "dark"}
            onThemeChange={handleThemeChange}
          />
          <button
            type="button"
            className="gm-close"
            aria-label="Close menu"
            onClick={() => closeMenu()}
          >
            <span>✕</span>
          </button>
        </div>

        <div className="gm-wrapper">
          <div className="gm-group">
            <div className="gm-heading gm-anim">Sitemap</div>
            <div className="gm-items">
              <div
                className={`gm-item gm-anim ${activeSection === "hero" ? "active" : ""}`}
              >
                <a href="#hero" onClick={(e) => handleNavClick(e, "#hero")}>
                  <span>Home</span>
                </a>
              </div>
              <div
                className={`gm-item gm-anim ${activeSection === "about" ? "active" : ""}`}
              >
                <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>
                  <span>About</span>
                </a>
              </div>
              <div
                className={`gm-item gm-anim ${activeSection === "skills" ? "active" : ""}`}
              >
                <a href="#skills" onClick={(e) => handleNavClick(e, "#skills")}>
                  <span>Skills</span>
                </a>
              </div>
              <div
                className={`gm-item gm-anim ${activeSection === "work" ? "active" : ""}`}
              >
                <a href="#work" onClick={(e) => handleNavClick(e, "#work")}>
                  <span>Work</span>
                </a>
              </div>
              <div
                className={`gm-item gm-anim ${activeSection === "journey" ? "active" : ""}`}
              >
                <a href="#journey" onClick={(e) => handleNavClick(e, "#journey")}>
                  <span>Journey</span>
                </a>
              </div>
              <div
                className={`gm-item gm-anim ${activeSection === "contact" ? "active" : ""}`}
              >
                <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")}>
                  <span>Contact</span>
                </a>
              </div>
            </div>
          </div>

          <div className="gm-group">
            <div className="gm-heading gm-anim">Selected Projects</div>
            <div className="gm-items">
              <div className="gm-item gm-anim">
                <a
                  href="#work"
                  onClick={(e) => handleNavClick(e, "#work .panel:nth-of-type(1)")}
                >
                  <span>CyberSentinel</span>
                </a>
              </div>
              <div className="gm-item gm-anim">
                <a
                  href="#work"
                  onClick={(e) => handleNavClick(e, "#work .panel:nth-of-type(2)")}
                >
                  <span>NoVAult</span>
                </a>
              </div>
              <div className="gm-item gm-anim">
                <a
                  href="#work"
                  onClick={(e) => handleNavClick(e, "#work .panel:nth-of-type(3)")}
                >
                  <span>LooseNotion</span>
                </a>
              </div>
            </div>
          </div>

          <div className="gm-group">
            <div className="gm-heading gm-anim">Follow</div>
            <div className="gm-items">
              <div className="gm-item gm-anim">
                <a
                  href="https://github.com/mizan989"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GitHub</span>
                </a>
              </div>
              <div className="gm-item gm-anim">
                <a
                  href="https://www.linkedin.com/in/mizann989/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>LinkedIn</span>
                </a>
              </div>
              <div className="gm-item gm-anim">
                <a
                  href="https://x.com/mizanmohammadd"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>X (Twitter)</span>
                </a>
              </div>
              <div className="gm-item gm-anim">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </div>

          <div className="gm-cta-wrap gm-anim">
            <button
              type="button"
              className="nav-cta gm-cta"
              data-cursor="SEND"
              onClick={() => scrollToTarget("#contact")}
            >
              Hire me
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
