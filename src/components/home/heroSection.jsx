// src/components/home/heroSection.jsx

"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Share2 } from "lucide-react";

const SLIDE_INTERVAL = 6000;

export default function HeroSection({ news }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const advance = useCallback(() => {
    setIndex((prev) => (prev + 1) % news.length);
  }, [news.length]);

  // Autoplay with proper cleanup
  useEffect(() => {
    if (isPaused || news.length <= 1) return;
    const timer = setInterval(advance, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, advance, news.length]);

  const handleShare = (item) => {
    const base =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://nurtwlagos.ng";
    const url = `${base}${item.href}`;
    const text = encodeURIComponent(`${item.title}\n\nRead more: ${url}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  if (!news || news.length === 0) return null;

  return (
    <div
      className="relative h-[460px] w-full overflow-hidden rounded-[var(--radius-lg)] bg-primary group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {news.map((item, i) => {
        const isActive = i === index;
        return (
          <div
            key={item.id}
            aria-hidden={!isActive}
            className={`
              absolute inset-0
              transition-opacity duration-700 ease-in-out
              ${isActive ? "opacity-100 z-10" : "opacity-0 z-0"}
            `}
          >
            {/* Image — Ken Burns only on active slide */}
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className={`object-cover object-center select-none ${isActive ? "animate-kenburns" : ""}`}
                priority={i === 0}
                draggable={false}
              />
            </div>

            {/* Top overlay — fades out on hover */}
            <div className="absolute inset-0 bg-black/25 transition-opacity duration-500 group-hover:opacity-0" />

            {/* Bottom gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 40%, transparent 70%)",
              }}
            />

            {/* Text + actions zone */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-8">
              <span className="inline-block bg-accent text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-[var(--radius-sm)] mb-3 select-none">
                Featured
              </span>
              <h2 className="text-white font-bold leading-tight mb-2 text-xl sm:text-2xl lg:text-3xl max-w-lg line-clamp-2">
                {item.title}
              </h2>
              <p className="text-white/90 text-sm leading-relaxed mb-5 max-w-md line-clamp-2">
                {item.excerpt}
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href={item.href || "/news"}
                  className="bg-white text-primary font-bold text-sm px-5 py-2.5 rounded-[var(--radius-sm)] hover:bg-accent transition-colors duration-200"
                >
                  Read Full Communique
                </Link>
                <button
                  onClick={() => handleShare(item)}
                  aria-label="Share on WhatsApp"
                  className="flex items-center gap-1.5 text-white/80 hover:text-white text-xs font-medium px-3 py-2.5 rounded-[var(--radius-sm)] border border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
                >
                  <Share2 size={13} />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Slide indicators */}
      {news.length > 1 && (
        <div className="absolute bottom-6 right-6 z-30 flex items-center gap-2">
          {news.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i);
                setIsPaused(true);
              }}
              className={`rounded-full transition-all duration-300 ${i === index ? "w-6 h-2 bg-accent" : "w-2 h-2 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      )}

      {/* Progress bar */}
      {!isPaused && (
        <div
          key={index}
          className="absolute bottom-0 left-0 h-0.5 bg-accent z-30 animate-progress"
          style={{ animationDuration: `${SLIDE_INTERVAL}ms` }}
        />
      )}
    </div>
  );
}