import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Donate — Vamashakti Foundation",
  description:
    "Support women's empowerment. Your donation to Vamashakti Foundation helps provide skill development, mentorship, and advocacy for marginalized women across India.",
};

const tiers = [
  {
    id: "supporter",
    name: "Supporter",
    amount: 500,
    color: "#5BDED5",
    perks: [
      "Sponsor 1 woman for a workshop",
      "Monthly impact newsletter",
      "Certificate of contribution",
    ],
  },
  {
    id: "champion",
    name: "Champion",
    amount: 2000,
    color: "#FD5DA8",
    featured: true,
    perks: [
      "Sponsor 5 women for a workshop",
      "Name on our website",
      "Quarterly impact report",
      "Thank-you video from participants",
    ],
  },
  {
    id: "patron",
    name: "Patron",
    amount: 10000,
    color: "#F4C542",
    perks: [
      "Fund an entire training cohort",
      "Partnership branding",
      "Annual site visit invitation",
      "Dedicated impact report",
      "All Champion benefits",
    ],
  },
];

export default function DonatePage() {
  return (
    <main>
      <Navbar />

      <div className={styles.pageHero}>
        <div className={styles.heroGlow} />
        <div className="container">
          <div className="section-badge">Make an Impact</div>
          <h1 className={styles.heroTitle}>
            Support Women&apos;s <span className="gradient-text">Empowerment</span>
          </h1>
          <p className={styles.heroDesc}>
            Every rupee you donate helps a woman gain skills, confidence, and the
            opportunity to reshape her future. Choose a contribution level below
            and be part of the change.
          </p>
        </div>
      </div>

      <section className={`section ${styles.donateSection}`}>
        <div className="container">
          <div className={styles.tiersGrid}>
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className={`glass-card ${styles.tierCard} ${tier.featured ? styles.tierFeatured : ""}`}
                id={`donate-tier-${tier.id}`}
              >
                {tier.featured && (
                  <div className={styles.popularBadge}>Most Popular</div>
                )}
                <div
                  className={styles.tierIcon}
                  style={{ color: tier.color, borderColor: `${tier.color}44`, background: `${tier.color}10` }}
                >
                  {tier.id === "supporter" ? "🌱" : tier.id === "champion" ? "🌺" : "🏆"}
                </div>
                <h3 className={styles.tierName} style={{ color: tier.color }}>
                  {tier.name}
                </h3>
                <div className={styles.tierAmount}>
                  <span className={styles.currency}>₹</span>
                  {tier.amount.toLocaleString()}
                  <span className={styles.period}>/donation</span>
                </div>
                <ul className={styles.perkList}>
                  {tier.perks.map((p) => (
                    <li key={p} className={styles.perkItem}>
                      <span style={{ color: tier.color }}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:anupam.sharma@vamashakti.org?subject=Donation - ${tier.name} (₹${tier.amount})`}
                  className={`btn ${tier.featured ? "btn-primary" : "btn-outline"} ${styles.tierBtn}`}
                  id={`donate-btn-${tier.id}`}
                >
                  Donate ₹{tier.amount.toLocaleString()}
                </a>
              </div>
            ))}
          </div>

          <div className={styles.customDonate}>
            <div className={`glass-card ${styles.customCard}`}>
              <h3>Custom Amount</h3>
              <p>Want to donate a specific amount? Reach out to us directly.</p>
              <a
                href="mailto:anupam.sharma@vamashakti.org?subject=Custom Donation Inquiry"
                className="btn btn-outline"
                id="donate-custom-btn"
              >
                Contact Us to Donate
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
