"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./DimensionalAnomalies.module.css";

interface Anomaly {
  id: string;
  type: "doodle" | "verse";
  top: number;
  left: number;
  scale: number;
  rotation: number;
  contentIdx: number;
}

interface DimensionalAnomaliesProps {
  currentDimension: "doodle" | "tech" | "verse";
}

const doodleTexts = [
  "y = mx + b",
  "[DRAFT_SYNC_FAIL]",
  "[COORD_TENSOR: X_89_Y_14]",
  "Δx · Δp ≥ ℏ/2",
  "SYS_CORE_v2.4_OUTLINE",
  "d:/ARBI/src/app/page.tsx",
];

const verseTexts = [
  "*GLITCH*",
  "*ZIP*",
  "*R-1610*",
  "!BZZT!",
  "*THWIP*",
  "*ANOMALY*",
];

export default function DimensionalAnomalies({ currentDimension }: DimensionalAnomaliesProps) {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Anomalies cycle loop
    const triggerAnomaly = () => {
      // Choose which anomaly type to leak
      let type: "doodle" | "verse" = "verse";
      if (currentDimension === "verse") {
        type = "doodle"; // Doodle blueprint leaks into spider-verse
      } else if (currentDimension === "tech") {
        type = Math.random() > 0.5 ? "doodle" : "verse"; // Both leak into cyberpunk core
      } else {
        type = "verse"; // Spider-verse leaks into doodle blueprint
      }

      const id = Math.random().toString(36).substring(2, 9);
      const top = Math.floor(Math.random() * 70) + 12; // Stay between 12% and 82% top
      const left = Math.floor(Math.random() * 75) + 5;  // Stay between 5% and 80% left
      const scale = Math.round((0.8 + Math.random() * 0.45) * 100) / 100;
      const rotation = Math.floor(Math.random() * 20) - 10; // -10 to 10 deg
      const contentIdx = Math.floor(Math.random() * 6);

      const newAnomaly: Anomaly = {
        id,
        type,
        top,
        left,
        scale,
        rotation,
        contentIdx,
      };

      setAnomalies((prev) => {
        // Enforce a strict maximum concurrency limit of 3 concurrent anomalies
        const active = [...prev, newAnomaly];
        if (active.length > 3) {
          active.shift();
        }
        return active;
      });

      // Self-destruct anomaly after 1.8s
      setTimeout(() => {
        setAnomalies((prev) => prev.filter((a) => a.id !== id));
      }, 1800);
    };

    // Sporadic random interval loops between 1.8s and 3.4s
    const startTimer = () => {
      const randomInterval = Math.floor(Math.random() * 1600) + 1800;
      intervalRef.current = setTimeout(() => {
        triggerAnomaly();
        startTimer();
      }, randomInterval);
    };

    startTimer();

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [currentDimension]);

  return (
    <div className={styles.anomaliesOverlay} aria-hidden="true">
      {anomalies.map((anomaly) => {
        const isDoodleType = anomaly.type === "doodle";
        const customStyle = {
          top: `${anomaly.top}%`,
          left: `${anomaly.left}%`,
          transform: `scale(${anomaly.scale}) rotate(${anomaly.rotation}deg)`,
        };

        return (
          <div
            key={anomaly.id}
            className={`${styles.anomalyCard} ${
              isDoodleType ? styles.anomalyDoodle : styles.anomalyVerse
            }`}
            style={customStyle}
          >
            {isDoodleType ? (
              /* Doodle blueprint sketchy leak components */
              <div className={styles.doodleContent}>
                {anomaly.contentIdx % 2 === 0 ? (
                  /* Random Sketched Vector SVG Graphic */
                  <div className={styles.doodleVector}>
                    <svg width="45" height="35" viewBox="0 0 45 35" fill="none" stroke="currentColor" strokeWidth="1.5">
                      {anomaly.contentIdx === 0 ? (
                        <>
                          {/* Sketched math grid/coordinates */}
                          <path d="M5 25 L40 25 M35 20 L40 25 L35 30" />
                          <path d="M10 5 L10 30 M5 10 L10 5 L15 10" />
                          <path d="M10 25 Q20 10, 35 15" strokeDasharray="2,2" />
                          <text x="35" y="10" fontSize="6" fontFamily="monospace">x</text>
                        </>
                      ) : (
                        <>
                          {/* Sketched drafting box and vectors */}
                          <rect x="5" y="5" width="22" height="22" strokeDasharray="3,2" />
                          <path d="M27 16 L38 28 M34 28 L38 28 L38 24" />
                          <circle cx="27" cy="16" r="2.5" fill="#ffffff" stroke="currentColor" />
                          <text x="30" y="12" fontSize="5" fontFamily="monospace">v1</text>
                        </>
                      )}
                    </svg>
                  </div>
                ) : (
                  /* Raw math blueprint formulas */
                  <div className={styles.doodleText}>
                    {doodleTexts[anomaly.contentIdx]}
                  </div>
                )}
                {/* Visual grid watermark anchors */}
                <span className={styles.draftAnchor}></span>
              </div>
            ) : (
              /* Spider-Verse comic halftone pop-art leak components */
              <div className={styles.verseContent}>
                <div className={styles.halftoneOverlay}></div>
                {anomaly.contentIdx === 0 ? (
                  /* Multi-vertex comic starburst svg burst */
                  <div className={styles.starburstWrapper}>
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="currentColor">
                      <path d="M30 0 L33 22 L51 9 L38 30 L60 30 L38 34 L51 51 L30 38 L30 60 L27 38 L9 51 L22 34 L0 30 L22 30 L9 9 L27 22 Z" />
                    </svg>
                    <span className={styles.starburstText}>*POP*</span>
                  </div>
                ) : (
                  /* Skewed block pop-art warning */
                  <div className={styles.verseText}>
                    {verseTexts[anomaly.contentIdx]}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
