import styles from "./Hero.module.css";
import HeroCanvas3D from "./HeroCanvas3D";
import { ArrowRight, Terminal, Sparkles } from "lucide-react";

interface HeroProps {
  isTechMode: boolean;
}

export default function Hero({ isTechMode }: HeroProps) {
  return (
    <section className={styles.heroSection}>
      {/* 3D WebGL background */}
      <HeroCanvas3D isTechMode={isTechMode} />

      {/* Cyber Grid Lines overlay for modern digital texture */}
      <div className={styles.gridOverlay}></div>

      {/* Ambient glowing radial shapes in background */}
      <div className="ambient-glow-cyan" style={{ top: "15%", left: "10%" }}></div>
      <div className="ambient-glow-violet" style={{ bottom: "10%", right: "5%" }}></div>

      <div className={styles.heroContainer}>
        {/* Left Side Content Container */}
        <div className={styles.contentWrapper}>
          {/* Cyber Active System Badge */}
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            <Sparkles size={12} style={{ color: "var(--color-cyan)" }} />
            <span>BI & 3D Web Architecture v2.4</span>
          </div>

          {/* High-Impact Headline */}
          <h1 className={styles.headline}>
            Transforming Complex Data <br />
            Into <span className={styles.headlineGradient}>Digital Dominance</span>
          </h1>

          {/* Premium Subheadline */}
          <p className={styles.subheadline}>
            ARBI designs and engineers bespoke 3D WebGL interfaces, high-fidelity market intelligence engines, and premium data products for enterprise giants aiming to command their vertical.
          </p>

          {/* High-converting dual CTA button set */}
          <div className={styles.buttonGroup}>
            <a href="#contact" className="btn btn-primary">
              Deploy Your Vision
              <ArrowRight size={16} />
            </a>
            <a href="#services" className="btn btn-secondary">
              <Terminal size={16} style={{ color: "var(--color-cyan)" }} />
              Explore Structure
            </a>
          </div>

          {/* Premium Cyber Terminal Readouts */}
          <div className={styles.statusReadouts}>
            <div className={styles.statusItem}>
              <span className={styles.statusLabel}>3D WebGL Core</span>
              <span className={styles.statusValue}>ONLINE // ACTIVE</span>
            </div>
            <div className={styles.statusItem}>
              <span className={styles.statusLabel}>Neural Grids</span>
              <span className={styles.statusValue}>DRIFT: 0.003y</span>
            </div>
            <div className={styles.statusItem}>
              <span className={styles.statusLabel}>Data Integrity</span>
              <span className={styles.statusValue}>99.982% RAW</span>
            </div>
          </div>
        </div>

        {/* Right side is intentionally left open so the 3D chrome rings drift and connect nodes in plain view */}
        <div></div>
      </div>
    </section>
  );
}
