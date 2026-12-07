"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "Full-Stack Engineer",
  "Mobile Developer",
  "UI/UX Designer",
  "Graphic Designer",
  "Data Analyst",
];

export default function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const currentRole = ROLES[roleIndex];
    let delay = 75;

    if (!isDeleting && text === currentRole) {
      delay = 1800;
    } else if (isDeleting && text === "") {
      delay = 280;
    } else if (isDeleting) {
      delay = 42;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else if (isDeleting) {
        setText(currentRole.slice(0, text.length - 1));
      } else {
        setText(currentRole.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <h2
      aria-label={ROLES[roleIndex]}
      style={{
        fontSize: "clamp(1.2rem, 4vw, 2rem)",
        fontWeight: 500,
        color: "var(--text-title)",
        marginBottom: "1.5rem",
        minHeight: "1.4em",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span>{text}</span>
      <span className="typewriter-cursor" aria-hidden="true" />
    </h2>
  );
}
