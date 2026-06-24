"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const CUISINES = [
  { name: "Pizza", emoji: "🍕", color: "#ff5a1f" },
  { name: "Sushi", emoji: "🍣", color: "#f59e0b" },
  { name: "Burgers", emoji: "🍔", color: "#ef4444" },
  { name: "Indian", emoji: "🍛", color: "#fb923c" },
  { name: "Chinese", emoji: "🥡", color: "#f97316" },
  { name: "Healthy", emoji: "🥗", color: "#10b981" },
  { name: "Desserts", emoji: "🧁", color: "#ec4899" },
  { name: "Beverages", emoji: "🧃", color: "#8b5cf6" },
];

export default function CuisineCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 220;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <style jsx>{`
        .cuisine-section {
          padding: 48px 24px;
          max-width: var(--max-width);
          margin: 0 auto;
        }
        .cuisine-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }
        .cuisine-title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--foreground);
        }
        .cuisine-nav {
          display: flex;
          gap: 8px;
        }
        .cuisine-nav-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--neutral-200);
          background: var(--card-bg);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--neutral-600);
          transition: var(--transition-fast);
        }
        .cuisine-nav-btn:hover {
          background: var(--brand-primary);
          color: #ffffff;
          border-color: var(--brand-primary);
        }
        .cuisine-scroll {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          padding-bottom: 8px;
        }
        .cuisine-scroll::-webkit-scrollbar {
          display: none;
        }
        .cuisine-card {
          flex-shrink: 0;
          scroll-snap-align: start;
          width: 140px;
          padding: 24px 16px;
          border-radius: var(--border-radius-md);
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          text-align: center;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .cuisine-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--brand-primary);
        }
        .cuisine-emoji {
          font-size: 2.25rem;
          margin-bottom: 8px;
          display: block;
        }
        .cuisine-name {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.875rem;
          color: var(--foreground);
        }
      `}</style>

      <section className="cuisine-section">
        <div className="cuisine-header">
          <h2 className="cuisine-title">Explore Cuisines</h2>
          <div className="cuisine-nav">
            <button className="cuisine-nav-btn" onClick={() => scroll("left")} aria-label="Scroll left">
              <ChevronLeft size={18} />
            </button>
            <button className="cuisine-nav-btn" onClick={() => scroll("right")} aria-label="Scroll right">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div className="cuisine-scroll" ref={scrollRef}>
          {CUISINES.map((c) => (
            <Link href={`/restaurants?cuisine=${encodeURIComponent(c.name)}`} key={c.name}>
              <div className="cuisine-card">
                <span className="cuisine-emoji">{c.emoji}</span>
                <span className="cuisine-name">{c.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
