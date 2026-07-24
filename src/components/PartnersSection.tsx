"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./PartnersSection.module.css";

const partners = [
  { name: "TajSATS", logo: "/images/tajsats.png" },
  { name: "ASKA", logo: "/images/aska.png" },
  { name: "Karma", logo: "/images/karma.png" },
  { name: "Salasar", logo: "/images/salasar.png" },
  { name: "FHRM", logo: "/images/fhrm.png" },
];

const marqueeItems = [...partners, ...partners, ...partners];

export default function PartnersSection() {
  return (
    <section className={`section ${styles.section}`} id="partners">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">Our Clients</div>
          <h2>
            Trusted by <span className="gradient-text">Leading Organizations</span>
          </h2>
          <p className={styles.subtext}>
            We partner with corporations, institutions, and NGOs to amplify our impact.
          </p>
        </motion.div>
      </div>

      <div className="marquee-wrapper">
        <div className={styles.fadeLeft} />
        <div className={styles.fadeRight} />
        <div className="marquee-track">
          {marqueeItems.map((p, i) => (
            <div key={i} className={`glass-card ${styles.partnerCard}`}>
              <div className={styles.partnerLogoFrame}>
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={140}
                  height={60}
                  className={styles.partnerImg}
                />
              </div>
              <span className={styles.partnerName}>{p.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.cta}>
        <motion.p
          className={styles.ctaText}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Want to partner with us?{" "}
          <a href="/contact" className={styles.ctaLink}>
            Get in touch →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
