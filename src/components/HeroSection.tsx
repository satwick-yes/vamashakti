"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import AnimatedLotus from "./AnimatedLotus";
import styles from "./HeroSection.module.css";

const taglineWords = ["RECOGNIZE", "SUPPORT", "EMPOWER"];

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((p) => (p + 1) % taglineWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero} ref={containerRef} id="hero">
      {/* Soft Ambient Background Gradient */}
      <div className={styles.ambientGlowPink} />
      <div className={styles.ambientGlowTeal} />

      <motion.div className={styles.content} style={{ opacity: opacityFade }}>
        <div className="container">
          <div className={styles.heroGrid}>
            {/* Left Column: Clear Text & CTAs */}
            <div className={styles.textCol}>
              <motion.div
                className="section-badge"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                ✦ Women Empowerment NGO · Est. 2020
              </motion.div>

              <motion.h1
                className={styles.heroTitle}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
              >
                Empowering Women,{" "}
                <span className={`gradient-text ${styles.accentLine}`}>
                  Transforming India
                </span>
              </motion.h1>

              {/* Animated Tagline */}
              <motion.div
                className={styles.taglineRow}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {["RECOGNIZE", "│", "SUPPORT", "│", "EMPOWER"].map((w, i) => (
                  <motion.span
                    key={i}
                    className={`${styles.tagWord} ${
                      w === taglineWords[wordIndex] ? styles.tagWordActive : ""
                    } ${w === "│" ? styles.tagDivider : ""}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 + i * 0.08 }}
                  >
                    {w}
                  </motion.span>
                ))}
              </motion.div>

              {/* Description */}
              <motion.p
                className={styles.heroDesc}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                Committed to facilitating, promoting, and developing women
                empowerment, PoSH awareness, health &amp; hygiene, education, and gender equality across India.
              </motion.p>

              {/* CTAs */}
              <motion.div
                className={styles.ctaRow}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95 }}
              >
                <Link href="/what-we-do" className="btn btn-primary" id="hero-cta-programs">
                  Explore Our Programs
                </Link>
                <Link href="/donate" className="btn btn-outline" id="hero-cta-donate">
                  ❤️ Donate Now
                </Link>
              </motion.div>

              {/* Trust Signals */}
              <motion.div
                className={styles.trustRow}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
              >
                {["5000+ Lives Empowered", "120+ Programs Completed", "Registered NGO"].map((t) => (
                  <div key={t} className={styles.trustItem}>
                    <span className={styles.trustDot} />
                    {t}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Stunning Animated Lotus Mandala */}
            <div className={styles.lotusCol}>
              <motion.div className={styles.lotusStage} style={{ y: yParallax }}>
                {/* Glowing Outer Radial Ring */}
                <div className={styles.lotusGlowRing} />

                {/* Animated Lotus Symbol */}
                <motion.div
                  className={styles.lotusCard}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [-8, 8, -8],
                  }}
                  transition={{
                    opacity: { duration: 0.8, delay: 0.3 },
                    scale: { duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <AnimatedLotus size={360} />
                </motion.div>

                {/* Floating Stat Badges Positioned Neatly */}
                <motion.div
                  className={`${styles.statBadge} ${styles.badgeTopRight}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  style={{ animation: "floatBadge1 4s ease-in-out infinite" }}
                >
                  <span className={styles.badgeIcon}>🌸</span>
                  <span className={styles.badgeText}>5000+ Women Empowered</span>
                </motion.div>

                <motion.div
                  className={`${styles.statBadge} ${styles.badgeBottomLeft}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 }}
                  style={{ animation: "floatBadge2 5s ease-in-out infinite 1s" }}
                >
                  <span className={styles.badgeIcon}>🏆</span>
                  <span className={styles.badgeText}>Trusted Corporate Partner</span>
                </motion.div>

                <motion.div
                  className={`${styles.statBadge} ${styles.badgeBottomRight}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 }}
                  style={{ animation: "floatBadge3 4.5s ease-in-out infinite 0.5s" }}
                >
                  <span className={styles.badgeIcon}>📚</span>
                  <span className={styles.badgeText}>120+ Workshops &amp; PoSH</span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
