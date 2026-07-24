"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import AnimatedStatRing from "./AnimatedStatRing";
import styles from "./StatsSection.module.css";

const stats = [
  { value: 5000, suffix: "+", label: "Lives Empowered", color: "#FD5DA8" },
  { value: 120,  suffix: "+", label: "Programs Run",    color: "#0D9488" },
  { value: 4,    suffix: "+", label: "Years of Impact", color: "#D97706" },
  { value: 50,   suffix: "+", label: "Partner Organizations", color: "#B5179E" },
];

function StatCard({
  value,
  suffix,
  label,
  color,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useCountUp(inView ? value : 0, 2000);

  return (
    <motion.div
      ref={ref}
      className={`glass-card ${styles.statCard}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.04, y: -4 }}
      style={{ position: "relative", overflow: "hidden" }}
    >
      <AnimatedStatRing color={color} size={150} />
      <div className={styles.statGlow} style={{ background: `radial-gradient(circle, ${color}22 0%, transparent 70%)` }} />
      <span className={styles.statValue} style={{ color, position: "relative", zIndex: 2 }}>
        {count.toLocaleString()}{suffix}
      </span>
      <span className={styles.statLabel} style={{ position: "relative", zIndex: 2 }}>{label}</span>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className={`${styles.section} section`} id="stats">
      <div className={`${styles.topBorder}`} />
      <div className="container">
        <motion.div
          className={styles.intro}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">Our Impact</div>
          <h2 className={styles.sectionTitle}>
            Numbers That <span className="gradient-text">Tell Our Story</span>
          </h2>
        </motion.div>

        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
