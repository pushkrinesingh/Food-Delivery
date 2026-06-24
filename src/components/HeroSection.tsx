"use client";

import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import Link from "next/link";

const FOOD_EMOJIS = ["🍕", "🍔", "🌮", "🍜", "🥗", "🍩", "🧁", "🍣", "🥞", "🌯"];

interface Particle {
  emoji: string;
  left: string;
  top: string;
  size: string;
  delay: string;
  duration: string;
}

export default function HeroSection() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState("");

  // Defer particle generation to after mount to prevent hydration mismatch
  useEffect(() => {
    const generated: Particle[] = FOOD_EMOJIS.map((emoji) => ({
      emoji,
      left: `${Math.random() * 90 + 5}%`,
      top: `${Math.random() * 80 + 10}%`,
      size: `${Math.random() * 1.5 + 1.5}rem`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 4 + 4}s`,
    }));
    const timer = setTimeout(() => {
      setParticles(generated);
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style jsx>{`
        .hero {
          position: relative;
          overflow: hidden;
          padding: 100px 24px 80px;
          background: linear-gradient(
            135deg,
            var(--background) 0%,
            var(--neutral-50) 100%
          );
          min-height: 520px;
          display: flex;
          align-items: center;
        }
        .hero-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }
        .hero-particle {
          position: absolute;
          animation: float var(--duration) ease-in-out infinite;
          animation-delay: var(--delay);
          opacity: 0.3;
          filter: blur(0.5px);
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: var(--max-width);
          margin: 0 auto;
          text-align: center;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          background: rgba(255, 90, 31, 0.08);
          border: 1px solid rgba(255, 90, 31, 0.15);
          border-radius: var(--border-radius-full);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--brand-primary);
          margin-bottom: 20px;
          font-family: var(--font-display);
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(2.25rem, 5vw, 3.75rem);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: var(--foreground);
          margin-bottom: 16px;
        }
        .hero-gradient-text {
          background: linear-gradient(135deg, var(--brand-primary), #f59e0b);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--neutral-500);
          max-width: 600px;
          margin: 0 auto 32px;
          line-height: 1.6;
        }
        .hero-search {
          display: flex;
          align-items: center;
          max-width: 520px;
          margin: 0 auto 28px;
          background: var(--glass-bg);
          border: 1.5px solid var(--neutral-200);
          border-radius: var(--border-radius-full);
          padding: 4px 4px 4px 20px;
          transition: var(--transition-smooth);
          backdrop-filter: var(--glass-blur);
        }
        .hero-search:focus-within {
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 3px rgba(255, 90, 31, 0.1);
        }
        .hero-search input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-size: 0.9375rem;
          color: var(--foreground);
          padding: 10px 0;
        }
        .hero-search input::placeholder {
          color: var(--neutral-400);
        }
        .hero-search-btn {
          padding: 10px 20px;
          border-radius: var(--border-radius-full);
          background: linear-gradient(135deg, var(--brand-primary), #ff7a45);
          color: #ffffff;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          font-family: var(--font-display);
          font-size: 0.875rem;
          transition: var(--transition-fast);
        }
        .hero-search-btn:hover {
          filter: brightness(1.08);
        }
        .hero-ctas {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        @media (max-width: 480px) {
          .hero {
            padding: 64px 16px 48px;
            min-height: auto;
          }
        }
      `}</style>

      <section className="hero">
        {/* Floating food particles — rendered only after mount */}
        {mounted && (
          <div className="hero-particles">
            {particles.map((p, i) => (
              <span
                key={i}
                className="hero-particle"
                style={{
                  left: p.left,
                  top: p.top,
                  fontSize: p.size,
                  "--delay": p.delay,
                  "--duration": p.duration,
                } as React.CSSProperties & Record<string, string>}
              >
                {p.emoji}
              </span>
            ))}
          </div>
        )}

        <div className="hero-content animate-slide-up">
          <div className="hero-badge">⚡ Lightning Fast Delivery</div>
          <h1 className="hero-title">
            Cravings Delivered
            <br />
            <span className="hero-gradient-text">Fast!</span>
          </h1>
          <p className="hero-subtitle">
            Explore the finest local restaurants and get gourmet meals delivered
            fresh to your doorstep in minutes.
          </p>

          <div className="hero-search">
            <input
              type="text"
              placeholder="Search for restaurants, cuisines…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Link href={search ? `/restaurants?q=${encodeURIComponent(search)}` : "/restaurants"}>
              <button className="hero-search-btn">
                <Search size={16} /> Search
              </button>
            </Link>
          </div>

          <div className="hero-ctas">
            <Link href="/restaurants">
              <button className="btn btn-primary btn-lg">Browse Restaurants</button>
            </Link>
            <Link href="/register">
              <button className="btn btn-secondary btn-lg">Join CraveBite</button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
