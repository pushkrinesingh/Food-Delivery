import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RestaurantMenu from "@/components/RestaurantMenu";
import { Star, Clock, Crown, MapPin } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function RestaurantDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const restaurant = await prisma.restaurant.findUnique({
    where: { slug },
    include: {
      menuItems: true,
    },
  });

  if (!restaurant) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "80vh", paddingBottom: "60px" }}>
        <style dangerouslySetInnerHTML={{ __html: `
          .header-banner {
            position: relative;
            height: 320px;
            width: 100%;
            overflow: hidden;
            display: flex;
            align-items: flex-end;
          }
          .header-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(0deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.2) 100%);
            z-index: 1;
          }
          .header-bg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .header-content {
            position: relative;
            z-index: 2;
            max-width: var(--max-width);
            margin: 0 auto;
            width: 100%;
            padding: 40px 24px;
            color: #ffffff;
          }
          .header-title-row {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 8px;
          }
          .header-title {
            font-family: var(--font-display);
            font-size: clamp(2rem, 4vw, 2.75rem);
            font-weight: 800;
            letter-spacing: -0.02em;
          }
          .premium-tag {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 4px 10px;
            background: linear-gradient(135deg, rgba(245, 158, 11, 0.9), rgba(251, 191, 36, 0.9));
            color: #ffffff;
            border-radius: var(--border-radius-full);
            font-size: 0.6875rem;
            font-weight: 700;
          }
          .header-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            font-size: 0.9375rem;
            opacity: 0.9;
            align-items: center;
          }
          .meta-item {
            display: flex;
            align-items: center;
            gap: 6px;
          }
          .meta-star {
            color: var(--brand-accent);
            fill: currentColor;
          }
          .detail-container {
            max-width: var(--max-width);
            margin: 0 auto;
            padding: 0 24px;
          }
          @media (max-width: 768px) {
            .header-banner {
              height: 240px;
            }
            .header-content {
              padding: 20px 16px;
            }
            .detail-container {
              padding: 0 16px;
            }
          }
        `}} />

        {/* cover header */}
        <div className="header-banner">
          <img src={restaurant.coverImage} alt={restaurant.name} className="header-bg" />
          <div className="header-overlay" />
          <div className="header-content animate-slide-up">
            <div className="header-title-row">
              <h1 className="header-title">{restaurant.name}</h1>
              {restaurant.isPremium && (
                <span className="premium-tag">
                  <Crown size={12} /> Premium
                </span>
              )}
            </div>
            <p style={{ opacity: 0.85, fontSize: "1rem", marginBottom: "16px" }}>{restaurant.cuisine}</p>
            <div className="header-meta">
              <span className="meta-item">
                <Star size={16} className="meta-star" /> <strong>{restaurant.rating}</strong>
              </span>
              <span style={{ opacity: 0.5 }}>|</span>
              <span className="meta-item">
                <Clock size={16} /> {restaurant.deliveryTime} mins delivery
              </span>
              <span style={{ opacity: 0.5 }}>|</span>
              <span className="meta-item">
                <MapPin size={16} /> {restaurant.address}
              </span>
            </div>
          </div>
        </div>

        {/* menu section */}
        <div className="detail-container">
          <RestaurantMenu restaurant={restaurant} menuItems={restaurant.menuItems} />
        </div>
      </main>
      <Footer />
    </>
  );
}
