"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Layers,
  Globe,
  Smartphone,
  HeartPulse,
  Store,
  Bot,
  Compass,
  Palette,
  Lock,
  ArrowUpRight,
  Play,
  Video,
  Image as ImageIcon,
  FolderOpen,
} from "lucide-react";
import {
  YouTubePlaylistModal,
  PhotoAlbumModal,
  type AlbumImage,
  type AlbumModalData,
} from "./ProjectModals";

interface Project {
  title: string;
  category: "Web & Mobile" | "Video & Creative";
  type: string;
  domain: string;
  description: string;
  tech: string[];
  color: string;
  glowColor: string;
  icon: React.ReactNode;
  link?: string;
  linkLabel?: string;
  stageLabel?: string;
  statusBadge?: string;
  isLive?: boolean;
  playlistId?: string;
  videoCount?: string;
  thumbnail?: string;
  previewImage?: string;
  albumSlug?: string;
}

// Project Data
const projects: Project[] = [
  {
    title: "RYNC Studio",
    category: "Web & Mobile",
    type: "Digital Agency Website",
    domain: "ryncstudio.com",
    description: "Official digital studio platform built with modern performance engineering, responsive layout systems, and interactive glassmorphic UI.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    color: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    glowColor: "rgba(59, 130, 246, 0.25)",
    icon: <Globe size={28} />,
    previewImage: "/rync-preview.jpg",
    link: "https://ryncstudio.com",
    isLive: true,
    statusBadge: "LIVE",
  },
  {
    title: "Rod Martin — Artist Portfolio",
    category: "Web & Mobile",
    type: "UI/UX Design & Website",
    domain: "rodmartinartist.com",
    description: "Designed the complete UI/UX interface and web experience for fine artist Rod Martin, highlighting artworks, collections, and creative exhibitions.",
    tech: ["UI/UX Design", "Figma", "Web Design", "Portfolio"],
    color: "linear-gradient(135deg, #f59e0b, #d97706)",
    glowColor: "rgba(245, 158, 11, 0.25)",
    icon: <Palette size={28} />,
    previewImage: "/rodmartin-preview.jpg",
    link: "https://www.rodmartinartist.com",
    isLive: true,
    statusBadge: "LIVE",
  },
  {
    title: "TRT Philippines",
    category: "Web & Mobile",
    type: "Healthcare Web Platform",
    domain: "trt-philippines.vercel.app",
    description: "Modern web platform for TRT Philippines offering streamlined patient information, medical service overviews, and responsive consultation access.",
    tech: ["Next.js", "React", "Vercel", "Tailwind CSS"],
    color: "linear-gradient(135deg, #06b6d4, #0891b2)",
    glowColor: "rgba(6, 182, 212, 0.25)",
    icon: <HeartPulse size={28} />,
    previewImage: "/trt-preview.jpg",
    link: "https://trt-philippines.vercel.app",
    isLive: true,
    statusBadge: "LIVE",
  },
  {
    title: "SUKI Negosyo",
    category: "Web & Mobile",
    type: "Website & Mobile Application",
    domain: "suki-negosyo.vercel.app",
    description: "Mobile Developer & UI/UX Designer for SUKI Negosyo—designing and building the mobile interface and user experience for inventory, sales recording, barcode scanning, and digital receipts for Filipino businesses.",
    tech: ["Mobile Development", "UI/UX Design", "React Native", "Figma"],
    color: "linear-gradient(135deg, #10b981, #059669)",
    glowColor: "rgba(16, 185, 129, 0.25)",
    icon: <Store size={28} />,
    previewImage: "/suki-preview.png",
    link: "https://suki-negosyo.vercel.app",
    stageLabel: "Mobile Dev & UI/UX",
    isLive: true,
    statusBadge: "LIVE",
  },
  {
    title: "DigitalRB — AI Job Matcher",
    category: "Web & Mobile",
    type: "AI Resume Scanner & Platform",
    domain: "app://digitalrb.ai",
    description: "Intelligent career platform that scans resumes using AI to parse skills, evaluate experience, and recommend optimal matching job opportunities.",
    tech: ["AI / NLP", "Resume Scanner", "React", "Python"],
    color: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
    glowColor: "rgba(139, 92, 246, 0.25)",
    icon: <Bot size={28} />,
    previewImage: "/digitalrb-preview.jpg",
    statusBadge: "AI ENGINE",
  },
  {
    title: "SUGBO TA!",
    category: "Web & Mobile",
    type: "Tourism Web & Mobile App",
    domain: "figma.com/sugbo-ta-app-ui",
    description: "Interactive travel and tourism guide application for Cebu (Sugbo), showcasing local hotspots, heritage trails, dining destinations, and interactive maps. Currently in UI/UX design and prototyping in Figma.",
    tech: ["Figma", "Android SDK", "React", "Maps API"],
    color: "linear-gradient(135deg, #0284c7, #0369a1)",
    glowColor: "rgba(2, 132, 199, 0.25)",
    icon: <Compass size={28} />,
    previewImage: "/sugbota-preview.jpg",
    link: "https://www.figma.com/design/ZF6oEbJO3LZCajJq6ICDcF/SUGBO-TA--APP-UI?node-id=0-1&t=VwHA7jgQgor2fNhM-1",
    linkLabel: "View Figma Design",
    stageLabel: "In Design (Figma)",
    statusBadge: "FIGMA UI",
  },
  {
    title: "Filkart",
    category: "Web & Mobile",
    type: "E-Commerce Mobile Application",
    domain: "play.google.com/com.filkart.shop",
    description: "Mobile Developer & UI/UX Designer for Filkart—designing and engineering smooth mobile shopping experiences, intuitive product discovery, cart synchronization, and rapid checkout flows.",
    tech: ["Mobile Development", "UI/UX Design", "React Native", "Android SDK"],
    color: "linear-gradient(135deg, #ec4899, #db2777)",
    glowColor: "rgba(236, 72, 153, 0.25)",
    icon: <Smartphone size={28} />,
    previewImage: "/filkart-preview.jpg",
    link: "https://play.google.com/store/apps/details?id=com.filkart.shop&pcampaignid=web_share",
    linkLabel: "Get on Google Play",
    stageLabel: "Mobile Dev & UI/UX",
    isLive: true,
    statusBadge: "PLAY STORE",
  },
  {
    title: "Rachel Louisjuste — AAMW Marketing",
    category: "Web & Mobile",
    type: "UI/UX Website Prototype",
    domain: "figma.com/rachel-louisjuste",
    description: "Designed the website UI/UX and clickable Figma prototype for Rachel Louisjuste (AAMW Marketing), a business insurance & marketing client under Creators Value / Kreativ Kat.",
    tech: ["Figma", "UI/UX Design", "Web Design", "Creators Value Client"],
    color: "linear-gradient(135deg, #0284c7, #1e40af)",
    glowColor: "rgba(2, 132, 199, 0.25)",
    icon: <Palette size={28} />,
    previewImage: "/aamw-preview.jpg",
    link: "https://www.figma.com/proto/pTkvPIz8a1g1OzHNuWsnZ9/Rachel-Louisjuste-Website?node-id=83-209&t=hNEtNdBm89z1fAMA-1&scaling=scale-down-width&content-scaling=fixed&page-id=83%3A208&starting-point-node-id=83%3A209",
    linkLabel: "View Figma Prototype",
    stageLabel: "Client Work (Creators Value)",
    statusBadge: "FIGMA UI",
  },
  {
    title: "Creators Value / Kreativ Kat Visuals",
    category: "Video & Creative",
    type: "Social Media & Poster Album",
    domain: "facebook.com/creatorsvalueglobal",
    description: "Interactive album folder of marketing posters, promotional graphics, and social media visuals designed for Creators Value / Kreativ Kat.",
    tech: ["Photoshop", "Figma", "Canva", "Social Media Ads"],
    color: "linear-gradient(135deg, #ec4899, #9333ea)",
    glowColor: "rgba(236, 72, 153, 0.28)",
    icon: <FolderOpen size={28} />,
    link: "https://www.facebook.com/creatorsvalueglobal/photos",
    albumSlug: "creators-value",
    isLive: true,
    statusBadge: "ALBUM",
  },
  {
    title: "CVs Interviews — Creators Value",
    category: "Video & Creative",
    type: "Video Editing & Thumbnails",
    domain: "youtube.com/@CreatorsValue",
    description: "Full-length interview productions, custom YouTube thumbnails, and visual packaging created for Creators Value / Kreativ Kat.",
    tech: ["Premiere Pro", "CapCut", "Thumbnail Design", "DMS"],
    color: "linear-gradient(135deg, #ef4444, #dc2626)",
    glowColor: "rgba(239, 68, 68, 0.25)",
    icon: <Video size={28} />,
    playlistId: "PL4qCfB0LAoJtyuJN5e439DmYv-9Jbj1SQ",
    videoCount: "32 Videos",
    thumbnail: "https://i.ytimg.com/vi/-l0qzvtxBeo/maxresdefault.jpg",
    link: "https://www.youtube.com/playlist?list=PL4qCfB0LAoJtyuJN5e439DmYv-9Jbj1SQ",
    isLive: true,
    statusBadge: "PLAYLIST",
  },
  {
    title: "CVs Interviews Clips",
    category: "Video & Creative",
    type: "Short-Form Video & Reels",
    domain: "youtube.com/@CreatorsValue",
    description: "High-retention interview highlight clips edited with dynamic pacing, motion captions, and social-first framing for Kreativ Kat / Creators Value.",
    tech: ["CapCut", "Filmora", "Premiere Pro", "Motion Clips"],
    color: "linear-gradient(135deg, #f97316, #ea580c)",
    glowColor: "rgba(249, 115, 22, 0.25)",
    icon: <Video size={28} />,
    playlistId: "PL4qCfB0LAoJvPd1nZlNLSxSdjLj2zYlFK",
    videoCount: "61 Videos",
    thumbnail: "https://i.ytimg.com/vi/615AOkP_yRY/maxresdefault.jpg",
    link: "https://www.youtube.com/playlist?list=PL4qCfB0LAoJvPd1nZlNLSxSdjLj2zYlFK",
    isLive: true,
    statusBadge: "PLAYLIST",
  },
  {
    title: "Faith, Love and Hope — Podcast Series",
    category: "Video & Creative",
    type: "Podcast Editing & Production",
    domain: "youtube.com/@CreatorsValue",
    description: "Long-running 118-episode visual podcast & poetry series for Rod Martin on Creators Value, covering audio-video sync, visual layouts, and episode publishing.",
    tech: ["Premiere Pro", "Podcast Production", "Visual Branding"],
    color: "linear-gradient(135deg, #a855f7, #7e22ce)",
    glowColor: "rgba(168, 85, 247, 0.25)",
    icon: <Video size={28} />,
    playlistId: "PL4qCfB0LAoJvXqrQms96JYoeUI7ffe296",
    videoCount: "118 Episodes",
    thumbnail: "https://i.ytimg.com/vi/m1MATTLMBeU/maxresdefault.jpg",
    link: "https://www.youtube.com/playlist?list=PL4qCfB0LAoJvXqrQms96JYoeUI7ffe296",
    isLive: true,
    statusBadge: "PODCAST",
  },
];

const categories = ["All", "Live Websites", "Mobile & Apps", "Video & Creative"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [activeVideo, setActiveVideo] = useState<Project | null>(null);
  const [activeAlbum, setActiveAlbum] = useState<AlbumModalData | null>(null);
  const [albumsMap, setAlbumsMap] = useState<Record<string, AlbumImage[]>>({});

  useEffect(() => {
    fetch("/api/albums")
      .then((res) => (res.ok ? res.json() : { albums: {} }))
      .then((data) => {
        if (data?.albums) setAlbumsMap(data.albums);
      })
      .catch(() => {});
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Live Websites")
      return project.category === "Web & Mobile" && project.isLive && project.type !== "E-Commerce Mobile Application";
    if (filter === "Mobile & Apps")
      return project.category === "Web & Mobile" && (project.type.includes("Mobile") || project.type.includes("App"));
    if (filter === "Video & Creative") return project.category === "Video & Creative";
    return true;
  });

  const getCount = (cat: string) => {
    if (cat === "All") return projects.length;
    if (cat === "Live Websites")
      return projects.filter(
        (p) => p.category === "Web & Mobile" && p.isLive && p.type !== "E-Commerce Mobile Application"
      ).length;
    if (cat === "Mobile & Apps")
      return projects.filter(
        (p) => p.category === "Web & Mobile" && (p.type.includes("Mobile") || p.type.includes("App"))
      ).length;
    if (cat === "Video & Creative") return projects.filter((p) => p.category === "Video & Creative").length;
    return 0;
  };

  const openAlbumModal = (project: Project) => {
    if (!project.albumSlug) return;
    setActiveAlbum({
      title: project.title,
      type: project.type,
      albumSlug: project.albumSlug,
      link: project.link,
      images: albumsMap[project.albumSlug] || [],
    });
  };

  return (
    <section
      id="projects"
      style={{ width: "100%", maxWidth: "1240px", margin: "8rem auto", padding: "0 clamp(1rem, 4vw, 2rem)", scrollMarginTop: "6rem" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ marginBottom: "3.5rem", textAlign: "center" }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.5rem 1rem",
            background: "rgba(59,130,246,0.1)",
            borderRadius: "999px",
            color: "var(--accent-primary)",
            marginBottom: "1rem",
          }}
        >
          <Layers size={16} />
          <span style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Portfolio Showcase
          </span>
        </div>
        <h2 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 700, marginBottom: "1rem" }}>Featured Works</h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1.1rem",
            maxWidth: "640px",
            margin: "0 auto 2.5rem auto",
            lineHeight: 1.6,
          }}
        >
          A curated selection of live client websites, cross-platform mobile apps, AI platforms, and video & creative media productions.
        </p>

        {/* Modern Filter Navigation */}
        <div
          style={{
            display: "inline-flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.5rem",
            background: "var(--nav-bg)",
            padding: "0.4rem",
            borderRadius: "999px",
            border: "1px solid var(--card-border)",
            backdropFilter: "blur(12px)",
          }}
        >
          {categories.map((cat) => {
            const count = getCount(cat);
            const isSelected = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: "0.55rem 1.3rem",
                  borderRadius: "999px",
                  border: isSelected ? "1px solid var(--accent-primary)" : "1px solid transparent",
                  background: isSelected ? "var(--accent-primary)" : "transparent",
                  color: isSelected ? "#ffffff" : "var(--text-muted)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span>{cat}</span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "999px",
                    background: isSelected ? "rgba(255,255,255,0.25)" : "var(--tag-bg)",
                    color: isSelected ? "#ffffff" : "var(--text-muted)",
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        layout
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))", gap: "2rem" }}
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const isVideoCard = Boolean(project.playlistId && project.thumbnail);
            const isAlbumCard = Boolean(project.albumSlug);
            const albumPhotos = project.albumSlug ? albumsMap[project.albumSlug] || [] : [];

            const statusDotColor = isVideoCard
              ? "#ef4444"
              : isAlbumCard
                ? "#ec4899"
                : project.isLive
                  ? "#10b981"
                  : "var(--accent-primary)";

            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -8 }}
                key={project.title}
                className="glass-panel"
                style={{
                  borderRadius: "24px",
                  display: "flex",
                  flexDirection: "column",
                  background: "var(--card-bg)",
                  border: "1px solid var(--card-border)",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: "var(--card-shadow)",
                  transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = "var(--card-hover-border)";
                  e.currentTarget.style.boxShadow = `0 20px 40px -10px ${project.glowColor}`;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = "var(--card-border)";
                  e.currentTarget.style.boxShadow = "var(--card-shadow)";
                }}
              >
                {/* Top Browser / App Mockup Bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.85rem 1.25rem",
                    borderBottom: "1px solid var(--card-border)",
                    background: "var(--tag-bg)",
                  }}
                >
                  <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                    <div style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#ef4444" }} />
                    <div style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#f59e0b" }} />
                    <div style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#10b981" }} />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      padding: "0.2rem 0.75rem",
                      background: "var(--background)",
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                      border: "1px solid var(--card-border)",
                      maxWidth: "185px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <Lock size={10} color={statusDotColor} />
                    <span>{project.domain}</span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span
                      className={project.isLive ? "pulse-dot" : ""}
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "50%",
                        background: statusDotColor,
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: statusDotColor,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {project.statusBadge}
                    </span>
                  </div>
                </div>

                {/* Preview Canvas: Video Thumbnail OR Stacked Album Folder OR Gradient Canvas */}
                {isVideoCard ? (
                  <div
                    onClick={() => setActiveVideo(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setActiveVideo(project);
                    }}
                    style={{
                      position: "relative",
                      height: "190px",
                      overflow: "hidden",
                      cursor: "pointer",
                      borderBottom: "1px solid var(--card-border)",
                      background: "#000",
                    }}
                    title="Click to watch playlist"
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                        opacity: 0.88,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.35) 100%)",
                      }}
                    />

                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "56px",
                        height: "56px",
                        borderRadius: "50%",
                        background: "rgba(239, 68, 68, 0.92)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#ffffff",
                        boxShadow: "0 10px 25px rgba(239, 68, 68, 0.5)",
                        border: "2px solid rgba(255,255,255,0.35)",
                      }}
                    >
                      <Play size={22} fill="white" style={{ marginLeft: "2px" }} />
                    </div>

                    <div
                      style={{
                        position: "absolute",
                        bottom: "0.85rem",
                        left: "1rem",
                        right: "1rem",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "#ffffff",
                          background: "rgba(0,0,0,0.65)",
                          backdropFilter: "blur(6px)",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "999px",
                          border: "1px solid rgba(255,255,255,0.15)",
                        }}
                      >
                        {project.type}
                      </span>
                      {project.videoCount && (
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: "#ffffff",
                            background: "rgba(0,0,0,0.75)",
                            backdropFilter: "blur(6px)",
                            padding: "0.3rem 0.75rem",
                            borderRadius: "999px",
                            border: "1px solid rgba(255,255,255,0.2)",
                          }}
                        >
                          {project.videoCount}
                        </span>
                      )}
                    </div>
                  </div>
                ) : isAlbumCard ? (
                  /* Interactive Stacked Photo Album / Folder Preview */
                  <div
                    onClick={() => openAlbumModal(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") openAlbumModal(project);
                    }}
                    style={{
                      position: "relative",
                      height: "190px",
                      overflow: "hidden",
                      cursor: "pointer",
                      borderBottom: "1px solid var(--card-border)",
                      background: `linear-gradient(135deg, ${project.glowColor} 0%, transparent 90%)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    title="Click to open photo album"
                  >
                    {/* Subtle Grid Texture */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: "radial-gradient(rgba(128,128,128,0.2) 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                        opacity: 0.45,
                      }}
                    />

                    {/* Stacked Tilted Album Cards */}
                    <div style={{ position: "relative", width: "220px", height: "130px", marginTop: "6px" }}>
                      {/* Back Left Card */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "16px",
                          background: albumPhotos[2]
                            ? `url(${albumPhotos[2].src}) center/cover`
                            : "linear-gradient(135deg, #a855f7, #6366f1)",
                          border: "2px solid rgba(255,255,255,0.22)",
                          transform: "rotate(-7deg) translate(-14px, 4px)",
                          opacity: 0.78,
                          boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                        }}
                      />
                      {/* Back Right Card */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "16px",
                          background: albumPhotos[1]
                            ? `url(${albumPhotos[1].src}) center/cover`
                            : "linear-gradient(135deg, #3b82f6, #06b6d4)",
                          border: "2px solid rgba(255,255,255,0.22)",
                          transform: "rotate(7deg) translate(14px, 4px)",
                          opacity: 0.85,
                          boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                        }}
                      />
                      {/* Front Folder Card */}
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "100%",
                          borderRadius: "16px",
                          background: albumPhotos[0]
                            ? `linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.2)), url(${albumPhotos[0].src}) center/cover`
                            : project.color,
                          border: "2px solid rgba(255,255,255,0.35)",
                          boxShadow: "0 15px 30px rgba(0,0,0,0.35)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "0.45rem",
                          color: "#ffffff",
                          padding: "0.75rem",
                        }}
                      >
                        <div
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "12px",
                            background: "rgba(255,255,255,0.2)",
                            backdropFilter: "blur(6px)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <FolderOpen size={20} />
                        </div>
                        <span style={{ fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.02em", textShadow: "0 2px 6px rgba(0,0,0,0.8)" }}>
                          {albumPhotos.length > 0 ? `${albumPhotos.length}+ Posts in Album` : "Open Photo Folder"}
                        </span>
                      </div>
                    </div>

                    {/* Type Badge Bottom Left */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: "0.85rem",
                        left: "1rem",
                        right: "1rem",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "#ffffff",
                          background: "rgba(0,0,0,0.65)",
                          backdropFilter: "blur(6px)",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "999px",
                          border: "1px solid rgba(255,255,255,0.15)",
                        }}
                      >
                        {project.type}
                      </span>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          color: "#ffffff",
                          background: "rgba(236,72,153,0.85)",
                          backdropFilter: "blur(6px)",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "999px",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem",
                        }}
                      >
                        <ImageIcon size={12} /> Album
                      </span>
                    </div>
                  </div>
                ) : project.previewImage ? (
                  /* Website / App Screenshot Preview */
                  <a
                    href={project.link}
                    target={project.link ? "_blank" : undefined}
                    rel={project.link ? "noopener noreferrer" : undefined}
                    style={{
                      position: "relative",
                      height: "190px",
                      overflow: "hidden",
                      display: "block",
                      borderBottom: "1px solid var(--card-border)",
                      background: "#111",
                      cursor: project.link ? "pointer" : "default",
                    }}
                    title={project.link ? `Visit ${project.title}` : project.title}
                  >
                    <img
                      src={project.previewImage}
                      alt={project.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top center",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.08) 55%, rgba(0,0,0,0.12) 100%)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: "0.85rem",
                        left: "1rem",
                        right: "1rem",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "#ffffff",
                          background: "rgba(0,0,0,0.65)",
                          backdropFilter: "blur(6px)",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "999px",
                          border: "1px solid rgba(255,255,255,0.18)",
                        }}
                      >
                        {project.type}
                      </span>
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "12px",
                          background: project.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ffffff",
                          boxShadow: `0 6px 14px -3px ${project.glowColor}`,
                        }}
                      >
                        {project.icon}
                      </div>
                    </div>
                  </a>
                ) : (
                  <div
                    style={{
                      position: "relative",
                      height: "120px",
                      padding: "1.25rem 1.5rem",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                      overflow: "hidden",
                      background: `linear-gradient(135deg, ${project.glowColor} 0%, transparent 80%)`,
                      borderBottom: "1px solid var(--card-border)",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: "radial-gradient(rgba(128,128,128,0.2) 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                        opacity: 0.5,
                      }}
                    />

                    <div style={{ position: "relative", zIndex: 2 }}>
                      <span
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color: "var(--accent-primary)",
                          background: "var(--background)",
                          padding: "0.35rem 0.85rem",
                          borderRadius: "999px",
                          border: "1px solid var(--card-border)",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                        }}
                      >
                        {project.type}
                      </span>
                    </div>

                    <div
                      style={{
                        position: "relative",
                        zIndex: 2,
                        width: "48px",
                        height: "48px",
                        borderRadius: "16px",
                        background: project.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        boxShadow: `0 8px 16px -4px ${project.glowColor}`,
                      }}
                    >
                      {project.icon}
                    </div>
                  </div>
                )}

                {/* Main Card Content */}
                <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text-title)" }}>
                    {project.title}
                  </h3>

                  <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6, flex: 1, marginBottom: "1.75rem" }}>
                    {project.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.75rem" }}>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: "0.75rem",
                          padding: "0.3rem 0.75rem",
                          background: "var(--tag-bg)",
                          borderRadius: "999px",
                          color: "var(--tag-text)",
                          border: "1px solid var(--tag-border)",
                          fontWeight: 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Footer */}
                  <div
                    style={{
                      borderTop: "1px solid var(--card-border)",
                      paddingTop: "1.25rem",
                      marginTop: "auto",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                    }}
                  >
                    {isVideoCard ? (
                      <>
                        <button
                          onClick={() => setActiveVideo(project)}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.45rem",
                            color: "#ffffff",
                            background: "#ef4444",
                            padding: "0.6rem 1.25rem",
                            borderRadius: "999px",
                            fontSize: "0.88rem",
                            fontWeight: 600,
                            border: "none",
                            cursor: "pointer",
                            transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                            boxShadow: "0 4px 12px rgba(239, 68, 68, 0.25)",
                          }}
                        >
                          <Play size={14} fill="white" /> Watch Playlist
                        </button>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.3rem",
                              fontSize: "0.82rem",
                              color: "var(--text-muted)",
                              fontWeight: 600,
                              textDecoration: "none",
                            }}
                          >
                            YouTube <ArrowUpRight size={14} />
                          </a>
                        )}
                      </>
                    ) : isAlbumCard ? (
                      <>
                        <button
                          onClick={() => openAlbumModal(project)}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.45rem",
                            color: "#ffffff",
                            background: "#ec4899",
                            padding: "0.6rem 1.25rem",
                            borderRadius: "999px",
                            fontSize: "0.88rem",
                            fontWeight: 600,
                            border: "none",
                            cursor: "pointer",
                            transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                            boxShadow: "0 4px 12px rgba(236, 72, 153, 0.25)",
                          }}
                        >
                          <FolderOpen size={15} /> Open Album
                        </button>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.3rem",
                              fontSize: "0.82rem",
                              color: "var(--text-muted)",
                              fontWeight: 600,
                              textDecoration: "none",
                            }}
                          >
                            All on Facebook <ArrowUpRight size={14} />
                          </a>
                        )}
                      </>
                    ) : project.link ? (
                      <>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.45rem",
                            color: "#ffffff",
                            background: "var(--accent-primary)",
                            padding: "0.6rem 1.25rem",
                            borderRadius: "999px",
                            fontSize: "0.88rem",
                            fontWeight: 600,
                            textDecoration: "none",
                            transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                            boxShadow: "0 4px 12px rgba(37, 99, 235, 0.25)",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = "translateY(-2px)";
                            e.currentTarget.style.boxShadow = "0 8px 20px rgba(37, 99, 235, 0.4)";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "0 4px 12px rgba(37, 99, 235, 0.25)";
                          }}
                        >
                          {project.linkLabel || "Visit Live Site"} <ArrowUpRight size={15} />
                        </a>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>
                          {project.stageLabel || "Production"}
                        </span>
                      </>
                    ) : (
                      <>
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.45rem",
                            color: "var(--text-muted)",
                            fontSize: "0.85rem",
                            fontWeight: 500,
                          }}
                        >
                          <span
                            style={{
                              width: "7px",
                              height: "7px",
                              borderRadius: "50%",
                              background: "var(--accent-primary)",
                              display: "inline-block",
                            }}
                          />
                          Web & Mobile Build
                        </div>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>
                          {project.stageLabel || "Production"}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <YouTubePlaylistModal
        video={
          activeVideo && activeVideo.playlistId
            ? {
                title: activeVideo.title,
                type: activeVideo.type,
                videoCount: activeVideo.videoCount,
                playlistId: activeVideo.playlistId,
                link: activeVideo.link,
              }
            : null
        }
        onClose={() => setActiveVideo(null)}
      />

      <PhotoAlbumModal album={activeAlbum} onClose={() => setActiveAlbum(null)} />
    </section>
  );
}
