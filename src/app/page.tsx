"use client";

import { useState, useEffect, useRef } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import DimensionalAnomalies from "@/components/DimensionalAnomalies";

export default function Home() {
  const [currentDimension, setCurrentDimension] = useState<"doodle" | "tech" | "verse">("doodle");
  const [isGlitching, setIsGlitching] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 30-Second Dimensional Cycle Timer (Silent, no loading bar)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      triggerDimensionShift();
    }, 30000); // Cycle every 30 seconds

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const triggerDimensionShift = (targetDimension?: "doodle" | "tech" | "verse") => {
    setIsGlitching(true);
    setShowOverlay(true);

    // Swap theme class at 450ms (in the middle of the shake & chromatic peak)
    setTimeout(() => {
      setCurrentDimension((prev) => {
        if (targetDimension) return targetDimension;
        if (prev === "doodle") return "tech";
        if (prev === "tech") return "verse";
        return "doodle";
      });
    }, 450);

    // End the glitch burst at 1200ms
    setTimeout(() => {
      setIsGlitching(false);
      setShowOverlay(false);
    }, 1200);
  };

  const handleManualOverride = () => {
    // Reset timer on manual shift
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        triggerDimensionShift();
      }, 30000);
    }
    triggerDimensionShift();
  };

  // Convert theme name to className wrapper
  const dimensionClassName = 
    currentDimension === "doodle" 
      ? "modeDoodle" 
      : currentDimension === "tech" 
      ? "modeTech" 
      : "modeVerse";

  return (
    <div 
      className={`${dimensionClassName} ${isGlitching ? "riftShakingViewport" : ""}`} 
      style={{ position: "relative", width: "100%", overflowX: "hidden" }}
    >
      {/* Fullscreen Dimensional Rift Glitch Overlay during shifts */}
      {showOverlay && (
        <div className="dimensionRiftOverlay">
          <div className="riftStarburst" />
          <div className="riftScanlines" />
          <div className="riftGlitchContent">
            <h2 className="riftAlertTitle">DIMENSION SHIFT</h2>
            <div className="riftAlertCode">
              {currentDimension === "doodle"
                ? "DRAFT_SECTOR // COLLAPSED // BOOT_CORE_CYBER"
                : currentDimension === "tech"
                ? "CYBER_CORE // FAULTED // SYNC_SPIDER_VERSE"
                : "VERSE_SPLIT // CLOSED // REBOOT_BLUEPRINT"}
            </div>
          </div>
        </div>
      )}

      {/* Multiverse Micro-Anomalies Overlay */}
      <DimensionalAnomalies currentDimension={currentDimension} />

      {/* Premium Glass Sticky Navigation Header */}
      <Header currentDimension={currentDimension} onToggle={handleManualOverride} />

      {/* Main Agency Sections */}
      <main style={{ flex: 1, width: "100%" }}>
        {/* WebGL Hero Panel with deep multi-layer depth */}
        <Hero currentDimension={currentDimension} isGlitching={isGlitching} />

        {/* Bento Services Grid with Interactive 3D Canvas */}
        <Services currentDimension={currentDimension} />

        {/* High-converting Enterprise CTA Intake Console */}
        <Contact currentDimension={currentDimension} />
      </main>

      {/* Real-time Telemetry Terminal Footer */}
      <Footer currentDimension={currentDimension} />
    </div>
  );
}
