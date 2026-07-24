import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import ProgramsSection from "@/components/ProgramsSection";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "What We Do — Vamashakti Foundation",
  description:
    "Discover the programs and initiatives run by Vamashakti Foundation to empower women through skill development, workshops, and advocacy.",
};

export default function WhatWeDoPage() {
  return (
    <main>
      <Navbar />
      <div className={styles.pageHero}>
        <div className={styles.heroGlow} />
        <div className="container">
          <div className="section-badge">Our Programs</div>
          <h1 className={styles.heroTitle}>
            What We <span className="gradient-text">Do</span>
          </h1>
          <p className={styles.heroDesc}>
            At Vamashakti Foundation, we run a diverse range of programs designed
            to recognize potential, provide support, and empower women from all
            backgrounds — especially the marginalized.
          </p>
        </div>
      </div>

      <ProgramsSection />

      {/* Mission Statement */}
      <section className={`section ${styles.mission}`}>
        <div className="container">
          <div className={`glass-card ${styles.missionCard}`}>
            <h2 className={styles.missionTitle}>Our Mission</h2>
            <p className={styles.missionText}>
              We&apos;re committed to facilitate, promote, serve, develop, provide,
              and campaign for women empowerment and promote gender and social
              equality in all sections of society, especially the marginalized,
              to be encouraged and participate to their fullest potentials.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
