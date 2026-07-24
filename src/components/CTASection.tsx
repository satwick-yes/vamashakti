"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedMandalaBadge from "./AnimatedMandalaBadge";
import styles from "./CTASection.module.css";

export default function CTASection() {
  return (
    <section className={styles.section} id="cta-donate">
      <div className={styles.overlay} />

      {/* Subtle Animated Vector Mandala Background */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0.7, pointerEvents: "none" }}>
        <AnimatedMandalaBadge size={420} color="#E01F7A" />
      </div>

      <div className={`container ${styles.content}`}>
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-badge">Make a Difference</div>
          <h2 className={styles.title}>
            Be Part of the <span className="gradient-text">Change</span>
          </h2>
          <p className={styles.desc}>
            Your contribution — whether time, expertise, or funding — helps us
            reach more women and build a more equitable India. Every act of
            support recognizes, sustains, and empowers.
          </p>
          <div className={styles.buttons}>
            <Link href="/donate" className="btn btn-primary" id="cta-donate-btn">
              ❤️ Donate Now
            </Link>
            <Link href="/contact" className="btn btn-outline" id="cta-volunteer-btn">
              Volunteer With Us
            </Link>
          </div>

          <div className={styles.trustRow}>
            {["5000+ Women Impacted", "4+ Years of Service", "Registered NGO"].map((t) => (
              <div key={t} className={styles.trustItem}>
                <span className={styles.trustCheck}>✓</span>
                {t}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
