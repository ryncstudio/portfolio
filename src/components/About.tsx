"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { User } from "lucide-react";

// You can add as many photos as you want here!
const photos = ["/about1.jpg", "/about2.jpg", "/about3.jpg"];

export default function About() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section id="about" style={{ width: "100%", maxWidth: "1200px", margin: "8rem auto", padding: "0 2rem", scrollMarginTop: "6rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4rem", alignItems: "center" }}>
        
        {/* Text Side */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ flex: "1 1 400px" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "rgba(59,130,246,0.1)", borderRadius: "999px", color: "var(--accent-primary)", marginBottom: "1.5rem" }}>
            <User size={16} />
            <span style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>About Me</span>
          </div>
          <h2 style={{ fontSize: "3rem", fontWeight: 700, marginBottom: "1.5rem", color: "var(--text-title)" }}>
            Bridging the gap between <span style={{ color: "var(--accent-primary)" }}>logic</span> and <span style={{ color: "#ec4899" }}>creativity</span>.
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
            I am a Computer Science graduate with a relentless passion for building products that not only function flawlessly but look breathtaking. 
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: 1.8 }}>
            Whether I am engineering a complex backend system or designing a vibrant social media campaign for RYNC Studio, my philosophy remains the same: <strong>Great software must be an experience.</strong> When I'm not coding, you'll find me competing in hackathons, working as a graphic designer, or capturing life through a lens.
          </p>
        </motion.div>

        {/* Album Slideshow Side */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ flex: "1 1 400px", display: "flex", justifyContent: "center", perspective: "1000px" }}
        >
          <div 
            onClick={handleNext}
            style={{ position: "relative", width: "100%", maxWidth: "380px", aspectRatio: "3/4", cursor: "pointer" }}
            title="Click to see next photo"
          >
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "24px",
                  background: `var(--card-bg) url(${photos[currentIndex]}) center/cover`,
                  border: "1px solid var(--card-border)",
                  boxShadow: "var(--card-shadow)"
                }}
              >
                <div style={{ position: "absolute", bottom: "1rem", right: "1rem", background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)", padding: "0.35rem 0.85rem", borderRadius: "999px", color: "white", fontSize: "0.85rem", fontWeight: 600 }}>
                  {currentIndex + 1} / {photos.length}
                </div>
              </motion.div>
            </AnimatePresence>
            <p style={{ position: "absolute", bottom: "-2.5rem", width: "100%", textAlign: "center", color: "var(--text-muted)", fontSize: "0.95rem", fontWeight: 500 }}>
              📸 Click photo to view album
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
