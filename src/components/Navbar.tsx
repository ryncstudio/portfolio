"use client";

import { motion } from "framer-motion";
import { User, Code, Briefcase, FileText, Layers, Mail, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: <User size={15} /> },
    { id: "about", label: "About", icon: <User size={15} /> },
    { id: "skills", label: "Skills", icon: <Code size={15} /> },
    { id: "services", label: "Services", icon: <Layers size={15} /> },
    { id: "projects", label: "Works", icon: <Briefcase size={15} /> },
    { id: "experience", label: "Experience", icon: <FileText size={15} /> },
    { id: "contact", label: "Contact", icon: <Mail size={15} /> },
  ];

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("portfolio-theme") as "dark" | "light" | null;
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const initial = saved || (prefersLight ? "light" : "dark");
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  // Real-time Scroll Spy to track current section
  useEffect(() => {
    const handleScroll = () => {
      // Top of page
      if (window.scrollY < 200) {
        setActive("home");
        return;
      }

      // Near bottom of document
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActive("contact");
        return;
      }

      // Check sections from bottom to top
      const scrollPosition = window.scrollY + 200;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const item = navItems[i];
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top) {
            setActive(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActive(id);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -50, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="hide-scrollbar"
      style={{
        position: "fixed",
        top: "1.75rem",
        left: "50%",
        background: "var(--nav-bg)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid var(--nav-border)",
        borderRadius: "999px",
        padding: "0.4rem 0.5rem",
        display: "flex",
        alignItems: "center",
        gap: "0.25rem",
        zIndex: 50,
        maxWidth: "96vw",
        overflowX: "auto",
        whiteSpace: "nowrap",
        boxShadow: "0 10px 25px -5px rgba(0,0,0,0.15)"
      }}
    >
      {navItems.map((item) => {
        const isCurrent = active === item.id;
        return (
          <a 
            key={item.id} 
            href={`#${item.id}`}
            onClick={(e) => handleClick(e, item.id)}
            style={{
              padding: "0.5rem 1.1rem",
              borderRadius: "999px",
              color: isCurrent ? "var(--accent-primary)" : "var(--nav-item-text)",
              background: isCurrent ? "var(--nav-item-active-bg)" : "transparent",
              border: isCurrent ? "1px solid var(--card-border)" : "1px solid transparent",
              display: "flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.88rem",
              fontWeight: isCurrent ? 600 : 500,
              transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)"
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </a>
        );
      })}

      {/* Theme Toggle Button */}
      {mounted && (
        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid var(--nav-border)",
            background: "var(--nav-item-active-bg)",
            color: "var(--text-title)",
            cursor: "pointer",
            marginLeft: "0.25rem",
            transition: "all 0.2s ease",
            flexShrink: 0
          }}
          onMouseOver={e => e.currentTarget.style.transform = "scale(1.08)"}
          onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      )}
    </motion.nav>
  );
}
