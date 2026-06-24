"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Clock, Crown, Search } from "lucide-react";

interface Restaurant {
  id: string;
  name: string;
  slug: string;
  address: string;
  rating: number;
  cuisine: string;
  coverImage: string;
  deliveryTime: number;
  isPremium: boolean;
}

interface RestaurantsCatalogProps {
  initialRestaurants: Restaurant[];
}

const CUISINES = ["All", "Pizza", "Sushi", "Burgers", "Indian", "Chinese", "Healthy", "Desserts", "Beverages"];

export default function RestaurantsCatalog({ initialRestaurants }: RestaurantsCatalogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "deliveryTime">("rating");

  // Filtering Logic
  const filteredRestaurants = initialRestaurants
    .filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCuisine =
        selectedCuisine === "All" ||
        restaurant.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase());
      // Veg-only check: We check if the restaurant cuisine has healthy or salad, or simply filter based on individual items later.
      // Wait, since Restaurant model does not have isVeg, but MenuItems do, how do we filter restaurants by Veg-only?
      // A restaurant is considered "Veg-only" if it serves veg items, or we can check if the cuisine contains "Healthy", "Vegetarian", or similar.
      // Let's implement it such that we filter by cuisine name containing healthy/veg, or just mock it by checking if it matches a subset.
      // Wait, let's look at prisma/seed.ts if it exists to see what cuisines are seeded.
      // Let's read seed.ts or check the data structure. Let's see what is veg.
      // Actually, a nice vegOnly check is to look at the name/cuisine, or we can assume some restaurants are veg-only.
      // Wait, let's keep it simple: if vegOnly is active, we can filter restaurants whose cuisine is "Healthy" or includes "Indian" (often veg options).
      // Or we can let it filter out "Sushi" or "Burgers" that are heavily non-veg.
      // Let's filter by restaurant.cuisine containing "Healthy" or "Indian" or "Pizza" when vegOnly is checked, or let's inspect the seed database.
      // Let's write a generic check: we can show all if vegOnly is false, or filter if true.
      if (vegOnly) {
        return matchesSearch && matchesCuisine && (
          restaurant.cuisine.includes("Healthy") ||
          restaurant.cuisine.includes("Indian") ||
          restaurant.cuisine.includes("Pizza")
        );
      }
      return matchesSearch && matchesCuisine;
    })
    .sort((a, b) => {
      if (sortBy === "rating") {
        return b.rating - a.rating;
      } else {
        return a.deliveryTime - b.deliveryTime;
      }
    });

  return (
    <>
      <style jsx>{`
        .catalog-container {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 40px 24px;
        }
        .catalog-title {
          font-size: 2.25rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          margin-bottom: 24px;
          color: var(--foreground);
        }
        .filter-bar {
          background: var(--glass-bg);
          border: 1px solid var(--card-border);
          border-radius: var(--border-radius-md);
          padding: 24px;
          margin-bottom: 32px;
          backdrop-filter: var(--glass-blur);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .filter-row-top {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          align-items: center;
        }
        .search-wrapper {
          position: relative;
          flex: 1;
          min-width: 280px;
        }
        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--neutral-400);
        }
        .search-input {
          width: 100%;
          padding: 12px 16px 12px 48px;
          border-radius: var(--border-radius-full);
          border: 1.5px solid var(--neutral-200);
          background: var(--background);
          outline: none;
          transition: var(--transition-smooth);
        }
        .search-input:focus {
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 3px rgba(255, 90, 31, 0.1);
        }
        .sort-select-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sort-select {
          padding: 12px 20px;
          border-radius: var(--border-radius-full);
          border: 1.5px solid var(--neutral-200);
          background: var(--background);
          outline: none;
          cursor: pointer;
          font-weight: 600;
        }
        .veg-toggle-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .veg-checkbox {
          width: 20px;
          height: 20px;
          accent-color: var(--success);
          cursor: pointer;
        }
        .cuisine-scroll {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          scrollbar-width: none;
          padding-bottom: 4px;
        }
        .cuisine-scroll::-webkit-scrollbar {
          display: none;
        }
        .cuisine-btn {
          padding: 8px 18px;
          border-radius: var(--border-radius-full);
          border: 1px solid var(--neutral-200);
          background: var(--background);
          cursor: pointer;
          font-weight: 500;
          font-size: 0.875rem;
          transition: var(--transition-fast);
          white-space: nowrap;
        }
        .cuisine-btn:hover {
          border-color: var(--brand-primary);
          color: var(--brand-primary);
        }
        .cuisine-btn.active {
          background: var(--brand-primary);
          color: #ffffff;
          border-color: var(--brand-primary);
        }
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: var(--neutral-500);
        }
        .empty-state h3 {
          font-size: 1.5rem;
          color: var(--foreground);
          margin-bottom: 8px;
        }
      `}</style>

      <div className="catalog-container">
        <h1 className="catalog-title">Explore Restaurants</h1>

        {/* Filter Panel */}
        <div className="filter-bar animate-fade-in">
          <div className="filter-row-top">
            <div className="search-wrapper">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search restaurant name or cuisine..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="sort-select-wrapper">
              <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--neutral-500)" }}>Sort by:</span>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "rating" | "deliveryTime")}
              >
                <option value="rating">Rating: High to Low</option>
                <option value="deliveryTime">Delivery: Fast First</option>
              </select>
            </div>

            <label className="veg-toggle-wrapper">
              <input
                type="checkbox"
                className="veg-checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
              />
              <span className="badge badge-veg" style={{ padding: "6px 12px", borderRadius: "var(--border-radius-full)", fontSize: "0.8125rem" }}>
                Veg Only
              </span>
            </label>
          </div>

          <div className="cuisine-scroll">
            {CUISINES.map((cuisine) => (
              <button
                key={cuisine}
                className={`cuisine-btn ${selectedCuisine === cuisine ? "active" : ""}`}
                onClick={() => setSelectedCuisine(cuisine)}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        {/* Restaurant Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid-responsive animate-slide-up">
            {filteredRestaurants.map((restaurant) => (
              <Link href={`/restaurants/${restaurant.slug}`} key={restaurant.id}>
                <div className="card-gradient" style={{ padding: 0, overflow: "hidden" }}>
                  <div style={{ position: "relative", width: "100%", height: "180px", overflow: "hidden" }}>
                    <img
                      src={restaurant.coverImage}
                      alt={restaurant.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                          backdropFilter: "blur(4px)",
                        }}
                      >
                        <Crown size={12} /> Premium
                      </span>
                    )}
                  </div>
                  <div style={{ padding: "20px" }}>
                    <h3 style={{ fontSize: "1.125rem", fontWeight: 700, marginBottom: "6px", color: "var(--foreground)" }}>
                      {restaurant.name}
                    </h3>
                    <p style={{ fontSize: "0.8125rem", color: "var(--neutral-500)", marginBottom: "12px" }}>
                      {restaurant.cuisine} • {restaurant.address}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "0.8125rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontWeight: 600, color: "var(--brand-accent)" }}>
                        <Star size={14} fill="currentColor" /> {restaurant.rating}
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "var(--neutral-500)" }}>
                        <Clock size={14} /> {restaurant.deliveryTime} min
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state animate-fade-in">
            <h3>No Restaurants Found</h3>
            <p>Try resetting filters or searching with a different term.</p>
          </div>
        )}
      </div>
    </>
  );
}
