"use client";

import { useEffect, useState } from "react";
import styles from "./Footer.module.css";
import { Cpu, Terminal, ShieldAlert } from "lucide-react";

interface FooterProps {
  currentDimension: "doodle" | "tech" | "verse";
}

export default function Footer({ currentDimension }: FooterProps) {
  const [logs, setLogs] = useState<string[]>([
    "SYS_INIT // BOOTSTRAPPING CODES...",
    "SECURE DIRECTORY STACK SYNCED TO 'd:/ARBI'",
    "WEBGL_CORE_SPEED // STABLE AT 60FPS",
    "ANALYTICS_CORE // LISTENING TO ACTIVE FLUX",
  ]);

  const mockTelemetryLogPool = [
    "SUBNET_SCAN // NODE 0x3F9A INJECTED SUCCESS",
    "METALLIC_CORE // SPECULAR RECOMPILATION COMPLETE",
    "DATA_INTEGRITY // CHECK PASSED: 99.982% RAW",
    "CLIENT_PIPELINE // SECURE CHANNEL ESTABLISHED",
    "PREDICTIVE_ENGINE // FORECAST RESOLUTION: 0.04ms",
    "WEBGL_GARBAGE_COLLECT // DISPOSED 14 METALLIC MESHES",
    "COMPRESSION_HUB // PIPELINE LATENCY AT 14ms",
    "ARBI_NODE_TUNNEL // RSA HANDSHAKE RENEWED",
  ];

  // Roll telemetry logs automatically
  useEffect(() => {
    const interval = setInterval(() => {
      setLogs((prev) => {
        // Fetch random new log
        const randomLog =
          mockTelemetryLogPool[Math.floor(Math.random() * mockTelemetryLogPool.length)];
        const nextLogs = [...prev, randomLog];
        // Keep the last 4 logs visible
        if (nextLogs.length > 4) {
          nextLogs.shift();
        }
        return nextLogs;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const isTechMode = currentDimension === "tech";

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand Info */}
          <div className={styles.brandColumn}>
            <a href="#" className={styles.logo}>
              <Cpu
                size={22}
                style={{
                  color: currentDimension === "tech"
                    ? "var(--color-cyan)"
                    : currentDimension === "verse"
                    ? "#facc15"
                    : "#18181b",
                  filter: currentDimension === "tech"
                    ? "drop-shadow(0 0 5px var(--color-cyan))"
                    : currentDimension === "verse"
                    ? "drop-shadow(0 0 5px #facc15)"
                    : "none",
                  transition: "color 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              />
              <span className={styles.logoText}>ARBI</span>
              <span className={styles.logoDot}></span>
            </a>
            <p className={styles.brandDesc}>
              Advanced Research Business Intelligence. Synthesizing data engineering and bespoke immersive web architecture.
            </p>

            {/* Telemetry Console */}
            <div className={styles.telemetryPanel}>
              <div className={styles.telemetryHeader}>
                <span>Operational Telemetry Stream</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  <Terminal size={10} />
                  <span>SYNC ACTIVE</span>
                </div>
              </div>
              <div className={styles.telemetryStream}>
                {logs.map((log, idx) => {
                  const isSys = log.includes("INIT") || log.includes("SECURE");
                  return (
                    <div key={idx} className={`${styles.telemetryLine} ${isSys ? styles.telemetryErr : ""}`}>
                      <span>&gt;</span>
                      <span>{log}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Links Grid */}
          <div className={styles.linksGrid}>
            {/* Column 1 */}
            <div className={styles.linkGroup}>
              <span className={styles.groupTitle}>Core Suite</span>
              <ul className={styles.linksList}>
                <li><a href="#services" className={styles.link}>Analytics Core</a></li>
                <li><a href="#services" className={styles.link}>3D Architectural Web</a></li>
                <li><a href="#services" className={styles.link}>Market Research Core</a></li>
                <li><a href="#services" className={styles.link}>Digital Dominance Suite</a></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div className={styles.linkGroup}>
              <span className={styles.groupTitle}>Company</span>
              <ul className={styles.linksList}>
                <li><a href="#" className={styles.link}>About Intelligence</a></li>
                <li><a href="#" className={styles.link}>Operational Blog</a></li>
                <li><a href="#" className={styles.link}>System Readouts</a></li>
                <li><a href="#" className={styles.link}>Intellectual Property</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className={styles.linkGroup}>
              <span className={styles.groupTitle}>Security Hub</span>
              <ul className={styles.linksList}>
                <li><a href="#" className={styles.link}>Data Protection Act</a></li>
                <li><a href="#" className={styles.link}>Direct encryption</a></li>
                <li><a href="#" className={styles.link}>Client Handshake</a></li>
                <li><a href="#" className={styles.link}>GDPR Protocol</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className={styles.bottomBar}>
          <span className={styles.copyright}>
            &copy; {new Date().getFullYear()} ARBI Intelligence. All rights secured via Quantum Cryptography.
          </span>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Terms of Deployment</a>
            <a href="#" className={styles.bottomLink}>Handshake Protocol</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
