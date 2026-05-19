"use client";

import { useState, useEffect, useRef } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [isTechMode, setIsTechMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const [triggerScan, setTriggerScan] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const hasInteractedRef = useRef(false);

  // 10-Second Compile Ticker
  useEffect(() => {
    // Start automated progress compilation ticker
    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (timerRef.current) clearInterval(timerRef.current);
          
          // Trigger the metamorphosis scan beam if not already tech mode
          if (!isTechMode && !hasInteractedRef.current) {
            triggerMetamorphosis(true);
          }
          return 100;
        }
        return prev + 1; // 1% every 100ms = 100% in 10 seconds
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTechMode]);

  // Metamorphosis laser sweep and theme flip trigger
  const triggerMetamorphosis = (targetState: boolean) => {
    setTriggerScan(true);
    // Align theme flip with the scan beam sweeping the middle of the viewport (approx 400ms)
    setTimeout(() => {
      setIsTechMode(targetState);
      if (targetState) {
        setProgress(100);
      } else {
        setProgress(0);
      }
    }, 450);

    // Turn off scan beam overlay once animation finishes (1s)
    setTimeout(() => {
      setTriggerScan(false);
    }, 1000);
  };

  // Manual Toggle override
  const handleToggle = () => {
    hasInteractedRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    triggerMetamorphosis(!isTechMode);
  };

  return (
    <div className={isTechMode ? "modeTech" : "modeDoodle"} style={{ position: "relative", width: "100%", overflowX: "hidden" }}>
      {/* Dynamic Scan line sweeps during compilation transformation */}
      {triggerScan && <div className="scanBeam" />}

      {/* Blueprint compilation HUD overlay (Doodle mode only) */}
      {!isTechMode && (
        <div className="compilerHud">
          <div className="compilerHeader">
            <span>BLUEPRINT COMPILER v2.4</span>
            <span className="blink">COMPILING CORE...</span>
          </div>
          <div className="compilerProgressBarTrack">
            <div className="compilerProgressBar" style={{ width: `${progress}%` }} />
          </div>
          <div className="compilerFooter">
            <span>COMPILING: {progress}%</span>
            <span>ETA: {((100 - progress) / 10).toFixed(1)}s</span>
          </div>
        </div>
      )}

      {/* Premium Glass Sticky Navigation Header */}
      <Header isTechMode={isTechMode} onToggle={handleToggle} />

      {/* Main Agency Sections */}
      <main style={{ flex: 1, width: "100%" }}>
        {/* WebGL Hero Panel with deep multi-layer depth */}
        <Hero isTechMode={isTechMode} />

        {/* Bento Services Grid with Interactive 3D Canvas */}
        <Services isTechMode={isTechMode} />

        {/* High-converting Enterprise CTA Intake Console */}
        <Contact isTechMode={isTechMode} />
      </main>

      {/* Real-time Telemetry Terminal Footer */}
      <Footer isTechMode={isTechMode} />
    </div>
  );
}
