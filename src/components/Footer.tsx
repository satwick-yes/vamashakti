"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/donate", label: "Donate" },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.topBorder} />

      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logoRow}>
              <Image
                src="/images/new-logo.png"
                alt="Vamashakti Foundation"
                width={220}
                height={70}
                className={styles.footerLogoImg}
              />
            </div>
            <p className={styles.brandDesc}>
              Committed to recognizing, supporting, and empowering women across
              India through skill development, PoSH training, health &amp; hygiene, education, advocacy, and community engagement.
            </p>
            <div className={styles.tagline}>RECOGNIZE │ SUPPORT │ EMPOWER</div>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.footerLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact Us</h4>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <a href="tel:+918949982537" className={styles.contactLink}>
                  +91 8949982537
                </a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>✉️</span>
                <a
                  href="mailto:anupam.sharma@vamashakti.org"
                  className={styles.contactLink}
                >
                  anupam.sharma@vamashakti.org
                </a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>🌐</span>
                <a
                  href="https://vamashakti.org"
                  className={styles.contactLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  vamashakti.org
                </a>
              </div>
            </div>

            <Link href="/donate" className={`btn btn-primary ${styles.donateBtn}`} id="footer-donate-btn">
              Donate Now
            </Link>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Vamashakti Foundation. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Built with ♥ for women&apos;s empowerment
          </p>
        </div>
      </div>
    </footer>
  );
}
