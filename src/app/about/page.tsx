import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import TeamSection from "@/components/TeamSection";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Us — Vamashakti Foundation",
  description:
    "Learn about Vamashakti Foundation, our founders Radha Chawla Sharma and Anupam Sharma, our mission, vision, and core values for empowering women across India.",
};

const values = [
  { icon: "🌺", title: "Empowerment", desc: "We believe every woman deserves the opportunity to reach her full potential and lead a life of dignity." },
  { icon: "⚖️", title: "Equality & PoSH", desc: "We advocate for social and gender equality in workplaces and communities through PoSH and DE&I campaigns." },
  { icon: "🤝", title: "Community Health", desc: "We improve health, hygiene, and education access for underserved communities across India." },
  { icon: "💡", title: "Holistic Development", desc: "Blending corporate HR expertise with mindfulness, yoga, and life skills for complete growth." },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <div className={styles.pageHero}>
        <div className={styles.heroGlow} />
        <div className="container">
          <div className="section-badge">Our Story &amp; Leadership</div>
          <h1 className={styles.heroTitle}>
            About <span className="gradient-text">Vamashakti</span>
          </h1>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className={`section ${styles.mvSection}`}>
        <div className="container">
          <div className={styles.mvGrid}>
            <div className={`glass-card ${styles.mvCard}`}>
              <div className={styles.mvIcon}>🎯</div>
              <h2 className={styles.mvTitle}>Our Mission</h2>
              <p>
                We&apos;re committed to facilitate, promote, serve, develop, provide,
                and campaign for women empowerment and promote gender and social
                equality in all sections of society, especially the marginalized,
                to be encouraged and participate to their fullest potential.
              </p>
            </div>
            <div className={`glass-card ${styles.mvCard}`}>
              <div className={styles.mvIcon}>🌟</div>
              <h2 className={styles.mvTitle}>Our Vision</h2>
              <p>
                A world where every woman — regardless of her background — has the
                confidence, skills, and support systems to lead a life of dignity,
                purpose, and equality. An India where gender does not define
                opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Description with Banner Image */}
      <section className={`section ${styles.aboutSection}`}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div>
              <div className="section-badge">Who We Are</div>
              <h2 className={styles.sectionTitle}>
                Dedicated to <span className="gradient-text">Women&apos;s Empowerment</span>
              </h2>
              <p>
                Vamashakti Foundation was founded by Radha Chawla Sharma and Anupam Sharma to
                bridge the gap between potential and opportunity for women and underprivileged children across
                India. Through skill development, PoSH consultations, health &amp; hygiene workshops, mentorship,
                and education, we work at the grassroots to create systemic change.
              </p>
              <br />
              <p>
                Our programs reach women from diverse backgrounds — urban
                professionals seeking career growth and PoSH awareness, rural women building economic
                independence, and young youth discovering their worth for the
                first time.
              </p>
            </div>

            <div className={styles.bannerImageContainer}>
              <Image
                src="/images/banner.jpg"
                alt="Vamashakti Foundation Banner"
                width={600}
                height={330}
                className={styles.bannerImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <TeamSection />

      {/* Values */}
      <section className={`section ${styles.valuesSection}`}>
        <div className="container">
          <div className={styles.valuesHeader}>
            <div className="section-badge">Our Pillars</div>
            <h2>
              What We <span className="gradient-text">Stand For</span>
            </h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((v) => (
              <div key={v.title} className={`glass-card ${styles.valueCard}`}>
                <span className={styles.valueIcon}>{v.icon}</span>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
