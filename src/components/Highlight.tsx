"use client";

import { motion } from "framer-motion";
import { Globe, Trophy } from "lucide-react";

export default function Highlight() {
  return (
    <section style={{ width: "100%", maxWidth: "1200px", margin: "4rem auto 8rem auto", padding: "0 clamp(1rem, 4vw, 2rem)" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "rgba(245,158,11,0.1)", borderRadius: "999px", color: "#f59e0b", marginBottom: "1rem" }}>
          <Globe size={16} />
          <span style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>International Recognition</span>
        </div>
        <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1rem", color: "var(--text-title)" }}>
          Competing on the <span style={{ color: "#f59e0b" }}>Global Stage</span>.
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: "1.15rem", maxWidth: "700px", margin: "0 auto" }}>
          Representing the University of Southern Philippines Foundation and the Philippines at international competitions.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))", gap: "2rem" }}>
        
        {/* Award 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel"
          style={{ overflow: "hidden", display: "flex", flexDirection: "column", border: "1px solid rgba(245,158,11,0.25)", background: "var(--card-bg)" }}
        >
          <div style={{ width: "100%", height: "280px", background: "url(/award1.jpg) center/cover" }} />
          <div style={{ padding: "clamp(1.5rem, 4vw, 2.5rem)", flex: 1, display: "flex", flexDirection: "column" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--text-title)" }}>2nd Runner-up, Creativity & Exploration</h3>
            <h4 style={{ color: "#f59e0b", fontWeight: 600, marginBottom: "1.5rem" }}>CODE International @ Universitas Brawijaya</h4>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "2rem", flex: 1 }}>
              Competed against numerous international participants and secured the 2nd Runner-up spot, showcasing innovative problem-solving and technical exploration on a global platform.
            </p>
            <a 
              href="https://www.facebook.com/share/p/1BnZKLAfjK/" 
              target="_blank" 
              rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", background: "var(--tag-bg)", color: "var(--text-title)", fontWeight: 600, borderRadius: "999px", textDecoration: "none", width: "fit-content", transition: "all 0.2s", border: "1px solid var(--card-border)" }}
              onMouseOver={e => e.currentTarget.style.borderColor="var(--accent-primary)"} 
              onMouseOut={e => e.currentTarget.style.borderColor="var(--card-border)"}
            >
              <Trophy size={16} /> View Achievement
            </a>
          </div>
        </motion.div>

        {/* Award 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-panel"
          style={{ overflow: "hidden", display: "flex", flexDirection: "column", border: "1px solid rgba(245,158,11,0.25)", background: "var(--card-bg)" }}
        >
          <div style={{ width: "100%", height: "280px", background: "url(/award2.jpg) center/cover" }} />
          <div style={{ padding: "clamp(1.5rem, 4vw, 2.5rem)", flex: 1, display: "flex", flexDirection: "column" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--text-title)" }}>2nd Place: Best Paper Presentation</h3>
            <h4 style={{ color: "#f59e0b", fontWeight: 600, marginBottom: "1.5rem" }}>FACE IT CODE INTERNATIONAL 2024</h4>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "2rem", flex: 1 }}>
              Awarded in the Health and Medical category for the research entitled <em>"Smart Healthcare: Medicine Recommendations, Nearby Pharmacies, and Emergency Services Integration"</em>.
            </p>
            <a 
              href="https://www.facebook.com/share/p/1PxxFvWZeW/" 
              target="_blank" 
              rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", background: "var(--tag-bg)", color: "var(--text-title)", fontWeight: 600, borderRadius: "999px", textDecoration: "none", width: "fit-content", transition: "all 0.2s", border: "1px solid var(--card-border)" }}
              onMouseOver={e => e.currentTarget.style.borderColor="var(--accent-primary)"} 
              onMouseOut={e => e.currentTarget.style.borderColor="var(--card-border)"}
            >
              <Trophy size={16} /> View Achievement
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
