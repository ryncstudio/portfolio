"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import type { ContributionDay, GitHubContributionsPayload } from "@/app/api/github/route";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--gh-level-0)",
  1: "var(--gh-level-1)",
  2: "var(--gh-level-2)",
  3: "var(--gh-level-3)",
  4: "var(--gh-level-4)",
};

function getMonthLabels(weeks: ContributionDay[][]): { index: number; label: string }[] {
  const labels: { index: number; label: string }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, idx) => {
    const first = week[0];
    if (!first) return;
    const month = Number(first.date.slice(5, 7)) - 1;
    if (month !== lastMonth) {
      if (labels.length === 0 || idx - labels[labels.length - 1].index >= 3) {
        labels.push({ index: idx, label: MONTHS[month] ?? "" });
      }
      lastMonth = month;
    }
  });

  return labels;
}

export default function GitHubContributions() {
  const [data, setData] = useState<GitHubContributionsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: GitHubContributionsPayload | null) => {
        if (!active) return;
        setData(json);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const weeks = data?.weeks ?? [];
  const monthLabels = getMonthLabels(weeks);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-panel"
      style={{
        marginTop: "3.5rem",
        padding: "clamp(1.25rem, 3vw, 2rem)",
        background: "var(--card-bg)",
        border: "1px solid var(--card-border)",
        borderRadius: "24px",
        width: "100%",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "1.25rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "12px",
              background: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.28)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#10b981",
              flexShrink: 0,
            }}
          >
            <GitCommitHorizontal size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-title)", lineHeight: 1.2 }}>
              GitHub Contributions
            </h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
              {loading
                ? "Loading commit activity..."
                : data?.totalContributions !== null && data?.totalContributions !== undefined
                  ? `${data.totalContributions.toLocaleString()} contributions in the last year`
                  : "Recent coding & commit activity on @ryncstudio"}
            </p>
          </div>
        </div>

        <a
          href="https://github.com/ryncstudio"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            padding: "0.45rem 0.95rem",
            borderRadius: "999px",
            background: "var(--tag-bg)",
            border: "1px solid var(--card-border)",
            color: "var(--text-title)",
            fontSize: "0.8rem",
            fontWeight: 600,
            transition: "border-color 0.2s ease",
          }}
        >
          <span>@ryncstudio</span>
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Heatmap */}
      {loading ? (
        <div
          style={{
            height: "130px",
            borderRadius: "14px",
            background: "var(--tag-bg)",
            border: "1px solid var(--card-border)",
          }}
        />
      ) : weeks.length > 0 ? (
        <div className="hide-scrollbar" style={{ width: "100%", overflowX: "auto", paddingBottom: "0.25rem" }}>
          <div style={{ minWidth: "700px", width: "100%" }}>
            {/* Month Labels */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `28px repeat(${weeks.length}, minmax(10px, 1fr))`,
                gap: "3px",
                marginBottom: "0.4rem",
                alignItems: "center",
              }}
            >
              <span />
              {weeks.map((_, idx) => {
                const match = monthLabels.find((m) => m.index === idx);
                return (
                  <span
                    key={idx}
                    style={{
                      fontSize: "0.68rem",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {match ? match.label : ""}
                  </span>
                );
              })}
            </div>

            {/* Day Rows + Grid Columns */}
            <div style={{ display: "flex", gap: "3px", alignItems: "stretch" }}>
              {/* Day Labels */}
              <div
                style={{
                  width: "25px",
                  flexShrink: 0,
                  display: "grid",
                  gridTemplateRows: "repeat(7, 11px)",
                  gap: "3px",
                }}
              >
                {DAY_LABELS.map((label, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: "0.65rem",
                      lineHeight: "11px",
                      color: "var(--text-muted)",
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Contribution Weeks */}
              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))`,
                  gap: "3px",
                }}
              >
                {weeks.map((week, wIdx) => (
                  <div
                    key={wIdx}
                    style={{
                      display: "grid",
                      gridTemplateRows: "repeat(7, 11px)",
                      gap: "3px",
                    }}
                  >
                    {Array.from({ length: 7 }).map((_, dIdx) => {
                      const day = week.find((d) => d.dayOfWeek === dIdx);
                      if (!day) {
                        return <span key={dIdx} style={{ width: "100%", height: "11px" }} />;
                      }
                      const isHovered = hovered?.date === day.date;
                      return (
                        <button
                          key={day.date}
                          type="button"
                          title={day.label}
                          aria-label={day.label}
                          onMouseEnter={() => setHovered(day)}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered(day)}
                          onBlur={() => setHovered(null)}
                          style={{
                            width: "100%",
                            height: "11px",
                            borderRadius: "2.5px",
                            background: LEVEL_COLORS[day.level],
                            border: isHovered ? "1px solid var(--text-title)" : "1px solid transparent",
                            padding: 0,
                            cursor: "pointer",
                            transition: "transform 0.12s ease, border-color 0.12s ease",
                            transform: isHovered ? "scale(1.18)" : "scale(1)",
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
          Contribution activity unavailable right now—view directly on{" "}
          <a
            href="https://github.com/ryncstudio"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--accent-primary)", textDecoration: "underline" }}
          >
            github.com/ryncstudio
          </a>
          .
        </p>
      )}

      {/* Footer Info & Legend */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
          marginTop: "1rem",
          paddingTop: "0.85rem",
          borderTop: "1px solid var(--card-border)",
        }}
      >
        <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", minHeight: "1.2em" }}>
          {hovered ? hovered.label : "Hover a square to inspect daily activity"}
        </span>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
          <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              style={{
                width: "11px",
                height: "11px",
                borderRadius: "2.5px",
                background: LEVEL_COLORS[lvl],
                display: "inline-block",
              }}
            />
          ))}
          <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>More</span>
        </div>
      </div>
    </motion.div>
  );
}
