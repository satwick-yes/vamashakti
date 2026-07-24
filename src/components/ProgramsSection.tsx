"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./ProgramsSection.module.css";

const programs = [
  {
    id: "posh",
    icon: "⚖️",
    title: "Prevention of Sexual Harassment",
    description:
      "Creating awareness of the Prevention of Sexual harassment at the Workplace (PoSH) by organizing gender training, workshops, study circles, campaigns, and providing PoSH Services to individuals – corporations.",
    color: "#E01F7A",
    link: "/what-we-do",
  },
  {
    id: "health",
    icon: "🩺",
    title: "Health & Hygiene",
    description:
      "Works to improve the health and hygiene of underserved communities through education, access to healthcare services, and sustainable hygiene practices.",
    color: "#0D9488",
    link: "/what-we-do",
  },
  {
    id: "education",
    icon: "🎓",
    title: "Education",
    description:
      "Works to promote education and opportunities by providing education and life skills to underprivileged children and youth so that they can add value to their lives and contribute effectively towards nation-building.",
    color: "#D97706",
    link: "/what-we-do",
  },
  {
    id: "skills",
    icon: "🎯",
    title: "Skill Development & Entrepreneurship",
    description:
      "Vocational training and skill-building bootcamps empowering women to create sustainable livelihoods, start small businesses, and achieve economic independence.",
    color: "#B5179E",
    link: "/what-we-do",
  },
  {
    id: "mentorship",
    icon: "🤝",
    title: "Mentorship & Support Circles",
    description:
      "Connecting women with seasoned industry experts, HR professionals, and social leaders to guide them through career and personal growth challenges.",
    color: "#6B0FA0",
    link: "/what-we-do",
  },
  {
    id: "corporate",
    icon: "🏢",
    title: "Corporate Partnerships & CSR",
    description:
      "Bridging corporate CSR initiatives with grassroots social impact, enabling meaningful DE&I campaigns, POSH consultations, and community outreach.",
    color: "#E01F7A",
    link: "/what-we-do",
  },
];

export default function ProgramsSection() {
  return (
    <section className={`section ${styles.section}`} id="programs">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">What We Do</div>
          <h2>
            Core Initiatives That <span className="gradient-text">Create Change</span>
          </h2>
          <p className={styles.subtext}>
            From PoSH compliance and education to health, hygiene, and skill development — empowering women and underserved communities.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {programs.map((prog, i) => (
            <motion.div
              key={prog.id}
              className={`glass-card ${styles.card}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -6 }}
              id={`program-${prog.id}`}
            >
              <div
                className={styles.cardAccent}
                style={{ background: `linear-gradient(90deg, ${prog.color}, transparent)` }}
              />
              <div
                className={styles.cardIcon}
                style={{ background: `${prog.color}15`, color: prog.color }}
              >
                {prog.icon}
              </div>
              <h3 className={styles.cardTitle}>{prog.title}</h3>
              <p className={styles.cardDesc}>{prog.description}</p>
              <Link
                href={prog.link}
                className={styles.cardLink}
                style={{ color: prog.color }}
              >
                Learn more →
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Link href="/what-we-do" className="btn btn-primary" id="programs-cta">
            Explore All Programs
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
