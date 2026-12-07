"use client";

import { AnimatePresence, motion } from "framer-motion";
import { User, Code, Briefcase, FileText, Layers, Sun, Moon, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { id: "home", label: "Home", icon: <User size={15} /> },
  { id: "about", label: "About", icon: <User size={15} /> },
  { id: "skills", label: "Skills", icon: <Code size={15} /> },
  { id: "services", label: "Services", icon: <Layers size={15} /> },
  { id: "projects", label: "Works", icon: <Briefcase size={15} /> },
  { id: "experience", label: "Experience", icon: <FileText size={15} /> },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
      setScrolled(window.scrollY > 60);

      // Top of page
      if (window.scrollY < 200) {
        setActive("home");
        return;
      }

      // Near bottom of document
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActive("experience");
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

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActive(id);
    setMobileOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  const activeItem = navItems.find((item) => item.id === active) ?? navItems[0];

  return (
    <>
      {/* Desktop Floating Pill Navbar */}
      <motion.nav
        initial={{ y: -50, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="nav-desktop hide-scrollbar"
        style={{
          position: "fixed",
          top: scrolled ? "0.85rem" : "1.75rem",
          left: "50%",
          background: "var(--nav-bg)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid var(--nav-border)",
          borderRadius: "999px",
          padding: scrolled ? "0.28rem 0.38rem" : "0.4rem 0.5rem",
          alignItems: "center",
          gap: scrolled ? "0.12rem" : "0.25rem",
          zIndex: 50,
          maxWidth: "96vw",
          overflowX: "auto",
          whiteSpace: "nowrap",
          boxShadow: scrolled
            ? "0 14px 32px -6px rgba(0,0,0,0.28)"
            : "0 10px 25px -5px rgba(0,0,0,0.15)",
          transition:
            "top 0.3s cubic-bezier(0.16, 1, 0.3, 1), padding 0.3s cubic-bezier(0.16, 1, 0.3, 1), gap 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease",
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
                padding: scrolled ? "0.36rem 0.8rem" : "0.5rem 1.1rem",
                borderRadius: "999px",
                color: isCurrent ? "var(--accent-primary)" : "var(--nav-item-text)",
                background: isCurrent ? "var(--nav-item-active-bg)" : "transparent",
                border: isCurrent ? "1px solid var(--card-border)" : "1px solid transparent",
                display: "flex",
                alignItems: "center",
                gap: scrolled ? "0.35rem" : "0.45rem",
                fontSize: scrolled ? "0.8rem" : "0.88rem",
                fontWeight: isCurrent ? 600 : 500,
                transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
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
              width: scrolled ? "30px" : "36px",
              height: scrolled ? "30px" : "36px",
              borderRadius: "50%",
              border: "1px solid var(--nav-border)",
              background: "var(--nav-item-active-bg)",
              color: "var(--text-title)",
              cursor: "pointer",
              marginLeft: scrolled ? "0.15rem" : "0.25rem",
              transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
              flexShrink: 0,
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        )}
      </motion.nav>

      {/* Mobile Hamburger Navbar */}
      <nav
        aria-label="Mobile Navigation"
        className="nav-mobile"
        style={{
          position: "fixed",
          top: scrolled ? "0.75rem" : "1.15rem",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100% - 2rem)",
          maxWidth: "460px",
          zIndex: 50,
          transition: "top 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: scrolled ? "0.45rem 0.65rem 0.45rem 1rem" : "0.55rem 0.75rem 0.55rem 1.1rem",
            borderRadius: "999px",
            background: "var(--nav-bg)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid var(--nav-border)",
            boxShadow: scrolled
              ? "0 14px 32px -6px rgba(0,0,0,0.28)"
              : "0 10px 25px -5px rgba(0,0,0,0.15)",
            transition: "padding 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease",
          }}
        >
          <a
            href="#home"
            onClick={(e) => handleClick(e, "home")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "var(--text-title)",
              fontWeight: 700,
              fontSize: "0.92rem",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--accent-primary)",
                display: "inline-block",
              }}
            />
            <span>Ralph Daniel</span>
            <span style={{ color: "var(--text-muted)", fontWeight: 500, fontSize: "0.78rem" }}>
              · {activeItem.label}
            </span>
          </a>

          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            {mounted && (
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  border: "1px solid var(--nav-border)",
                  background: "var(--nav-item-active-bg)",
                  color: "var(--text-title)",
                  cursor: "pointer",
                }}
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid var(--nav-border)",
                background: mobileOpen ? "var(--accent-primary)" : "var(--nav-item-active-bg)",
                color: mobileOpen ? "#ffffff" : "var(--text-title)",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{
                marginTop: "0.6rem",
                padding: "0.6rem",
                borderRadius: "22px",
                background: "var(--nav-bg)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid var(--nav-border)",
                boxShadow: "0 18px 40px -8px rgba(0,0,0,0.35)",
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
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
                      display: "flex",
                      alignItems: "center",
                      gap: "0.7rem",
                      padding: "0.75rem 1rem",
                      borderRadius: "14px",
                      color: isCurrent ? "var(--accent-primary)" : "var(--text-title)",
                      background: isCurrent ? "var(--nav-item-active-bg)" : "transparent",
                      border: isCurrent ? "1px solid var(--card-border)" : "1px solid transparent",
                      fontSize: "0.95rem",
                      fontWeight: isCurrent ? 600 : 500,
                      transition: "all 0.2s ease",
                    }}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
