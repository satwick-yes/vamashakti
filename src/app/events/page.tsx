import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Events — Vamashakti Foundation",
  description:
    "Stay updated on upcoming workshops, training programs, and events run by Vamashakti Foundation across India.",
};

const events = [
  {
    id: "women-leadership-2025",
    title: "Women Leadership Summit 2025",
    date: "August 15, 2025",
    type: "Conference",
    location: "Delhi, India",
    desc: "A full-day summit bringing together women leaders, mentors, and changemakers to share insights and inspire the next generation.",
    color: "#FD5DA8",
  },
  {
    id: "skill-development-workshop",
    title: "Skill Development Bootcamp",
    date: "September 5–7, 2025",
    type: "Workshop",
    location: "Jaipur, Rajasthan",
    desc: "A 3-day intensive bootcamp covering digital skills, financial literacy, and entrepreneurship for women from marginalized communities.",
    color: "#5BDED5",
  },
  {
    id: "online-empowerment-program",
    title: "Online Women Empowerment Program",
    date: "October 2025 (Rolling)",
    type: "Online",
    location: "Virtual",
    desc: "Our flagship online program, accessible to women across India. Covers gender rights, self-confidence, leadership and more.",
    color: "#F4C542",
  },
  {
    id: "gender-equality-campaign",
    title: "Gender Equality Awareness Campaign",
    date: "November 10, 2025",
    type: "Campaign",
    location: "Pan-India",
    desc: "A nationwide campaign to promote gender equality and social inclusion. Volunteers and organizations can participate across all states.",
    color: "#B5179E",
  },
];

export default function EventsPage() {
  return (
    <main>
      <Navbar />

      <div className={styles.pageHero}>
        <div className={styles.heroGlow} />
        <div className="container">
          <div className="section-badge">Events &amp; Programs</div>
          <h1 className={styles.heroTitle}>
            Upcoming <span className="gradient-text">Events</span>
          </h1>
          <p className={styles.heroDesc}>
            Join us at workshops, summits, and community programs designed to
            empower, educate, and inspire women across India.
          </p>
        </div>
      </div>

      <section className={`section ${styles.eventsSection}`}>
        <div className="container">
          <div className={styles.eventsList}>
            {events.map((ev, i) => (
              <div key={ev.id} className={`glass-card ${styles.eventCard}`} id={`event-${ev.id}`}>
                <div className={styles.eventDate} style={{ borderColor: `${ev.color}44`, color: ev.color }}>
                  {ev.date}
                </div>
                <div className={styles.eventContent}>
                  <div className={styles.eventMeta}>
                    <span className={styles.eventType} style={{ background: `${ev.color}18`, color: ev.color }}>
                      {ev.type}
                    </span>
                    <span className={styles.eventLocation}>📍 {ev.location}</span>
                  </div>
                  <h3 className={styles.eventTitle}>{ev.title}</h3>
                  <p className={styles.eventDesc}>{ev.desc}</p>
                </div>
                <a
                  href={`mailto:anupam.sharma@vamashakti.org?subject=Event Registration - ${ev.title}`}
                  className={`btn btn-outline ${styles.eventBtn}`}
                  style={{ color: ev.color, borderColor: `${ev.color}60` }}
                  id={`event-register-${ev.id}`}
                >
                  Register →
                </a>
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
