"use client";

import { motion, type Variants } from "framer-motion";
import { Code2, PenTool, Smartphone, Trophy, Terminal, Award, ChevronRight, Mail, MapPin, Download } from "lucide-react";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Highlight from "@/components/Highlight";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "6.5rem" }}>
      <Navbar />
      
      {/* Hero Section */}
      <motion.section 
        id="home"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ textAlign: "center", marginBottom: "4rem", padding: "0 2rem" }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "var(--tag-bg)", border: "1px solid var(--card-border)", borderRadius: "999px", marginBottom: "2rem" }}>
          <MapPin size={16} color="var(--accent-primary)" />
          <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Mabolo, Cebu City, Philippines</span>
        </div>
        <h1 style={{ fontSize: "clamp(2.5rem, 8vw, 4.5rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1.2rem", letterSpacing: "-0.03em", color: "var(--text-title)" }}>
          Hi, I'm <span style={{ color: "var(--accent-primary)" }}>Ralph Daniel</span>.
        </h1>
        <h2 style={{ fontSize: "clamp(1.2rem, 4vw, 2rem)", fontWeight: 500, color: "var(--text-title)", marginBottom: "1.5rem" }}>
          Full-Stack Engineer & Mobile Developer
        </h2>
        <p style={{ fontSize: "clamp(1rem, 3vw, 1.1rem)", color: "var(--text-muted)", maxWidth: "700px", margin: "0 auto 2.5rem auto", lineHeight: 1.6 }}>
          I combine strong technical expertise in the Android SDK, TypeScript, and backend architectures 
          with a refined eye for UI/UX and graphic design. An entrepreneurial problem-solver passionate about crafting end-to-end digital products.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <motion.a 
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ padding: "1rem 2rem", fontSize: "1rem", fontWeight: 600, borderRadius: "999px", background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", color: "#ffffff", display: "inline-flex", alignItems: "center", gap: "0.5rem", boxShadow: "0 4px 15px rgba(37,99,235,0.3)" }}
          >
            View My Work <ChevronRight size={18} />
          </motion.a>
          <motion.a 
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-panel"
            style={{ padding: "1rem 2rem", fontSize: "1rem", fontWeight: 600, color: "var(--text-title)", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            <Download size={18} /> Download Resume
          </motion.a>
          <motion.a 
            href="mailto:rbersonda09@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-panel"
            style={{ padding: "1rem 2rem", fontSize: "1rem", fontWeight: 600, color: "var(--text-title)", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            <Mail size={18} /> Contact Me
          </motion.a>
        </div>
      </motion.section>

      <About />

      {/* Bento Grid */}
      <motion.div 
        id="skills"
        className="bento-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ scrollMarginTop: "6rem" }}
      >
        {/* Core Tech Stack */}
        <motion.div variants={itemVariants} className="glass-panel" style={{ gridColumn: "span 2", padding: "2.5rem", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ padding: "0.75rem", background: "rgba(59,130,246,0.1)", borderRadius: "12px", color: "var(--accent-primary)" }}>
              <Code2 size={24} />
            </div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 600, color: "var(--text-title)" }}>Frontend & Backend Stack</h3>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1.6, marginBottom: "1rem" }}>
            Extensive experience in <strong>React.js, Node.js, Express.js, and REST APIs</strong>. 
            Proficient in Python, C++, and C# for robust logic and system-level tasks.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
            {["React.js", "Node.js", "Express", "TypeScript", "Python", "C#"].map(skill => (
              <span key={skill} style={{ padding: "0.4rem 1rem", background: "var(--tag-bg)", border: "1px solid var(--tag-border)", color: "var(--tag-text)", borderRadius: "999px", fontSize: "0.85rem", fontWeight: 500 }}>{skill}</span>
            ))}
          </div>
        </motion.div>

        {/* Mobile Dev */}
        <motion.div variants={itemVariants} className="glass-panel" style={{ gridColumn: "span 2", padding: "2.5rem", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ padding: "0.75rem", background: "rgba(168,85,247,0.1)", borderRadius: "12px", color: "var(--accent-secondary)" }}>
              <Smartphone size={24} />
            </div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 600, color: "var(--text-title)" }}>Mobile Engineering</h3>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1.6, marginBottom: "1rem" }}>
            Specializing in the <strong>Android SDK, Jetpack Compose, XML Layouts</strong>, and React Native to build performant, native-feeling applications.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
            {["Android SDK", "Jetpack Compose", "React Native", "XML"].map(skill => (
              <span key={skill} style={{ padding: "0.4rem 1rem", background: "var(--tag-bg)", border: "1px solid var(--tag-border)", color: "var(--tag-text)", borderRadius: "999px", fontSize: "0.85rem", fontWeight: 500 }}>{skill}</span>
            ))}
          </div>
        </motion.div>

        {/* AI & Workflows */}
        <motion.div variants={itemVariants} className="glass-panel" style={{ padding: "2rem", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ padding: "0.75rem", background: "rgba(236,72,153,0.1)", borderRadius: "12px", marginBottom: "1rem", color: "#ec4899" }}>
            <Terminal size={24} />
          </div>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem", fontWeight: 600, color: "var(--text-title)" }}>AI Workflows</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.5 }}>
            Prompt Engineering, Agentic Workflows, Cursor IDE, Claude Code, and Google Antigravity.
          </p>
        </motion.div>

        {/* Design & Branding */}
        <motion.div variants={itemVariants} className="glass-panel" style={{ padding: "2rem", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ padding: "0.75rem", background: "rgba(16,185,129,0.1)", borderRadius: "12px", marginBottom: "1rem", color: "#10b981" }}>
            <PenTool size={24} />
          </div>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem", fontWeight: 600, color: "var(--text-title)" }}>UI/UX & Graphic</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.5 }}>
            Figma prototyping, Logo Design, CapCut/Premiere Pro Video Editing, and Advertising Posters.
          </p>
        </motion.div>

        {/* National Awards & Recognition */}
        <motion.div variants={itemVariants} className="glass-panel" style={{ gridColumn: "span 2", padding: "2.5rem", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ padding: "0.75rem", background: "rgba(245,158,11,0.1)", borderRadius: "12px", color: "#f59e0b" }}>
              <Award size={24} />
            </div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 600, color: "var(--text-title)" }}>National Awards & Hackathons</h3>
          </div>
          <ul style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6, paddingLeft: "1.2rem", margin: 0 }}>
            <li style={{ marginBottom: "0.5rem" }}><strong>CCS Days Hackathon 2025:</strong> Best Podium Presenter & 2nd Place Poster.</li>
            <li><strong>Hackathons 2024:</strong> 2nd place AI Web App (CCS Days), Participant (Cebu Interschool).</li>
          </ul>
        </motion.div>
      </motion.div>

      <Highlight />

      <Services />

      <Projects />
      
      <Experience />

      <Contact />
      
      {/* Footer */}
      <footer style={{ width: "100%", padding: "4rem 2rem", textAlign: "center", borderTop: "1px solid var(--card-border)", marginTop: "4rem" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem", color: "var(--text-title)" }}>Let's Build Something Great</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>Open for new opportunities and collaborations.</p>
        
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", marginBottom: "2rem" }}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="glass-panel" style={{ padding: "0.75rem", display: "inline-flex", color: "var(--text-title)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="glass-panel" style={{ padding: "0.75rem", display: "inline-flex", color: "var(--text-title)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="mailto:rbersonda09@gmail.com" className="glass-panel" style={{ padding: "0.75rem", display: "inline-flex", color: "var(--text-title)" }}>
            <Mail size={22} />
          </a>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
          © 2026 Ralph Daniel Bersonda. Designed & Built with Next.js & Framer Motion.
        </p>
      </footer>
    </main>
  );
}
