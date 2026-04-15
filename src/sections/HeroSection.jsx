import { useEffect, useRef, memo } from "react";
import { gsap } from "gsap";
import { useTypingEffect } from "../hooks/useTypingEffect";
import profileImg from "../assets/profile.png";

const ROLES = [
  "Full Stack Developer",
  "React Native App Developer",
  "Next.js Specialist",
  "Open Source Contributor",
];

function initCanvas(canvas) {
  const ctx = canvas.getContext("2d", { alpha: true });
  let W = (canvas.width = window.innerWidth);
  let H = (canvas.height = window.innerHeight);
  let raf;
  let active = true;

  const COUNT = Math.min(35, Math.floor((W * H) / 24000));
  const particles = Array.from({ length: COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    r: Math.random() * 1.5 + 0.5,
    a: Math.random() * 0.4 + 0.1,
  }));

  const resize = () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };
  window.addEventListener("resize", resize, { passive: true });

  const draw = () => {
    if (!active) return;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fillStyle = `rgba(139,92,246,${p.a})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);

  return () => {
    active = false;
    window.removeEventListener("resize", resize);
    cancelAnimationFrame(raf);
  };
}

const HeroSection = memo(function HeroSection() {
  const typed = useTypingEffect(ROLES, 75, 40, 2000);
  const canRef = useRef(null);
  const secRef = useRef(null);
  const els = useRef([]);

  useEffect(() => {
    if (canRef.current) return initCanvas(canRef.current);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(els.current[0], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(els.current[1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4")
        .fromTo(els.current[2], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
        .fromTo(els.current[3], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo(els.current[4], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.35")
        .fromTo(
          els.current[5],
          { opacity: 0, scale: 0.85, rotate: -6 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1.0, ease: "back.out(1.4)" },
          "-=1.0"
        );
    }, secRef);
    return () => ctx.revert();
  }, []);

  const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  const ref = (i) => (el) => { els.current[i] = el; };

  return (
    <section
      id="hero"
      ref={secRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#03030a]"
    >
      {/* Canvas particles */}
      <canvas ref={canRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="glow-orb glow-orb-1" aria-hidden="true" />
      <div className="glow-orb glow-orb-2" aria-hidden="true" />
      <div className="glow-orb glow-orb-3" aria-hidden="true" />

      {/* wrap = proven CSS class: max-width 1280px, margin auto, padding 0 2rem */}
      <div className="wrap relative z-10">
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "4rem",
            flexWrap: "wrap",
          }}
        >
          {/* ── LEFT: Text Content ── */}
          <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: 0 }}>

            {/* Badge */}
            <div ref={ref(0)} style={{ opacity: 0, marginBottom: "2rem" }}>
              <div className="badge-live">
                <span className="dot" />
                Available for opportunities
              </div>
            </div>

            {/* Name */}
            <div ref={ref(1)} style={{ opacity: 0, marginBottom: "1.5rem" }}>
              <p style={{
                color: "var(--text-m)",
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "0.95rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}>
                👋 Hello, I'm
              </p>
              <h1 style={{
                fontSize: "clamp(3rem, 6vw, 5rem)",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "var(--head)",
              }}>
                Amin <span className="gt-purple">Sheikh</span>
              </h1>
            </div>

            {/* Typing Role */}
            <div ref={ref(2)} style={{ opacity: 0, marginBottom: "2rem" }}>
              <p style={{
                fontSize: "clamp(1rem, 2vw, 1.45rem)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                color: "var(--text)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                flexWrap: "wrap",
              }}>
                <span className="gt-mix">{typed}</span>
                <span className="t-cursor" aria-hidden="true" />
              </p>
            </div>

            {/* Description */}
            <div ref={ref(3)} style={{ opacity: 0, marginBottom: "2.5rem" }}>
              <p style={{
                fontSize: "1rem",
                color: "var(--text)",
                lineHeight: 1.85,
                maxWidth: "520px",
              }}>
                Passionate about building{" "}
                <strong style={{ color: "var(--head)", fontWeight: 600 }}>
                  scalable web &amp; mobile apps
                </strong>{" "}
                with modern tech. 6+ months of real-world internship experience,
                delivering production-grade projects used by thousands.
              </p>
            </div>

            {/* CTA Buttons */}
            <div ref={ref(4)} style={{ opacity: 0, display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button className="btn btn-solid" style={{ display: "flex", alignItems: "center", gap: "8px" }} onClick={() => go("#projects")}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
                View Projects
              </button>
              <button className="btn btn-ghost" style={{ display: "flex", alignItems: "center", gap: "8px" }} onClick={() => go("#contact")}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Contact Me
              </button>
            </div>
          </div>

          {/* ── RIGHT: Profile Picture ── */}
          <div
            ref={ref(5)}
            style={{ opacity: 0, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
          >
            <div className="profile-wrap">
              <div className="profile-glow" />
              <div className="profile-ring" />
              <div className="profile-inner">
                <img
                  src={profileImg}
                  alt="Amin Sheikh — Full Stack Developer"
                  loading="eager"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="profile-badge">
                <span className="num">6+</span>
                <span style={{ fontSize: "0.65rem", opacity: 0.9 }}>Months XP</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
});

export default HeroSection;
