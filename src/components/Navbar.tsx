"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { ShoppingCart, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { data: session } = useSession();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 24px;
          background: var(--glass-bg);
          border-bottom: 1px solid var(--glass-border);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        .nav-logo {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--foreground);
          letter-spacing: -0.02em;
        }
        .nav-logo span {
          color: var(--brand-primary);
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .nav-link {
          font-family: var(--font-display);
          font-size: 0.9375rem;
          font-weight: 500;
          color: var(--neutral-600);
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .nav-link:hover {
          color: var(--brand-primary);
        }
        .nav-cart {
          position: relative;
          display: flex;
          align-items: center;
          cursor: pointer;
          padding: 8px;
          border-radius: var(--border-radius-sm);
          transition: var(--transition-fast);
        }
        .nav-cart:hover {
          background: var(--neutral-100);
        }
        .cart-badge {
          position: absolute;
          top: 0;
          right: 0;
          min-width: 18px;
          height: 18px;
          font-size: 0.6875rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--brand-primary);
          color: #ffffff;
          border-radius: var(--border-radius-full);
          padding: 0 4px;
        }
        .nav-cta {
          padding: 8px 20px;
          border-radius: var(--border-radius-full);
          background: linear-gradient(135deg, var(--brand-primary), #ff7a45);
          color: #ffffff;
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.875rem;
          border: none;
          cursor: pointer;
          transition: var(--transition-smooth);
          box-shadow: 0 4px 14px rgba(255, 90, 31, 0.3);
        }
        .nav-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(255, 90, 31, 0.4);
        }
        .nav-signout {
          background: none;
          border: 1px solid var(--neutral-200);
          padding: 6px 14px;
          border-radius: var(--border-radius-full);
          cursor: pointer;
          font-family: var(--font-display);
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--neutral-600);
          display: flex;
          align-items: center;
          gap: 4px;
          transition: var(--transition-fast);
        }
        .nav-signout:hover {
          border-color: var(--error);
          color: var(--error);
        }
        .burger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--foreground);
          padding: 4px;
        }
        /* Mobile */
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          .nav-links.open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--glass-bg);
            backdrop-filter: blur(16px);
            border-bottom: 1px solid var(--glass-border);
            padding: 20px 24px;
            gap: 16px;
            animation: slideUp 0.3s ease;
          }
          .burger {
            display: flex;
          }
        }
      `}</style>

      <nav className="navbar">
        <Link href="/" className="nav-logo">
          Crave<span>Bite</span>
        </Link>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link href="/restaurants" className="nav-link" onClick={() => setMenuOpen(false)}>
            Restaurants
          </Link>

          {session ? (
            <>
              <Link href="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>
                <LayoutDashboard size={16} /> Dashboard
              </Link>
              <button className="nav-signout" onClick={() => signOut({ callbackUrl: "/" })}>
                <LogOut size={14} /> Sign out
              </button>
            </>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)}>
              <button className="nav-cta">Login</button>
            </Link>
          )}

          <Link href="/checkout" className="nav-cart" onClick={() => setMenuOpen(false)}>
            <ShoppingCart size={20} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
        </div>

        <button className="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </>
  );
}
