import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CuisineCarousel from "@/components/CuisineCarousel";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Star, Clock, Crown } from "lucide-react";

export default async function HomePage() {
  const restaurants = await prisma.restaurant.findMany({
    orderBy: { rating: "desc" },
    take: 8,
  });

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CuisineCarousel />

        {/* Popular Restaurants Section */}
        <section style={{ padding: "48px 24px", maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "var(--foreground)",
              }}
            >
              Popular Restaurants Near You
            </h2>
            <Link
              href="/restaurants"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "var(--brand-primary)",
              }}
            >
              View all →
            </Link>
          </div>

          <div className="grid-responsive">
            {restaurants.map((restaurant) => (
              <Link href={`/restaurants/${restaurant.slug}`} key={restaurant.id}>
                <div className="card-gradient" style={{ padding: 0, overflow: "hidden" }}>
                  {/* Cover Image */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "180px",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={restaurant.coverImage}
                      alt={restaurant.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                      }}
                      loading="lazy"
                    />
                    {restaurant.isPremium && (
                      <span
                        style={{
                          position: "absolute",
                          top: 12,
                          right: 12,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          padding: "4px 10px",
                          background: "linear-gradient(135deg, rgba(245, 158, 11, 0.9), rgba(251, 191, 36, 0.9))",
                          color: "#ffffff",
                          borderRadius: "var(--border-radius-full)",
                          fontSize: "0.6875rem",
                          fontWeight: 700,
                          fontFamily: "var(--font-display)",
                          backdropFilter: "blur(4px)",
                        }}
                      >
                        <Crown size={12} /> Premium
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ padding: "16px 20px" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.125rem",
                        fontWeight: 700,
                        marginBottom: 6,
                        color: "var(--foreground)",
                      }}
                    >
                      {restaurant.name}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "var(--neutral-500)",
                        marginBottom: 12,
                      }}
                    >
                      {restaurant.cuisine} • {restaurant.address}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                        fontSize: "0.8125rem",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontWeight: 600,
                          color: "var(--brand-accent)",
                        }}
                      >
                        <Star size={14} fill="currentColor" /> {restaurant.rating}
                      </span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          color: "var(--neutral-500)",
                        }}
                      >
                        <Clock size={14} /> {restaurant.deliveryTime} min
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
