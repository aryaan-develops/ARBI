"use client";

import React, { useState, useEffect } from "react";
import styles from "./Contact.module.css";
import { Send, Terminal as TerminalIcon, ShieldCheck } from "lucide-react";

interface ContactProps {
  currentDimension: "doodle" | "tech" | "verse";
}

export default function Contact({ currentDimension }: ContactProps) {
  // Input fields state
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  // Custom selector chip states
  const [selectedService, setSelectedService] = useState("Bespoke 3D Design");
  const [selectedBudget, setSelectedBudget] = useState("$50k - $100k");

  // Submission process state
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [terminalLines, setTerminalLines] = useState<string[]>([]);

  const services = [
    "Business Intelligence",
    "Bespoke 3D Design",
    "Digital Scaling Support",
    "Custom Full-Stack Core",
  ];

  const budgets = ["$25k - $50k", "$50k - $100k", "$100k+"];

  const mockTerminalScript = [
    "INITIALIZING CLIENT SECURE PORTAL...",
    "HANDSHAKE VERIFIED // RSA-4096 COMPLIANT.",
    "ENCRYPTING TRANSMISSION PAYLOAD...",
    "DEPLOYING SYSTEM ARCHITECTURE INJECTOR...",
    "TRANSMISSION COMPLETED SUCCESSFULLY // STATUS: ARBI CORE SYNCED.",
    "OUR QUANTUM OPERATORS WILL REACH OUT WITHIN 12 HOURS TO DEPLOY ACTIONABLE CORE."
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setStatus("loading");

    // Simulate cyber-compiler loading state
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  // Animate terminal lines typing out slowly when form is successful
  useEffect(() => {
    if (status !== "success") {
      setTerminalLines([]);
      return;
    }

    let currentLineIdx = 0;
    const addNextLine = () => {
      if (currentLineIdx < mockTerminalScript.length) {
        setTerminalLines((prev) => [...prev, mockTerminalScript[currentLineIdx]]);
        currentLineIdx++;
        setTimeout(addNextLine, 600); // 600ms delay between prints
      }
    };

    addNextLine();
  }, [status]);

  return (
    <section id="contact" className={styles.contactSection}>
      {/* Ambient background glows */}
      <div className="ambient-glow-violet" style={{ top: "-10%", left: "30%" }}></div>
      <div className="ambient-glow-cyan" style={{ bottom: "-10%", right: "20%" }}></div>

      <div className={`container ${styles.contactContainer}`}>
        {/* Contact section title header */}
        <div className={styles.headerWrapper}>
          <div 
            className={styles.badge} 
            style={
              currentDimension === "doodle" || currentDimension === "verse"
                ? { display: "inline-flex" }
                : { 
                    display: "inline-flex", 
                    background: "rgba(56, 189, 248, 0.05)", 
                    border: "1px solid rgba(56, 189, 248, 0.2)", 
                    color: "var(--color-cyan)", 
                    fontFamily: "var(--font-outfit)", 
                    fontSize: "0.75rem", 
                    letterSpacing: "0.18em", 
                    padding: "0.45rem 1rem", 
                    borderRadius: "20px" 
                  }
            }
          >
            Quantum Core Intake Form
          </div>
          <h2 className={styles.title}>
            Deploy Your <span className="gradient-text-violet-cyan">Vision</span>
          </h2>
          <p className={styles.subtitle}>
            Connect with our architects to deploy a customized high-fidelity digital presence. Let us design your custom enterprise engine.
          </p>
        </div>

        {/* Elegant glassmorphic container form */}
        <div className={styles.formCard}>
          {status !== "success" ? (
            <form onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                {/* Name */}
                <div className={styles.inputGroup}>
                  <label className={styles.label} htmlFor="client-name">Your Name</label>
                  <input
                    type="text"
                    id="client-name"
                    className={styles.input}
                    placeholder="E.g., Alexander Vance"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Company */}
                <div className={styles.inputGroup}>
                  <label className={styles.label} htmlFor="company-name">Enterprise / Company</label>
                  <input
                    type="text"
                    id="company-name"
                    className={styles.input}
                    placeholder="E.g., Apex Ventures"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                {/* Email */}
                <div className={styles.inputGroup}>
                  <label className={styles.label} htmlFor="client-email">Corporate Email</label>
                  <input
                    type="email"
                    id="client-email"
                    className={styles.input}
                    placeholder="E.g., alexander@apex.ventures"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Selected Core Solution */}
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Core Solution Needed</label>
                  <div className={styles.chipContainer}>
                    {services.map((svc) => (
                      <button
                        key={svc}
                        type="button"
                        className={`${styles.chip} ${
                          selectedService === svc ? styles.chipActive : ""
                        }`}
                        onClick={() => setSelectedService(svc)}
                      >
                        {svc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Target Capital Allocation */}
                <div className={styles.inputGroupFull}>
                  <label className={styles.label}>Target Capital Allocation</label>
                  <div className={styles.chipContainer}>
                    {budgets.map((bdg) => (
                      <button
                        key={bdg}
                        type="button"
                        className={`${styles.chip} ${
                          selectedBudget === bdg ? styles.chipActive : ""
                        }`}
                        onClick={() => setSelectedBudget(bdg)}
                      >
                        {bdg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brief */}
                <div className={styles.inputGroupFull}>
                  <label className={styles.label} htmlFor="project-brief">Project Core Brief</label>
                  <textarea
                    id="project-brief"
                    className={styles.textarea}
                    placeholder="Outline your operational hurdles, core data inputs, and visual benchmarks..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", height: "54px", display: "flex", gap: "0.75rem" }}
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <>
                    <span className="animate-spin" style={{ display: "inline-block", width: "16px", height: "16px", border: "2px solid #000", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }}></span>
                    Compiling Secure Payload...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Initialize Secure Transmission
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Secure terminal log visual feedback */
            <div className={styles.terminalSuccess}>
              <div className={styles.terminalHeader}>
                <div className={styles.terminalDots}>
                  <span className={styles.terminalDot}></span>
                  <span className={styles.terminalDot}></span>
                  <span className={styles.terminalDot}></span>
                </div>
                <div className={styles.terminalTitle}>SECURE CLIENT HANDSHAKE CONSOLE</div>
                <ShieldCheck size={16} style={{ color: "var(--color-cyan)" }} />
              </div>
              <div className={styles.terminalBody}>
                {terminalLines.map((line, idx) => (
                  <div key={idx} className={styles.terminalLine}>
                    <span className={styles.terminalPrefix}>arbi-core://host$</span>
                    <span>{line}</span>
                  </div>
                ))}
                {terminalLines.length < mockTerminalScript.length && (
                  <div className={styles.terminalLine}>
                    <span className={styles.terminalPrefix}>arbi-core://host$</span>
                    <span className={styles.terminalCursor} style={{ display: "inline-block", width: "8px", height: "15px", backgroundColor: "var(--color-cyan)" }}></span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Dynamic spinning loader styles inserted cleanly */}
      <style jsx global>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
