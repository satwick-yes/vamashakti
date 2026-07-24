"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./TestimonialsSection.module.css";

const testimonials = [
  {
    id: 1,
    name: "Ananya Verma",
    role: "Program Volunteer → Project Development Executive",
    quote:
      "I am being a part of VAMA from last four and half months. My journey began from a volunteer to project development executive. I got a platform to work for the mission in my life here with VAMA. I am totally enjoying my work here.",
    initials: "AV",
    color: "#FD5DA8",
  },
  {
    id: 2,
    name: "Sumant Sharma",
    role: "CEO – NJC Labs",
    quote:
      "Having attended their newly developed online program on Women Empowerment, I appreciated their skills and capability of turning a virtual classroom into a safe and enriching space, motivating and enabling people to move forward.",
    initials: "SS",
    color: "#5BDED5",
  },
  {
    id: 3,
    name: "Priya Mehra",
    role: "Skill Development Trainee",
    quote:
      "The skill development program at Vamashakti gave me the confidence and tools to start my own enterprise. Today I employ five women from my own community. I am forever grateful for this opportunity.",
    initials: "PM",
    color: "#F4C542",
  },
  {
    id: 4,
    name: "Rahul Joshi",
    role: "Corporate Partner",
    quote:
      "Vamashakti Foundation brings a remarkable level of dedication and professionalism to their work. Their partnerships are outcome-focused and their team is passionate about creating lasting social impact.",
    initials: "RJ",
    color: "#B5179E",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    setDir(next > active ? 1 : -1);
    setActive((next + testimonials.length) % testimonials.length);
  };

  const t = testimonials[active];

  return (
    <section className={`section ${styles.section}`} id="testimonials">
      <div className={styles.bgGlow} style={{ background: `radial-gradient(circle, ${t.color}14 0%, transparent 70%)` }} />

      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">Testimonials</div>
          <h2>
            Voices of <span className="gradient-text">Impact</span>
          </h2>
        </motion.div>

        <div className={styles.testimonialArea}>
          {/* Large quote mark */}
          <div className={styles.quoteSymbol}>&ldquo;</div>

          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={t.id}
              className={`glass-card ${styles.card}`}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>

              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: `linear-gradient(135deg, ${t.color}66, ${t.color}22)`, borderColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <strong className={styles.authorName} style={{ color: t.color }}>
                    {t.name}
                  </strong>
                  <span className={styles.authorRole}>{t.role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className={styles.navRow}>
            <button
              className={styles.navBtn}
              onClick={() => go(active - 1)}
              aria-label="Previous testimonial"
              id="testimonial-prev"
            >
              ←
            </button>

            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
                  onClick={() => go(i)}
                  style={i === active ? { background: testimonials[i].color } : {}}
                  aria-label={`Go to testimonial ${i + 1}`}
                  id={`testimonial-dot-${i}`}
                />
              ))}
            </div>

            <button
              className={styles.navBtn}
              onClick={() => go(active + 1)}
              aria-label="Next testimonial"
              id="testimonial-next"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
