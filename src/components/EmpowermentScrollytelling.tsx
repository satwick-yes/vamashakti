"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import AnimatedLotus from "./AnimatedLotus";
import styles from "./EmpowermentScrollytelling.module.css";

const storyBeats = [
  {
    phase: "01. RECOGNIZE",
    badge: "Pillar 1 — Recognition & Assessment",
    title: "Identifying Potential in Every Woman",
    description:
      "Vamashakti Foundation reaches underserved urban and rural communities to recognize women's innate talents, leadership qualities, and socio-economic challenges.",
    features: [
      "Community Needs Assessments",
      "Talent & Skill Identification Drives",
      "Grassroots Women Leadership Workshops",
    ],
    ctaText: "Explore Our Mission",
    ctaHref: "/about",
  },
  {
    phase: "02. SUPPORT",
    badge: "Pillar 2 — Workplace & Skill Development",
    title: "Vocational Skills & PoSH Safety",
    description:
      "We provide certified PoSH (Prevention of Sexual Harassment) training for workplace dignity alongside market-aligned vocational training for financial independence.",
    features: [
      "Certified PoSH Compliance Training",
      "Vocational & Entrepreneurship Skills",
      "Financial Literacy & Digital Banking",
    ],
    ctaText: "Discover What We Do",
    ctaHref: "/what-we-do",
  },
  {
    phase: "03. EMPOWER",
    badge: "Pillar 3 — Health, Hygiene & Rights",
    title: "Dignity, Health & Legal Advocacy",
    description:
      "Empowerment requires health and awareness. We distribute essential sanitary kits, conduct health checkup drives, and educate women on their legal rights.",
    features: [
      "Sanitary Hygiene Kit Distribution",
      "Preventative Women's Health Camps",
      "Legal Rights & Advocacy Support",
    ],
    ctaText: "Support Our Health Drives",
    ctaHref: "/donate",
  },
  {
    phase: "04. TRANSFORM",
    badge: "Pillar 4 — Real Impact",
    title: "10,000+ Lives Transformed",
    description:
      "Across 15+ states, Vamashakti has enabled thousands of women to step into self-reliance, leadership, and safe workplace environments.",
    features: [
      "10,000+ Women Directly Impacted",
      "50+ Corporate & NGO Programs",
      "100% Community Support & Advocacy",
    ],
    ctaText: "Join the Movement",
    ctaHref: "/donate",
  },
];

export default function EmpowermentScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Controlled scale and rotation transformations for the lotus emblem
  const lotusScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.05, 0.95]);
  const lotusRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.8, 1]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest < 0.25) setActiveBeat(0);
      else if (latest < 0.5) setActiveBeat(1);
      else if (latest < 0.75) setActiveBeat(2);
      else setActiveBeat(3);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const currentBeat = storyBeats[activeBeat];

  return (
    <section className={styles.scrollContainer} ref={containerRef} id="empowerment-story">
      <div className={styles.stickyViewport}>
        {/* Ambient Glowing Background */}
        <motion.div className={styles.radialGlow} style={{ opacity: bgOpacity }} />

        {/* Clean Center Stage Animated Lotus */}
        <div className={styles.centerStage}>
          <AnimatedLotus
            size={360}
            scrollScale={lotusScale}
            scrollRotate={lotusRotate}
          />
        </div>

        {/* Scrollytelling Content Overlay */}
        <div className={`container ${styles.contentWrapper}`}>
          {/* Side Progress Dots Indicator */}
          <div className={styles.phaseIndicator}>
            {storyBeats.map((b, idx) => (
              <button
                key={b.phase}
                className={`${styles.phaseDot} ${activeBeat === idx ? styles.phaseDotActive : ""}`}
                onClick={() => {
                  if (containerRef.current) {
                    const top = containerRef.current.offsetTop;
                    const height = containerRef.current.offsetHeight;
                    window.scrollTo({
                      top: top + (height / 4) * idx,
                      behavior: "smooth",
                    });
                  }
                }}
                aria-label={`Jump to ${b.phase}`}
              >
                <span className={styles.dotCircle} />
                <span className={styles.phaseLabel}>{b.phase}</span>
              </button>
            ))}
          </div>

          {/* Dynamic Story Card */}
          <div className={styles.storyCardContainer}>
            <motion.div
              key={activeBeat}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={styles.storyCard}
            >
              <div className={styles.badge}>{currentBeat.badge}</div>
              <h2 className={styles.cardTitle}>{currentBeat.title}</h2>
              <p className={styles.cardDesc}>{currentBeat.description}</p>

              <div className={styles.featureList}>
                {currentBeat.features.map((feat, i) => (
                  <div key={i} className={styles.featureItem}>
                    <span className={styles.checkIcon}>✓</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <Link href={currentBeat.ctaHref} className={styles.cardCta}>
                {currentBeat.ctaText} →
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
