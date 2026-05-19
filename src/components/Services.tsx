"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./Services.module.css";
import { Database, Globe, Cpu } from "lucide-react";

interface ServicesProps {
  currentDimension: "doodle" | "tech" | "verse";
}

export default function Services({ currentDimension }: ServicesProps) {
  const [activePoint, setActivePoint] = useState<{ x: number; y: number; val: number } | null>(null);
  const [dataPoints, setDataPoints] = useState([
    { x: 30, y: 140, val: 24.5 },
    { x: 90, y: 90, val: 56.8 },
    { x: 150, y: 110, val: 42.1 },
    { x: 210, y: 50, val: 89.4 },
    { x: 270, y: 70, val: 74.2 },
    { x: 330, y: 30, val: 98.7 },
  ]);

  const currentDimensionRef = useRef(currentDimension);

  useEffect(() => {
    currentDimensionRef.current = currentDimension;
  }, [currentDimension]);

  const isTechMode = currentDimension === "tech";

  // SVG Chart undulating values
  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints((prev) =>
        prev.map((pt, i) => {
          if (i === 0 || i === prev.length - 1) return pt;
          const delta = (Math.random() - 0.5) * 14;
          const newY = Math.max(30, Math.min(150, pt.y + delta));
          const newVal = Math.round((200 - newY) * 0.6 * 10) / 10;
          return { ...pt, y: newY, val: newVal };
        })
      );
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  // Card perspective tilt logic
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window)
    ) {
      return;
    }

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 7;
    const rotateY = ((x - centerX) / centerX) * 7;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    card.style.setProperty("--mouse-x", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.setProperty("--mouse-x", "50%");
    card.style.setProperty("--mouse-y", "50%");
  };

  // HTML5 Canvas 3D Perspective double-core setup
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const rotation = useRef({ x: 0.6, y: 0.6 });
  const targetRotation = useRef({ x: 0.6, y: 0.6 });

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const octaVertices = [
      [0, 1.25, 0],     // 0: Top
      [1.25, 0, 0],     // 1: Right
      [0, 0, -1.25],    // 2: Back
      [-1.25, 0, 0],    // 3: Left
      [0, 0, 1.25],     // 4: Front
      [0, -1.25, 0]     // 5: Bottom
    ];

    const octaEdges = [
      [0, 1], [0, 2], [0, 3], [0, 4], 
      [5, 1], [5, 2], [5, 3], [5, 4], 
      [1, 2], [2, 3], [3, 4], [4, 1]  
    ];

    const cubeVertices = [
      [-0.45, -0.45, -0.45], [0.45, -0.45, -0.45], [0.45, 0.45, -0.45], [-0.45, 0.45, -0.45],
      [-0.45, -0.45, 0.45], [0.45, -0.45, 0.45], [0.45, 0.45, 0.45], [-0.45, 0.45, 0.45]
    ];

    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const project = (x: number, y: number, z: number) => {
      const distance = 2.6;
      const fov = 170;
      const projectedX = (x * fov) / (z + distance) + width / 2;
      const projectedY = (y * fov) / (z + distance) + height / 2;
      return { x: projectedX, y: projectedY, depth: z };
    };

    const rotateX = (x: number, y: number, z: number, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x, y * cos - z * sin, y * sin + z * cos];
    };

    const rotateY = (x: number, y: number, z: number, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x * cos + z * sin, y, -x * sin + z * cos];
    };

    // 3-Way Dimensional transition state LERPs
    let doodleFactor = currentDimensionRef.current === "doodle" ? 1.0 : 0.0;
    let techFactor = currentDimensionRef.current === "tech" ? 1.0 : 0.0;
    let verseFactor = currentDimensionRef.current === "verse" ? 1.0 : 0.0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Lerp transition factors smoothly
      const activeDim = currentDimensionRef.current;
      const targetDoodle = activeDim === "doodle" ? 1.0 : 0.0;
      const targetTech = activeDim === "tech" ? 1.0 : 0.0;
      const targetVerse = activeDim === "verse" ? 1.0 : 0.0;

      doodleFactor += (targetDoodle - doodleFactor) * 0.055;
      techFactor += (targetTech - techFactor) * 0.055;
      verseFactor += (targetVerse - verseFactor) * 0.055;

      rotation.current.x += (targetRotation.current.x - rotation.current.x) * 0.05;
      rotation.current.y += (targetRotation.current.y - rotation.current.y) * 0.05;

      if (!isDragging.current) {
        targetRotation.current.x += 0.003;
        targetRotation.current.y += 0.004;
      }

      // 1. Draw dynamic background alignment orbits (Dotted in doodle, solid faint in tech, long-dashed in verse)
      if (verseFactor > 0.45) {
        ctx.setLineDash([6, 3]);
      } else if (doodleFactor > 0.45) {
        ctx.setLineDash([4, 4]);
      } else {
        ctx.setLineDash([]);
      }

      const gridR = Math.round(24 * doodleFactor + 56 * techFactor + 250 * verseFactor);
      const gridG = Math.round(24 * doodleFactor + 189 * techFactor + 204 * verseFactor);
      const gridB = Math.round(27 * doodleFactor + 248 * techFactor + 21 * verseFactor);
      const gridA = 0.16 * doodleFactor + 0.02 * techFactor + 0.12 * verseFactor;
      ctx.strokeStyle = `rgba(${gridR}, ${gridG}, ${gridB}, ${gridA})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 75, 0, Math.PI * 2);
      ctx.stroke();

      // Clear dash for core wireframes
      ctx.setLineDash([]);

      // 2. Project vertices of both objects
      const octaProjected = octaVertices.map((v) => {
        let [rx, ry, rz] = rotateX(v[0], v[1], v[2], rotation.current.x);
        [rx, ry, rz] = rotateY(rx, ry, rz, rotation.current.y);
        return project(rx, ry, rz);
      });

      const cubeProjected = cubeVertices.map((v) => {
        let [rx, ry, rz] = rotateX(v[0], v[1], v[2], -rotation.current.x * 1.4);
        [rx, ry, rz] = rotateY(rx, ry, rz, -rotation.current.y * 1.4);
        return project(rx, ry, rz);
      });

      // 3. Draw outer Octahedron edges (Chromatic-aberration split in Verse, Glowing Cyan in Tech, Dark Ink in Doodle)
      if (verseFactor > 0.05) {
        // Cyan Offset
        ctx.strokeStyle = `rgba(34, 211, 238, ${verseFactor})`;
        ctx.lineWidth = 3.2 * verseFactor;
        octaEdges.forEach(([start, end]) => {
          ctx.beginPath();
          ctx.moveTo(octaProjected[start].x + 2, octaProjected[start].y + 2);
          ctx.lineTo(octaProjected[end].x + 2, octaProjected[end].y + 2);
          ctx.stroke();
        });

        // Magenta Offset
        ctx.strokeStyle = `rgba(236, 72, 153, ${verseFactor})`;
        ctx.lineWidth = 3.2 * verseFactor;
        octaEdges.forEach(([start, end]) => {
          ctx.beginPath();
          ctx.moveTo(octaProjected[start].x - 2, octaProjected[start].y - 2);
          ctx.lineTo(octaProjected[end].x - 2, octaProjected[end].y - 2);
          ctx.stroke();
        });
      }

      const octR = Math.round(24 * doodleFactor + 56 * techFactor + 250 * verseFactor);
      const octG = Math.round(24 * doodleFactor + 189 * techFactor + 204 * verseFactor);
      const octB = Math.round(27 * doodleFactor + 248 * techFactor + 21 * verseFactor);
      const octA = 0.65 * doodleFactor + 0.85 * techFactor + 0.9 * verseFactor;
      
      ctx.strokeStyle = `rgba(${octR}, ${octG}, ${octB}, ${octA})`;
      ctx.lineWidth = 1.8 * doodleFactor + 1.8 * techFactor + 2.5 * verseFactor;
      
      if (techFactor > 0.05) {
        ctx.shadowColor = "rgba(56, 189, 248, 0.4)";
        ctx.shadowBlur = 8 * techFactor;
      }

      octaEdges.forEach(([start, end]) => {
        ctx.beginPath();
        ctx.moveTo(octaProjected[start].x, octaProjected[start].y);
        ctx.lineTo(octaProjected[end].x, octaProjected[end].y);
        ctx.stroke();
      });
      ctx.shadowBlur = 0;

      // 4. Draw inner Cube edges (Chromatic-aberration split in Verse, Glowing Violet in Tech, Charcoal in Doodle)
      if (verseFactor > 0.05) {
        // Cyan Offset
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.7 * verseFactor})`;
        ctx.lineWidth = 2.0 * verseFactor;
        cubeEdges.forEach(([start, end]) => {
          ctx.beginPath();
          ctx.moveTo(cubeProjected[start].x + 1.5, cubeProjected[start].y + 1.5);
          ctx.lineTo(cubeProjected[end].x + 1.5, cubeProjected[end].y + 1.5);
          ctx.stroke();
        });

        // Magenta Offset
        ctx.strokeStyle = `rgba(236, 72, 153, ${0.7 * verseFactor})`;
        ctx.lineWidth = 2.0 * verseFactor;
        cubeEdges.forEach(([start, end]) => {
          ctx.beginPath();
          ctx.moveTo(cubeProjected[start].x - 1.5, cubeProjected[start].y - 1.5);
          ctx.lineTo(cubeProjected[end].x - 1.5, cubeProjected[end].y - 1.5);
          ctx.stroke();
        });
      }

      const cubeR = Math.round(82 * doodleFactor + 124 * techFactor + 236 * verseFactor);
      const cubeG = Math.round(82 * doodleFactor + 58 * techFactor + 72 * verseFactor);
      const cubeB = Math.round(91 * doodleFactor + 237 * techFactor + 153 * verseFactor);
      const cubeA = 0.65 * doodleFactor + 0.85 * techFactor + 0.9 * verseFactor;

      ctx.strokeStyle = `rgba(${cubeR}, ${cubeG}, ${cubeB}, ${cubeA})`;
      ctx.lineWidth = 1.2 * doodleFactor + 1.2 * techFactor + 1.8 * verseFactor;

      if (techFactor > 0.05) {
        ctx.shadowColor = "rgba(124, 58, 237, 0.3)";
        ctx.shadowBlur = 4 * techFactor;
      }

      cubeEdges.forEach(([start, end]) => {
        ctx.beginPath();
        ctx.moveTo(cubeProjected[start].x, cubeProjected[start].y);
        ctx.lineTo(cubeProjected[end].x, cubeProjected[end].y);
        ctx.stroke();
      });
      ctx.shadowBlur = 0;

      // 5. Draw joints (Hollow white in Doodle, Solid glowing points in Tech, Halftone comic yellow/magenta in Verse)
      octaProjected.forEach((node) => {
        if (verseFactor > 0.45) {
          ctx.fillStyle = "#facc15";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 6.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (doodleFactor > 0.45) {
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(56, 189, 248, 0.95)";
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      cubeProjected.forEach((node) => {
        if (verseFactor > 0.45) {
          ctx.fillStyle = "#ec4899";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (doodleFactor > 0.45) {
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#52525b";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(124, 58, 237, 0.9)";
          ctx.beginPath();
          ctx.arc(node.x, node.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;

      targetRotation.current.y += deltaX * 0.008;
      targetRotation.current.x += deltaY * 0.008;

      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const pathD = dataPoints
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  return (
    <section id="services" className={styles.servicesSection}>
      <div className="container">
        {/* Core Pillars Section Header */}
        <div className={styles.headerWrapper}>
          <div className={styles.badge}>
            Intelligence Suite & Development Architecture
          </div>
          <h2 className={styles.title}>
            Bespoke Engineering <span className="gradient-text-cyan-indigo">Pillars</span>
          </h2>
          <p className={styles.subtitle}>
            We deploy specialized expertise to dismantle enterprise bottlenecks and forge digital monopolies. Data, code, and immersive design synced in perfect harmony.
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div className={styles.bentoGrid}>
          
          {/* Card 1: Advanced Analytics Engines */}
          <div
            className={styles.card}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>
                <Database size={24} style={{ color: "var(--color-cyan)" }} />
              </div>
              <h3 className={styles.cardTitle}>Advanced Analytics Engines</h3>
              <p className={styles.cardDesc}>
                High-fidelity BI consulting, predictive custom algorithms, and real-time dashboard configurations to unlock massive operational arbitrage.
              </p>
            </div>

            {/* SVG undulating graph visual */}
            <div className={styles.visualContainer}>
              <div className={styles.chartContainer}>
                <div className={styles.chartStats}>
                  <div className={styles.chartItem}>
                    <span className={styles.chartLabel}>Stream Throughput</span>
                    <span className={styles.chartValue} style={{ display: "block" }}>1.4 GB/s</span>
                  </div>
                  <div className={styles.chartItem} style={{ textAlign: "right" }}>
                    <span className={styles.chartLabel}>Hover Active Node</span>
                    <span className={styles.chartValue} style={{ display: "block", color: "var(--color-violet)" }}>
                      {activePoint ? `${activePoint.val}%` : "HOVER NODE"}
                    </span>
                  </div>
                </div>

                <svg width="100%" height="120" viewBox="0 0 360 160" style={{ overflow: "visible" }}>
                  {/* Adaptive grid helper lines */}
                  <line x1="0" y1="40" x2="360" y2="40" stroke="var(--glass-border)" strokeWidth="1" />
                  <line x1="0" y1="80" x2="360" y2="80" stroke="var(--glass-border)" strokeWidth="1" />
                  <line x1="0" y1="120" x2="360" y2="120" stroke="var(--glass-border)" strokeWidth="1" />

                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d={`${pathD} L 330 160 L 30 160 Z`}
                    fill="url(#chartGradient)"
                    style={{ transition: "all 0.5s ease" }}
                  />

                  <path
                    d={pathD}
                    fill="none"
                    stroke={currentDimension === "verse" ? "var(--color-indigo)" : "var(--color-cyan)"}
                    strokeWidth={currentDimension === "verse" ? "3.5" : "2.5"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ 
                      filter: currentDimension === "tech" 
                        ? "drop-shadow(0 0 4px rgba(56, 189, 248, 0.4))" 
                        : currentDimension === "verse"
                        ? "drop-shadow(3px 3px 0px #000)" 
                        : "none"
                    }}
                  />

                  {dataPoints.map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.x}
                      cy={pt.y}
                      r={activePoint && activePoint.x === pt.x ? 7 : 4}
                      fill={
                        currentDimension === "verse"
                          ? (activePoint && activePoint.x === pt.x ? "#facc15" : "#ec4899")
                          : currentDimension === "tech"
                          ? (activePoint && activePoint.x === pt.x ? "var(--color-violet)" : "var(--color-cyan)")
                          : "#ffffff"
                      }
                      stroke={
                        currentDimension === "verse"
                          ? "#000000"
                          : currentDimension === "tech"
                          ? "#050505"
                          : "#18181b"
                      }
                      strokeWidth={
                        currentDimension === "verse"
                          ? "3"
                          : currentDimension === "tech"
                          ? "2"
                          : "3"
                      }
                      style={{ cursor: "pointer", transition: "all 0.25s ease" }}
                      onMouseEnter={() => setActivePoint({ x: pt.x, y: pt.y, val: pt.val })}
                      onMouseLeave={() => setActivePoint(null)}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: High-Fidelity 3D Architecture */}
          <div
            className={`${styles.card} ${styles.cardViolet}`}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>
                <Cpu size={24} style={{ color: "var(--color-violet)" }} />
              </div>
              <h3 className={styles.cardTitle}>High-Fidelity 3D Architecture</h3>
              <p className={styles.cardDesc}>
                State-of-the-art WebGL interactive designs and immersive 3D architectures built with bespoke raw code. Captivate users, boost engagement, and maximize conversions.
              </p>
            </div>

            {/* Standalone Orbiting Double-Core Crystal Cage */}
            <div className={styles.visualContainer}>
              <canvas ref={canvasRef} className={styles.wireframeCanvas}></canvas>
              <div className={styles.interactionHint}>
                <span>DRAG ORBIT // CRYSTAL ENERGY CORE</span>
              </div>
            </div>
          </div>

          {/* Card 3: Full Digital Scaling Support */}
          <div
            className={styles.card}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>
                <Globe size={24} style={{ color: "var(--color-cyan)" }} />
              </div>
              <h3 className={styles.cardTitle}>Full Digital Scaling Support</h3>
              <p className={styles.cardDesc}>
                Deep market research, precise audience targeting, and high-impact custom pipelines to convert premium enterprise leads and establish dominant digital networks.
              </p>
            </div>

            {/* Metrics visualizers */}
            <div className={styles.visualContainer}>
              <div className={styles.metricsWrapper}>
                <div className={styles.metricRow}>
                  <div className={styles.metricMeta}>
                    <span className={styles.metricTitle}>Conversion Lift</span>
                    <span className={styles.metricNum}>+318.4%</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressBar} style={{ width: "86%" }}></div>
                  </div>
                </div>

                <div className={styles.metricRow}>
                  <div className={styles.metricMeta}>
                    <span className={styles.metricTitle}>Data Compression Ratio</span>
                    <span className={styles.metricNum}>12.4 : 1</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressBar} style={{ width: "94%" }}></div>
                  </div>
                </div>

                <div className={styles.metricRow}>
                  <div className={styles.metricMeta}>
                    <span className={styles.metricTitle}>Enterprise Arbitrage</span>
                    <span className={styles.metricNum}>14.2x ROI</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressBar} style={{ width: "80%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
