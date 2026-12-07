"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface TechItem {
  name: string;
  category: string;
  accent: string;
  iconSrc: string;
  adaptive?: boolean;
}

const techItems: TechItem[] = [
  { name: "HTML5", category: "Markup", accent: "#E34F26", iconSrc: "/tech/html5.svg" },
  { name: "CSS3", category: "Styling", accent: "#1572B6", iconSrc: "/tech/css3.svg" },
  { name: "JavaScript", category: "Language", accent: "#F7DF1E", iconSrc: "/tech/javascript.svg" },
  { name: "TypeScript", category: "Language", accent: "#3178C6", iconSrc: "/tech/typescript.svg" },
  { name: "React", category: "Frontend", accent: "#61DAFB", iconSrc: "/tech/react.svg" },
  { name: "Next.js", category: "Full-Stack", accent: "#94a3b8", iconSrc: "/tech/nextjs.svg", adaptive: true },
  { name: "Tailwind CSS", category: "Styling", accent: "#06B6D4", iconSrc: "/tech/tailwindcss.svg" },
  { name: "Node.js", category: "Backend", accent: "#5FA04E", iconSrc: "/tech/nodejs.svg" },
  { name: "Express.js", category: "REST APIs", accent: "#94a3b8", iconSrc: "/tech/express.svg", adaptive: true },
  { name: "Supabase", category: "Backend & DB", accent: "#3ECF8E", iconSrc: "/tech/supabase.svg" },
  { name: "Firebase", category: "Cloud & Auth", accent: "#F59E0B", iconSrc: "/tech/firebase.svg" },
  { name: "SQL", category: "Database", accent: "#0EA5E9", iconSrc: "/tech/sql.svg" },
  { name: "Python", category: "Language", accent: "#3776AB", iconSrc: "/tech/python.svg" },
  { name: "Kotlin", category: "Android", accent: "#7F52FF", iconSrc: "/tech/kotlin.svg" },
  { name: "Android SDK", category: "Mobile", accent: "#3DDC84", iconSrc: "/tech/android.svg" },
  { name: "React Native", category: "Mobile", accent: "#61DAFB", iconSrc: "/tech/react.svg" },
  { name: "Jetpack Compose", category: "Android UI", accent: "#4285F4", iconSrc: "/tech/jetpackcompose.svg" },
  { name: "C#", category: "Language", accent: "#9B4F96", iconSrc: "/tech/csharp.svg" },
  { name: "C++", category: "Language", accent: "#00599C", iconSrc: "/tech/cplusplus.svg" },
  { name: "Figma", category: "UI/UX Design", accent: "#A259FF", iconSrc: "/tech/figma.svg" },
  { name: "Photoshop", category: "Creative", accent: "#31A8FF", iconSrc: "/tech/photoshop.svg" },
  { name: "Premiere Pro", category: "Video Editing", accent: "#9999FF", iconSrc: "/tech/premierepro.svg" },
  { name: "Filmora", category: "Video Editing", accent: "#00D2B8", iconSrc: "/tech/filmora.svg" },
];

function MarqueeGroup({ items, hidden }: { items: TechItem[]; hidden?: boolean }) {
  return (
    <div className="tech-marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <div
          key={item.name}
          className="glass-panel"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.7rem 1.15rem",
            borderRadius: "16px",
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
            boxShadow: "none",
            whiteSpace: "nowrap",
            transition: "border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
            cursor: "default",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = item.accent;
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = `0 8px 20px -6px ${item.accent}40`;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = "var(--card-border)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "10px",
              background: `${item.accent}18`,
              border: `1px solid ${item.accent}35`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Image
              src={item.iconSrc}
              alt={item.name}
              width={22}
              height={22}
              unoptimized
              className={item.adaptive ? "tech-icon-adaptive" : undefined}
              style={{ objectFit: "contain" }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
            <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-title)" }}>
              {item.name}
            </span>
            <span style={{ fontSize: "0.7rem", fontWeight: 500, color: "var(--text-muted)" }}>
              {item.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ marginTop: "5.5rem", width: "100%" }}
    >
      <div style={{ marginBottom: "1.25rem" }}>
        <span
          style={{
            fontSize: "0.8rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--text-muted)",
          }}
        >
          Core Languages, Frameworks &amp; Creative Tools
        </span>
      </div>

      <div className="tech-marquee-viewport">
        <div className="tech-marquee-track">
          <MarqueeGroup items={techItems} />
          <MarqueeGroup items={techItems} hidden />
        </div>
      </div>
    </motion.div>
  );
}
