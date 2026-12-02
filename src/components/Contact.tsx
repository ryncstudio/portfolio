"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" style={{ width: "100%", maxWidth: "800px", margin: "8rem auto", padding: "0 2rem", scrollMarginTop: "6rem" }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel"
        style={{ padding: "4rem 3rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", background: "var(--card-bg)" }}
      >
        <div style={{ padding: "1.2rem", background: "rgba(168,85,247,0.1)", borderRadius: "24px", color: "var(--accent-secondary)", marginBottom: "1.5rem" }}>
          <Mail size={36} />
        </div>
        <h2 style={{ fontSize: "3rem", fontWeight: 700, marginBottom: "1rem", color: "var(--text-title)" }}>Let's Work Together</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", marginBottom: "3rem", maxWidth: "500px", lineHeight: 1.6 }}>
          Whether you need a full-stack developer, a graphic designer, or both—I'm currently available for freelance projects and full-time roles.
        </p>

        <form style={{ width: "100%", display: "flex", flexDirection: "column", gap: "1.5rem" }} onSubmit={e => e.preventDefault()}>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <input type="text" placeholder="Your Name" style={{ flex: "1 1 200px", padding: "1.2rem 1.5rem", borderRadius: "12px", background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--input-color)", outline: "none", fontSize: "1rem", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor="var(--accent-secondary)"} onBlur={e => e.target.style.borderColor="var(--input-border)"} />
            <input type="email" placeholder="Your Email" style={{ flex: "1 1 200px", padding: "1.2rem 1.5rem", borderRadius: "12px", background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--input-color)", outline: "none", fontSize: "1rem", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor="var(--accent-secondary)"} onBlur={e => e.target.style.borderColor="var(--input-border)"} />
          </div>
          <input type="text" placeholder="Subject / Project Type" style={{ width: "100%", padding: "1.2rem 1.5rem", borderRadius: "12px", background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--input-color)", outline: "none", fontSize: "1rem", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor="var(--accent-secondary)"} onBlur={e => e.target.style.borderColor="var(--input-border)"} />
          <textarea placeholder="Tell me about your project..." rows={5} style={{ width: "100%", padding: "1.2rem 1.5rem", borderRadius: "12px", background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--input-color)", outline: "none", fontSize: "1rem", resize: "vertical", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor="var(--accent-secondary)"} onBlur={e => e.target.style.borderColor="var(--input-border)"} />
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ width: "100%", padding: "1.2rem", borderRadius: "12px", background: "linear-gradient(135deg, var(--accent-secondary), #7e22ce)", color: "white", fontWeight: 700, fontSize: "1.1rem", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginTop: "1rem", boxShadow: "0 4px 15px rgba(168,85,247,0.3)" }}
          >
            Send Message <Send size={18} />
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
