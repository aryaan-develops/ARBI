import styles from "./Hero.module.css";
import HeroCanvas3D from "./HeroCanvas3D";
import { ArrowRight, Terminal, Sparkles } from "lucide-react";

interface HeroProps {
  currentDimension: "doodle" | "tech" | "verse";
  isGlitching: boolean;
}

export default function Hero({ currentDimension, isGlitching }: HeroProps) {
  const isDoodle = currentDimension === "doodle";

  return (
    <section className={styles.heroSection}>
      {/* 3D WebGL background */}
      <HeroCanvas3D currentDimension={currentDimension} isGlitching={isGlitching} />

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
            <Sparkles 
              size={12} 
              style={{ 
                color: isDoodle ? "#18181b" : "var(--color-cyan)", 
                transition: "color 0.8s ease" 
              }} 
            />
            <span>BI & 3D Web Architecture v2.4</span>
          </div>

          {/* High-Impact Headline */}
          <h1 className={styles.headline}>
            <span className={styles.word} style={{ "--word-index": 0 } as React.CSSProperties}>Transforming</span>{" "}
            <span className={styles.word} style={{ "--word-index": 1 } as React.CSSProperties}>Complex</span>{" "}
            <span className={styles.word} style={{ "--word-index": 2 } as React.CSSProperties}>Data</span> <br />
            <span className={styles.word} style={{ "--word-index": 3 } as React.CSSProperties}>Into</span>{" "}
            <span className={`${styles.word} ${styles.headlineGradient}`} style={{ "--word-index": 4 } as React.CSSProperties}>Digital Dominance</span>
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
              <Terminal 
                size={16} 
                style={{ 
                  color: isDoodle ? "#18181b" : "var(--color-cyan)", 
                  transition: "color 0.8s ease" 
                }} 
              />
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
