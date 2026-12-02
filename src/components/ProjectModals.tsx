"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  X,
  ZoomIn,
} from "lucide-react";

export interface AlbumImage {
  src: string;
  name: string;
}

export interface VideoModalData {
  title: string;
  type: string;
  videoCount?: string;
  playlistId: string;
  link?: string;
}

export interface AlbumModalData {
  title: string;
  type: string;
  albumSlug: string;
  link?: string;
  images: AlbumImage[];
}

function formatPhotoLabel(rawName: string, index: number): string {
  // Replace auto-generated Facebook numeric IDs (e.g. "494401133 1264307562371137 ... n") with a clean label
  if (/^[\d\s]+n?$/i.test(rawName.trim())) {
    return `Post Design #${index + 1}`;
  }
  return rawName;
}

export function YouTubePlaylistModal({
  video,
  onClose,
}: {
  video: VideoModalData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(8px)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "900px",
              background: "var(--background)",
              border: "1px solid var(--card-border)",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1.1rem 1.5rem",
                borderBottom: "1px solid var(--card-border)",
                background: "var(--card-bg)",
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-title)" }}>
                  {video.title}
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  {video.type} • {video.videoCount}
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                {video.link && (
                  <a
                    href={video.link}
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
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-title)",
                    }}
                  >
                    Open YouTube <ArrowUpRight size={14} />
                  </a>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close video player"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid var(--card-border)",
                    background: "var(--tag-bg)",
                    color: "var(--text-title)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div style={{ position: "relative", width: "100%", paddingTop: "56.25%", background: "#000" }}>
              <iframe
                src={`https://www.youtube.com/embed/videoseries?list=${video.playlistId}&autoplay=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PhotoAlbumModal({
  album,
  onClose,
}: {
  album: AlbumModalData | null;
  onClose: () => void;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIndex(null);
  }, [album]);

  const images = album?.images ?? [];

  const handlePrev = useCallback(() => {
    if (selectedIndex === null || images.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  }, [selectedIndex, images.length]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null || images.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % images.length);
  }, [selectedIndex, images.length]);

  useEffect(() => {
    if (!album) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedIndex !== null) setSelectedIndex(null);
        else onClose();
      } else if (e.key === "ArrowLeft" && selectedIndex !== null) {
        handlePrev();
      } else if (e.key === "ArrowRight" && selectedIndex !== null) {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [album, selectedIndex, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {album && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.82)",
            backdropFilter: "blur(10px)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          <motion.div
            initial={{ scale: 0.93, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.93, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "980px",
              maxHeight: "88vh",
              display: "flex",
              flexDirection: "column",
              background: "var(--background)",
              border: "1px solid var(--card-border)",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6)",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
                padding: "1.15rem 1.5rem",
                borderBottom: "1px solid var(--card-border)",
                background: "var(--card-bg)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: "rgba(236, 72, 153, 0.14)",
                    color: "#ec4899",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <FolderOpen size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-title)" }}>
                    {album.title}
                  </h3>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                    {album.type} • {images.length > 0 ? `${images.length} Selected Designs` : "Album Folder"}
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                {selectedIndex !== null && (
                  <button
                    onClick={() => setSelectedIndex(null)}
                    style={{
                      padding: "0.45rem 0.9rem",
                      borderRadius: "999px",
                      border: "1px solid var(--card-border)",
                      background: "var(--tag-bg)",
                      color: "var(--text-title)",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Back to Grid
                  </button>
                )}
                {album.link && (
                  <a
                    href={album.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      padding: "0.45rem 1rem",
                      borderRadius: "999px",
                      background: "#1877f2",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#ffffff",
                    }}
                  >
                    See All Posts on Facebook <ArrowUpRight size={14} />
                  </a>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close album"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid var(--card-border)",
                    background: "var(--tag-bg)",
                    color: "var(--text-title)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "1.5rem", overflowY: "auto", flex: 1 }}>
              {selectedIndex !== null && images[selectedIndex] ? (
                /* Fullscreen Lightbox View */
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      maxHeight: "64vh",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "var(--card-bg)",
                      borderRadius: "16px",
                      border: "1px solid var(--card-border)",
                      overflow: "hidden",
                      padding: "1rem",
                    }}
                  >
                    <img
                      src={images[selectedIndex].src}
                      alt={formatPhotoLabel(images[selectedIndex].name, selectedIndex)}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "58vh",
                        objectFit: "contain",
                        borderRadius: "12px",
                      }}
                    />

                    {images.length > 1 && (
                      <>
                        <button
                          onClick={handlePrev}
                          aria-label="Previous image"
                          style={{
                            position: "absolute",
                            left: "1rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "42px",
                            height: "42px",
                            borderRadius: "50%",
                            border: "1px solid rgba(255,255,255,0.2)",
                            background: "rgba(0,0,0,0.65)",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={handleNext}
                          aria-label="Next image"
                          style={{
                            position: "absolute",
                            right: "1rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "42px",
                            height: "42px",
                            borderRadius: "50%",
                            border: "1px solid rgba(255,255,255,0.2)",
                            background: "rgba(0,0,0,0.65)",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: 500 }}>
                    {formatPhotoLabel(images[selectedIndex].name, selectedIndex)} ({selectedIndex + 1} of {images.length})
                  </p>
                </div>
              ) : images.length > 0 ? (
                /* Responsive Album Grid + Facebook Complete Collection Banner */
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(205px, 1fr))",
                      gap: "1rem",
                    }}
                  >
                    {images.map((img, idx) => {
                      const label = formatPhotoLabel(img.name, idx);
                      return (
                        <motion.button
                          key={img.src}
                          whileHover={{ y: -4, scale: 1.02 }}
                          onClick={() => setSelectedIndex(idx)}
                          style={{
                            borderRadius: "16px",
                            overflow: "hidden",
                            border: "1px solid var(--card-border)",
                            background: "var(--card-bg)",
                            padding: 0,
                            cursor: "pointer",
                            textAlign: "left",
                            display: "flex",
                            flexDirection: "column",
                            position: "relative",
                          }}
                        >
                          <div style={{ width: "100%", aspectRatio: "1 / 1", overflow: "hidden", background: "#111", position: "relative" }}>
                            <img
                              src={img.src}
                              alt={label}
                              style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                top: "0.55rem",
                                right: "0.55rem",
                                width: "28px",
                                height: "28px",
                                borderRadius: "50%",
                                background: "rgba(0,0,0,0.55)",
                                backdropFilter: "blur(4px)",
                                color: "#fff",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <ZoomIn size={14} />
                            </div>
                          </div>
                          <div style={{ padding: "0.65rem 0.85rem" }}>
                            <span
                              style={{
                                fontSize: "0.8rem",
                                fontWeight: 600,
                                color: "var(--text-title)",
                                display: "block",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {label}
                            </span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Facebook Complete Archive Callout */}
                  {album.link && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "1rem",
                        padding: "1.15rem 1.5rem",
                        borderRadius: "18px",
                        background: "var(--card-bg)",
                        border: "1px solid var(--card-border)",
                      }}
                    >
                      <div>
                        <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-title)", marginBottom: "0.2rem" }}>
                          Want to see more designs & posts?
                        </h4>
                        <p style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                          These are {images.length} selected highlights. View every social post and campaign directly on the Creators Value Facebook page.
                        </p>
                      </div>
                      <a
                        href={album.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.45rem",
                          padding: "0.65rem 1.25rem",
                          borderRadius: "999px",
                          background: "#1877f2",
                          color: "#ffffff",
                          fontSize: "0.86rem",
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                        }}
                      >
                        View All on Facebook <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                /* Folder Empty State with Direct Facebook Link */
                <div
                  style={{
                    padding: "3rem 2rem",
                    textAlign: "center",
                    borderRadius: "20px",
                    border: "1.5px dashed var(--card-border)",
                    background: "var(--card-bg)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "20px",
                      background: "rgba(236, 72, 153, 0.12)",
                      color: "#ec4899",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageIcon size={30} />
                  </div>
                  <h4 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-title)" }}>
                    {album.title}
                  </h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", maxWidth: "480px", lineHeight: 1.6 }}>
                    View all live posts on Facebook below, or add images to{" "}
                    <code style={{ padding: "0.15rem 0.45rem", borderRadius: "6px", background: "var(--tag-bg)", color: "var(--text-title)" }}>
                      public/albums/{album.albumSlug}
                    </code>{" "}
                    to preview them right inside this album.
                  </p>
                  {album.link && (
                    <a
                      href={album.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.7rem 1.4rem",
                        borderRadius: "999px",
                        background: "#1877f2",
                        color: "#ffffff",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        marginTop: "0.5rem",
                      }}
                    >
                      Open All Photos on Facebook <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
