import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact Us — Vamashakti Foundation",
  description:
    "Get in touch with Vamashakti Foundation. Reach out for partnerships, volunteering, donations, or general inquiries.",
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />

      <div className={styles.pageHero}>
        <div className={styles.heroGlow} />
        <div className="container">
          <div className="section-badge">Get In Touch</div>
          <h1 className={styles.heroTitle}>
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className={styles.heroDesc}>
            Have a question, want to partner, or ready to volunteer? We&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <section className={`section ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.grid}>
            {/* Contact Info */}
            <div className={styles.infoCol}>
              <h2 className={styles.colTitle}>Get In Touch</h2>
              <p className={styles.colDesc}>
                Reach out to us for partnerships, volunteering opportunities,
                donation inquiries, or just to learn more about our work.
              </p>

              <div className={styles.contactCards}>
                <div className={`glass-card ${styles.contactCard}`}>
                  <span className={styles.contactIcon}>📞</span>
                  <div>
                    <strong>Call Us</strong>
                    <a href="tel:+918949982537" className={styles.contactValue}>
                      +91 8949982537
                    </a>
                  </div>
                </div>
                <div className={`glass-card ${styles.contactCard}`}>
                  <span className={styles.contactIcon}>✉️</span>
                  <div>
                    <strong>Email Us</strong>
                    <a
                      href="mailto:anupam.sharma@vamashakti.org"
                      className={styles.contactValue}
                    >
                      anupam.sharma@vamashakti.org
                    </a>
                  </div>
                </div>
                <div className={`glass-card ${styles.contactCard}`}>
                  <span className={styles.contactIcon}>🌐</span>
                  <div>
                    <strong>Website</strong>
                    <a
                      href="https://vamashakti.org"
                      className={styles.contactValue}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      vamashakti.org
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`glass-card ${styles.formCard}`}>
              <h3 className={styles.formTitle}>Send Us a Message</h3>
              <form className={styles.form} id="contact-form">
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-name" className={styles.label}>Full Name</label>
                    <input
                      type="text"
                      id="contact-name"
                      placeholder="Your name"
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-email" className={styles.label}>Email</label>
                    <input
                      type="email"
                      id="contact-email"
                      placeholder="your@email.com"
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-phone" className={styles.label}>Phone (optional)</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    placeholder="+91 XXXXXXXXXX"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-subject" className={styles.label}>Subject</label>
                  <select id="contact-subject" className={styles.input}>
                    <option value="">Select a subject</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="volunteer">Volunteering</option>
                    <option value="donation">Donation</option>
                    <option value="program">Program Information</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-message" className={styles.label}>Message</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className={`${styles.input} ${styles.textarea}`}
                  />
                </div>
                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} id="contact-submit">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
