"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      {mounted && (
        <motion.div className={styles.progressBar} style={{ width: progressWidth }} />
      )}

      <motion.header
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className={styles.container}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <motion.div
              className={styles.logoWrapper}
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <Image
                src="/images/new-logo.png"
                alt="Vamashakti Foundation Logo"
                width={190}
                height={60}
                className={styles.logoImg}
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <nav className={styles.desktopNav} role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
                <span className={styles.navUnderline} />
              </Link>
            ))}
          </nav>

          {/* Donate CTA */}
          <Link href="/donate" className={`${styles.donateBtn} btn btn-primary`} id="nav-donate-btn">
            Donate
          </Link>

          {/* Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            id="hamburger-btn"
          >
            <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ""}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ""}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={styles.mobileMenu}
          initial={false}
          animate={menuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          style={{ overflow: "hidden" }}
        >
          <div className={styles.mobileInner}>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ x: -16, opacity: 0 }}
                animate={menuOpen ? { x: 0, opacity: 1 } : { x: -16, opacity: 0 }}
                transition={{ delay: menuOpen ? i * 0.06 : 0 }}
              >
                <Link
                  href={link.href}
                  className={styles.mobileNavLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <Link
              href="/donate"
              className={`btn btn-primary ${styles.mobileDonate}`}
              onClick={() => setMenuOpen(false)}
            >
              Donate Now
            </Link>
          </div>
        </motion.div>
      </motion.header>
    </>
  );
}
