"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedAvatarRing from "./AnimatedAvatarRing";
import styles from "./TeamSection.module.css";

const teamMembers = [
  {
    name: "Radha Chawla Sharma",
    role: "Co-Founder and Director",
    image: "/images/radha-chawla-sharma.jpg",
    color: "#E01F7A",
    bio: "She is the founder and Director of Vamashakti Foundation. She is an experienced and seasoned HR professional who has been working as a PoSH Consultant, Coach, and Mentor also encompassing PSEA and DE&I since 2013. She is the Official Spokesperson for the Women's Indian Chamber Of Commerce & Industry, a Council Member of the anti-Sexual Harassment National Council, a leader of G100: Group of 100 Global Women Leaders, and Founder of the Women International Task Force.",
  },
  {
    name: "Anupam Sharma",
    role: "Co-Founder and Executive Director",
    image: "/images/anupam-sharma.jpg",
    color: "#0D9488",
    bio: "Anupam is the Co-founder of the Vamashakti Foundation. He co-founded the Vamashakti Foundation to empower women and underprivileged children in health, women entrepreneurship, and education. He is a certified Yoga teacher, wellness trainer, and coach helping people lead a great life through mindfulness skills. He also worked as a corporate Trainer, Coach, and Consultant for behavior and management skills.",
  },
];

export default function TeamSection() {
  return (
    <section className={`section ${styles.section}`} id="team">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">Leadership &amp; Vision</div>
          <h2>
            Meet Our <span className="gradient-text">Leadership Team</span>
          </h2>
          <p className={styles.subtext}>
            Driven by passion and decades of expertise in HR, mindfulness, social development, and women&apos;s rights.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              className={`glass-card ${styles.card}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              <div className={styles.imageCol} style={{ position: "relative" }}>
                <AnimatedAvatarRing color={member.color} size={300} />
                <div className={styles.imageFrame} style={{ borderColor: `${member.color}40`, position: "relative", zIndex: 2 }}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={280}
                    height={280}
                    className={styles.memberImg}
                  />
                  <div className={styles.imageGlow} style={{ background: `radial-gradient(circle, ${member.color}25 0%, transparent 70%)` }} />
                </div>
              </div>

              <div className={styles.infoCol}>
                <h3 className={styles.name}>{member.name}</h3>
                <span className={styles.role} style={{ color: member.color }}>{member.role}</span>
                <div className={styles.divider} style={{ background: member.color }} />
                <p className={styles.bio}>{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
