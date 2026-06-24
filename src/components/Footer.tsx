"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <>
      <style jsx>{`
        .footer {
          background: var(--neutral-50);
          border-top: 1px solid var(--card-border);
          padding: 48px 24px 24px;
          margin-top: auto;
        }
        .footer-grid {
          max-width: var(--max-width);
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          margin-bottom: 40px;
        }
        .footer-brand h3 {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--foreground);
          margin-bottom: 8px;
        }
        .footer-brand h3 span {
          color: var(--brand-primary);
        }
        .footer-brand p {
          font-size: 0.875rem;
          color: var(--neutral-500);
          line-height: 1.6;
        }
        .footer-col h4 {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--foreground);
          margin-bottom: 16px;
        }
        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-links li a {
          font-size: 0.875rem;
          color: var(--neutral-500);
          transition: var(--transition-fast);
        }
        .footer-links li a:hover {
          color: var(--brand-primary);
        }
        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.875rem;
          color: var(--neutral-500);
          margin-bottom: 10px;
        }
        .footer-socials {
          display: flex;
          gap: 12px;
          margin-top: 16px;
        }
        .footer-social-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--neutral-200);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--neutral-500);
          transition: var(--transition-fast);
          cursor: pointer;
        }
        .footer-social-icon:hover {
          background: var(--brand-primary);
          color: #ffffff;
          border-color: var(--brand-primary);
        }
        .footer-bottom {
          max-width: var(--max-width);
          margin: 0 auto;
          border-top: 1px solid var(--card-border);
          padding-top: 20px;
          text-align: center;
          font-size: 0.8125rem;
          color: var(--neutral-400);
        }
      `}</style>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Crave<span>Bite</span></h3>
            <p>
              Premium food delivery platform. Discover the finest local restaurants
              and get gourmet meals delivered to your doorstep.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/restaurants">Restaurants</Link></li>
              <li><Link href="/login">Sign In</Link></li>
              <li><Link href="/register">Create Account</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><Link href="#">Help Center</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Refund Policy</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-contact-item">
              <Mail size={14} /> support@cravebite.com
            </div>
            <div className="footer-contact-item">
              <Phone size={14} /> +91 98765 43210
            </div>
            <div className="footer-contact-item">
              <MapPin size={14} /> Food District, Gourmet City
            </div>
            <div className="footer-socials">
              <span className="footer-social-icon"><Instagram size={16} /></span>
              <span className="footer-social-icon"><Twitter size={16} /></span>
              <span className="footer-social-icon"><Facebook size={16} /></span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} CraveBite. All rights reserved. Made with ❤️ for food lovers.
        </div>
      </footer>
    </>
  );
}
