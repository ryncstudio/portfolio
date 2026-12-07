"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { 
  Briefcase, 
  GraduationCap, 
  Database, 
  Palette, 
  Layout, 
  Calendar, 
  Sparkles, 
  Award,
  Building2
} from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  badge: "Work" | "Training" | "OJT / Internship" | "Education";
  description: string;
  skills: string[];
  icon: React.ReactNode;
  color: string;
}

export default function Experience() {
  const [filter, setFilter] = useState("All");

  const experiences: ExperienceItem[] = [
    {
      role: "Lead Full-Stack Engineer & Mobile Developer",
      company: "RYNC Studio",
      date: "Jan 2026 – Present",
      badge: "Work",
      description: "Founded and scaled a freelance development studio, serving as the primary engineer and designer to deliver high-performance web and mobile solutions for clients.",
      skills: ["Next.js", "React Native", "TypeScript", "UI/UX Architecture"],
      icon: <Briefcase size={22} />,
      color: "var(--accent-primary)"
    },
    {
      role: "Graphic Designer",
      company: "Unibrew Industry Trading",
      date: "Jan 2026 – Feb 2026",
      badge: "Work",
      description: "Designed marketing collateral, promotional visuals, and branding assets to elevate commercial presence and campaign engagement.",
      skills: ["Brand Assets", "Promotional Visuals", "Marketing Collateral", "Photoshop"],
      icon: <Palette size={22} />,
      color: "#ec4899"
    },
    {
      role: "UI/UX & Frontend Developer",
      company: "LeadAI",
      date: "Oct 2025 – Nov 2025",
      badge: "Training",
      description: "Completed an intensive 1-month industry training program focused on user-centered UI/UX prototyping and modern frontend interface development.",
      skills: ["UI/UX Prototyping", "Frontend Architecture", "Component Design", "Responsive Layouts"],
      icon: <Layout size={22} />,
      color: "#06b6d4"
    },
    {
      role: "UI/UX Designer and DMS",
      company: "Kreativ Kat / Creators Value",
      date: "July 2025 – Nov 2025",
      badge: "Work",
      description: "Created detailed wireframes and interactive prototypes in Figma. Managed DMS tasks by producing marketing posters and performing video edits using CapCut, Filmora, and Premiere Pro.",
      skills: ["Figma", "CapCut", "Premiere Pro", "Marketing Posters", "Video Editing"],
      icon: <Palette size={22} />,
      color: "var(--accent-secondary)"
    },
    {
      role: "Graphic Designer",
      company: "OSP Cebu Corporation",
      date: "May 2025 – July 2025",
      badge: "Work",
      description: "Designed professional logos, branding assets, and marketing visuals for diverse clients while maintaining strict corporate identity standards. Gained exposure to Japanese language and culture.",
      skills: ["Logo Design", "Corporate Identity", "Illustrator", "Cross-Cultural Communication"],
      icon: <Palette size={22} />,
      color: "#f59e0b"
    },
    {
      role: "Udemy Business Upskilling & Certifications",
      company: "Udemy (Sponsored by Accenture)",
      date: "Jan 2025 – April 2025",
      badge: "Training",
      description: "Completed Accenture-sponsored, self-paced technical video courses on Udemy during my OJT period—earning multiple completion certificates to strengthen practical skills in data workflows and software development.",
      skills: ["Udemy Business", "Accenture-Sponsored", "Verified Certificates", "Self-Paced Upskilling"],
      icon: <Award size={22} />,
      color: "#0ea5e9"
    },
    {
      role: "OJT Data Analyst",
      company: "NOAH Business Application",
      date: "Jan 2025 – April 2025",
      badge: "OJT / Internship",
      description: "Supported data reporting and analysis workflows to drive business insights. Ensured database accuracy and integrity.",
      skills: ["Data Reporting", "Database Integrity", "SQL", "Business Analytics"],
      icon: <Database size={22} />,
      color: "#10b981"
    },
    {
      role: "BS Computer Science",
      company: "University of Southern Philippines Foundation",
      date: "2021 – 2025",
      badge: "Education",
      description: "Student Officer for 3 consecutive years (Vice President & Dept Representative). Achieved 2nd Place at CCS Days Hackathon for an AI web app.",
      skills: ["Algorithms", "Software Engineering", "AI Web App", "Hackathon Podium"],
      icon: <GraduationCap size={22} />,
      color: "#8b5cf6"
    }
  ];

  const categories = ["All", "Work", "Training", "Education & OJT"];

  const filtered = experiences.filter(exp => {
    if (filter === "All") return true;
    if (filter === "Work") return exp.badge === "Work";
    if (filter === "Training") return exp.badge === "Training";
    if (filter === "Education & OJT") return exp.badge === "Education" || exp.badge === "OJT / Internship";
    return true;
  });

  const getCount = (cat: string) => {
    if (cat === "All") return experiences.length;
    if (cat === "Work") return experiences.filter(e => e.badge === "Work").length;
    if (cat === "Training") return experiences.filter(e => e.badge === "Training").length;
    if (cat === "Education & OJT") return experiences.filter(e => e.badge === "Education" || e.badge === "OJT / Internship").length;
    return 0;
  };

  return (
    <section id="experience" style={{ width: "100%", maxWidth: "1000px", margin: "8rem auto", padding: "0 clamp(1rem, 4vw, 2rem)", scrollMarginTop: "6rem" }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "3.5rem" }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "rgba(168,85,247,0.1)", borderRadius: "999px", color: "var(--accent-secondary)", marginBottom: "1rem" }}>
          <Briefcase size={16} />
          <span style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Career & Milestones</span>
        </div>
        <h2 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 700, marginBottom: "1rem", color: "var(--text-title)" }}>Experience & Training</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto 2.5rem auto", lineHeight: 1.6 }}>
          My chronological progression through industry engineering, specialized technical & design training, and academic foundations.
        </p>

        {/* Filter Tabs */}
        <div style={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem", background: "var(--nav-bg)", padding: "0.4rem", borderRadius: "999px", border: "1px solid var(--card-border)", backdropFilter: "blur(12px)" }}>
          {categories.map((cat) => {
            const count = getCount(cat);
            const isSelected = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: "999px",
                  border: isSelected ? "1px solid var(--accent-secondary)" : "1px solid transparent",
                  background: isSelected ? "var(--accent-secondary)" : "transparent",
                  color: isSelected ? "#ffffff" : "var(--text-muted)",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  cursor: "pointer",
                  transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
              >
                <span>{cat}</span>
                <span style={{ 
                  fontSize: "0.75rem", 
                  padding: "0.15rem 0.5rem", 
                  borderRadius: "999px", 
                  background: isSelected ? "rgba(255,255,255,0.25)" : "var(--tag-bg)", 
                  color: isSelected ? "#ffffff" : "var(--text-muted)" 
                }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Modern High-Tech Timeline */}
      <div style={{ position: "relative" }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((exp, idx) => (
            <motion.div 
              layout
              key={exp.company + exp.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              style={{ display: "flex", gap: "clamp(0.75rem, 3vw, 1.75rem)", position: "relative" }}
            >
              {/* Left Icon Node */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                <div style={{ 
                  width: "clamp(38px, 8vw, 50px)", 
                  height: "clamp(38px, 8vw, 50px)", 
                  borderRadius: "14px", 
                  background: "var(--card-bg)", 
                  border: `1.5px solid ${exp.color}`, 
                  boxShadow: `0 0 20px -3px ${exp.color}40`,
                  display: "flex", 
                  justifyContent: "center", 
                  alignItems: "center", 
                  color: exp.color, 
                  flexShrink: 0,
                  transition: "all 0.3s"
                }}>
                  {exp.icon}
                </div>
              </div>
              
              {/* Timeline Card */}
              <motion.div 
                whileHover={{ x: 6 }}
                className="glass-panel"
                style={{ 
                  padding: "clamp(1.25rem, 3.5vw, 2rem)", 
                  flex: 1, 
                  background: "var(--card-bg)",
                  border: "1px solid var(--card-border)",
                  borderRadius: "22px",
                  position: "relative",
                  overflow: "hidden",
                  marginBottom: "2rem",
                  boxShadow: "var(--card-shadow)",
                  transition: "border-color 0.3s, box-shadow 0.3s"
                }}
                onMouseOver={e => {
                  e.currentTarget.style.borderColor = "var(--card-hover-border)";
                }}
                onMouseOut={e => {
                  e.currentTarget.style.borderColor = "var(--card-border)";
                }}
              >
                {/* Left Accent Strip */}
                <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "3.5px", background: exp.color }} />

                {/* Card Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.35rem" }}>
                      <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--text-title)" }}>{exp.role}</h3>
                      <span style={{ 
                        fontSize: "0.75rem", 
                        padding: "0.2rem 0.65rem", 
                        background: "var(--tag-bg)", 
                        borderRadius: "999px", 
                        color: exp.color, 
                        border: `1px solid ${exp.color}50`, 
                        fontWeight: 600,
                        letterSpacing: "0.02em"
                      }}>
                        {exp.badge}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--accent-primary)", fontSize: "1rem", fontWeight: 600 }}>
                      <Building2 size={16} />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  {/* Date Badge */}
                  <div style={{ 
                    display: "inline-flex", 
                    alignItems: "center", 
                    gap: "0.4rem", 
                    padding: "0.35rem 0.9rem", 
                    background: "var(--tag-bg)", 
                    border: "1px solid var(--card-border)", 
                    borderRadius: "999px", 
                    fontSize: "0.82rem", 
                    color: "var(--text-muted)",
                    fontWeight: 500
                  }}>
                    <Calendar size={13} color="var(--accent-primary)" />
                    <span>{exp.date}</span>
                  </div>
                </div>

                {/* Description */}
                <p style={{ color: "var(--text-muted)", lineHeight: 1.65, fontSize: "0.98rem", marginBottom: "1.25rem" }}>
                  {exp.description}
                </p>

                {/* Skills/Competencies Tag Pills */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", borderTop: "1px solid var(--card-border)", paddingTop: "1rem" }}>
                  {exp.skills.map(s => (
                    <span 
                      key={s} 
                      style={{ 
                        fontSize: "0.75rem", 
                        padding: "0.25rem 0.65rem", 
                        background: "var(--tag-bg)", 
                        border: "1px solid var(--tag-border)", 
                        borderRadius: "8px", 
                        color: "var(--tag-text)",
                        fontWeight: 500
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
