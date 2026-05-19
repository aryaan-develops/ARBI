"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Header.module.css";
import { Menu, X, Cpu } from "lucide-react";

interface HeaderProps {
  isTechMode: boolean;
  onToggle: () => void;
}

export default function Header({ isTechMode, onToggle }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.navContainer}>
        {/* Sleek cybernetic Logo with custom image */}
        <a href="#" className={styles.logo} onClick={closeMenu}>
          <Image
            src="/Arbi logo.jpeg"
            alt="ARBI logo"
            width={34}
            height={34}
            style={{
              borderRadius: "6px",
              border: isTechMode ? "1px solid rgba(56, 189, 248, 0.35)" : "2px solid #18181b",
              boxShadow: isTechMode ? "0 0 10px rgba(56, 189, 248, 0.25)" : "none",
              objectFit: "cover",
              transition: "all 0.5s ease"
            }}
            priority
          />
          <span className={styles.logoText}>ARBI</span>
          <span className={styles.logoDot}></span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className={styles.navMenu}>
          <li>
            <a href="#services" className={styles.navLink}>
              Intelligence Suite
            </a>
          </li>
          <li>
            <a href="#services" className={styles.navLink}>
              3D Architecture
            </a>
          </li>
          <li>
            <a href="#services" className={styles.navLink}>
              Enterprise Scaling
            </a>
          </li>
          <li>
            <a href="#contact" className={styles.navLink}>
              Contact Core
            </a>
          </li>
        </ul>

        {/* Integration of Desktop Metamorphosis Switch & CTA */}
        <div className={styles.ctaWrapper}>
          {/* Tech/Doodle Toggle Switch */}
          <div className={styles.toggleWrapper}>
            <span className={styles.toggleLabel}>DRAFT</span>
            <button
              className={`${styles.toggleSwitch} ${isTechMode ? styles.toggleSwitchActive : ""}`}
              onClick={onToggle}
              aria-label="Toggle Metamorphosis Engine"
              type="button"
            >
              <span className={styles.toggleSwitchKnob} />
            </button>
            <span className={isTechMode ? styles.toggleLabelTechActive : styles.toggleLabelTech}>QUANTUM</span>
          </div>

          <a href="#contact" className="btn btn-secondary">
            Deploy Vision
          </a>
        </div>

        {/* Mobile Navigation Toggle Button */}
        <button
          className={styles.mobileToggle}
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Slide-down Menu Overlay */}
        <nav className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ""}`}>
          <a href="#services" className={styles.navLink} onClick={closeMenu}>
            Intelligence Suite
          </a>
          <a href="#services" className={styles.navLink} onClick={closeMenu}>
            3D Architecture
          </a>
          <a href="#services" className={styles.navLink} onClick={closeMenu}>
            Enterprise Scaling
          </a>
          <a href="#contact" className={styles.navLink} onClick={closeMenu}>
            Contact Core
          </a>

          {/* Mobile Metamorphosis Switch */}
          <div className={styles.mobileToggleWrapper}>
            <span className={styles.toggleLabel}>DRAFT MODE</span>
            <button
              className={`${styles.toggleSwitch} ${isTechMode ? styles.toggleSwitchActive : ""}`}
              onClick={() => {
                onToggle();
                closeMenu();
              }}
              aria-label="Toggle Metamorphosis Engine"
              type="button"
            >
              <span className={styles.toggleSwitchKnob} />
            </button>
            <span className={isTechMode ? styles.toggleLabelTechActive : styles.toggleLabelTech}>QUANTUM CORE</span>
          </div>

          <a
            href="#contact"
            className="btn btn-primary"
            style={{ marginTop: "1rem" }}
            onClick={closeMenu}
          >
            Deploy Vision
          </a>
        </nav>
      </div>
    </header>
  );
}
