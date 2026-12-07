"use client";

import { motion } from "framer-motion";
import { MonitorSmartphone, Smartphone, Layout, Sparkles, Video, Image as ImageIcon, Megaphone, Wrench, SearchCheck } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "High-performance websites, landing pages, and complex web applications.",
    tools: ["Next.js", "React", "TypeScript"],
    icon: <MonitorSmartphone size={28} />,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)"
  },
  {
    title: "Mobile App Development",
    desc: "Cross-platform mobile apps for iOS and Android with seamless native experiences.",
    tools: ["React Native", "Kotlin", "Firebase"],
    icon: <Smartphone size={28} />,
    color: "#a855f7",
    bg: "rgba(168,85,247,0.1)"
  },
  {
    title: "UI/UX Design",
    desc: "Intuitive, user-centered interfaces designed for conversion and engagement.",
    tools: ["Figma", "Adobe XD", "Prototyping"],
    icon: <Layout size={28} />,
    color: "#ec4899",
    bg: "rgba(236,72,153,0.1)"
  },
  {
    title: "Graphic Design",
    desc: "Visual branding, logo design, marketing visuals, and custom graphic assets for businesses.",
    tools: ["Photoshop", "Illustrator", "Figma"],
    icon: <Sparkles size={28} />,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)"
  },
  {
    title: "Motion Content",
    desc: "Dynamic video editing and motion graphics for social media and advertising.",
    tools: ["Premiere Pro", "After Effects"],
    icon: <Video size={28} />,
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)"
  },
  {
    title: "Social Media Visuals",
    desc: "Eye-catching posters, banners, and digital assets optimized for social platforms.",
    tools: ["Photoshop", "Canva", "Lightroom"],
    icon: <ImageIcon size={28} />,
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.1)"
  },
  {
    title: "Social Media Ads",
    desc: "Data-driven ad creatives designed to maximize CTR and drive conversions.",
    tools: ["Meta Ads", "A/B Testing", "Copywriting"],
    icon: <Megaphone size={28} />,
    color: "#ef4444",
    bg: "rgba(239,68,68,0.1)"
  },
  {
    title: "SEO Optimization",
    desc: "Technical SEO audits, search ranking strategies, Core Web Vitals performance, and keyword indexing.",
    tools: ["Technical SEO", "Search Console", "Core Web Vitals", "Keywords"],
    icon: <SearchCheck size={28} />,
    color: "#14b8a6",
    bg: "rgba(20,184,166,0.1)"
  },
  {
    title: "Website Maintenance",
    desc: "Ongoing support, performance optimization, and security updates for your web assets.",
    tools: ["Performance", "Security", "Uptime", "Hosting"],
    icon: <Wrench size={28} />,
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)"
  }
];

export default function Services() {
  return (
    <section id="services" style={{ width: "100%", maxWidth: "1200px", margin: "8rem auto", padding: "0 clamp(1rem, 4vw, 2rem)", scrollMarginTop: "6rem" }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ marginBottom: "4rem", textAlign: "center" }}
      >
        <span style={{ fontSize: "0.9rem", color: "var(--accent-primary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>What I Do</span>
        <h2 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 700, marginBottom: "1rem", marginTop: "0.5rem", color: "var(--text-title)" }}>My Services</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>End-to-end digital solutions spanning engineering, design, and marketing.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "1.5rem" }}>
        {services.map((svc, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="glass-panel"
            style={{ 
              padding: "2.5rem 1.5rem", 
              display: "flex", 
              flexDirection: "column", 
              alignItems: "center", 
              textAlign: "center",
              background: "var(--card-bg)",
              border: "1px solid var(--card-border)",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "default"
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.borderColor = "var(--card-hover-border)";
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "var(--card-border)";
            }}
          >
            <div style={{ padding: "1.25rem", background: svc.bg, borderRadius: "24px", color: svc.color, marginBottom: "1.5rem", transition: "transform 0.3s" }}>
              {svc.icon}
            </div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text-title)" }}>{svc.title}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "1.5rem", flex: 1 }}>{svc.desc}</p>
            
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.4rem", width: "100%", borderTop: "1px solid var(--card-border)", paddingTop: "1.5rem" }}>
              {svc.tools.map(t => (
                <span key={t} style={{ fontSize: "0.75rem", padding: "0.3rem 0.75rem", background: "var(--tag-bg)", border: "1px solid var(--tag-border)", borderRadius: "999px", color: "var(--tag-text)", fontWeight: 500 }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
