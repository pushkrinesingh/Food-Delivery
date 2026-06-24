"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Plus, Minus } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  imageUrl: string;
  available: boolean;
}

interface Restaurant {
  id: string;
  name: string;
}

interface RestaurantMenuProps {
  restaurant: Restaurant;
  menuItems: MenuItem[];
}

export default function RestaurantMenu({ restaurant, menuItems }: RestaurantMenuProps) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const [vegOnly, setVegOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(menuItems.map((item) => item.category)))];

  // Filter items
  const filteredItems = menuItems.filter((item) => {
    const matchesVeg = !vegOnly || item.isVeg;
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesVeg && matchesCategory;
  });

  const getCartQuantity = (itemId: string) => {
    return cartItems.find((i) => i.id === itemId)?.quantity || 0;
  };

  const handleAdd = (item: MenuItem) => {
    addToCart(
      {
        id: item.id,
        name: item.name,
        price: item.price,
        isVeg: item.isVeg,
        imageUrl: item.imageUrl,
      },
      restaurant.id,
      restaurant.name
    );
  };

  return (
    <>
      <style jsx>{`
        .menu-container {
          display: flex;
          gap: 40px;
          margin-top: 40px;
        }
        .menu-sidebar {
          width: 240px;
          flex-shrink: 0;
          position: sticky;
          top: 100px;
          height: fit-content;
        }
        .category-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .category-item {
          padding: 12px 20px;
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.9375rem;
          color: var(--neutral-600);
          transition: var(--transition-fast);
        }
        .category-item:hover {
          background: var(--neutral-100);
          color: var(--brand-primary);
        }
        .category-item.active {
          background: rgba(255, 90, 31, 0.08);
          color: var(--brand-primary);
          border-left: 3px solid var(--brand-primary);
        }
        .menu-content {
          flex: 1;
        }
        .menu-filters {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--neutral-200);
          margin-bottom: 30px;
        }
        .veg-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          user-select: none;
        }
        .checkbox-custom {
          width: 18px;
          height: 18px;
          accent-color: var(--success);
        }
        .menu-items-grid {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .menu-item-card {
          display: flex;
          gap: 24px;
          padding: 24px;
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-sm);
          transition: var(--transition-smooth);
        }
        .menu-item-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--card-border);
        }
        .item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .veg-indicator {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 16px;
          height: 16px;
          border: 1.5px solid var(--success);
          border-radius: 3px;
          padding: 2px;
          margin-bottom: 8px;
        }
        .veg-dot {
          width: 7px;
          height: 7px;
          background-color: var(--success);
          border-radius: 50%;
        }
        .nonveg-indicator {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 16px;
          height: 16px;
          border: 1.5px solid var(--error);
          border-radius: 3px;
          padding: 2px;
          margin-bottom: 8px;
        }
        .nonveg-dot {
          width: 0;
          height: 0;
          border-left: 3.5px solid transparent;
          border-right: 3.5px solid transparent;
          border-bottom: 7px solid var(--error);
        }
        .item-name {
          font-family: var(--font-display);
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--foreground);
          margin-bottom: 6px;
        }
        .item-price {
          font-weight: 700;
          color: var(--foreground);
          font-size: 1rem;
          margin-bottom: 8px;
        }
        .item-desc {
          font-size: 0.875rem;
          color: var(--neutral-500);
          line-height: 1.5;
        }
        .item-visual {
          width: 130px;
          height: 130px;
          position: relative;
          flex-shrink: 0;
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          background: var(--neutral-100);
        }
        .item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .action-container {
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 96px;
        }
        .btn-add-cart {
          width: 100%;
          padding: 8px 12px;
          background: var(--card-bg);
          border: 1px solid var(--brand-primary);
          color: var(--brand-primary);
          border-radius: var(--border-radius-sm);
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.8125rem;
          cursor: pointer;
          box-shadow: var(--shadow-sm);
          transition: var(--transition-fast);
          text-align: center;
          text-transform: uppercase;
        }
        .btn-add-cart:hover {
          background: var(--brand-primary);
          color: #ffffff;
        }
        .qty-selector {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          background: var(--brand-primary);
          color: #ffffff;
          border-radius: var(--border-radius-sm);
          padding: 6px 10px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.875rem;
          box-shadow: var(--shadow-sm);
        }
        .qty-btn {
          border: none;
          background: none;
          color: #ffffff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2px;
        }
        @media (max-width: 768px) {
          .menu-container {
            flex-direction: column;
            gap: 24px;
          }
          .menu-sidebar {
            width: 100%;
            position: relative;
            top: 0;
          }
          .category-list {
            flex-direction: row;
            overflow-x: auto;
            scrollbar-width: none;
            padding-bottom: 4px;
          }
          .category-list::-webkit-scrollbar {
            display: none;
          }
          .category-item {
            white-space: nowrap;
            padding: 8px 16px;
          }
          .category-item.active {
            border-left: none;
            border-bottom: 3px solid var(--brand-primary);
          }
          .menu-item-card {
            padding: 16px;
            gap: 16px;
          }
          .item-visual {
            width: 100px;
            height: 100px;
          }
        }
      `}</style>

      <div className="menu-container">
        {/* Categories Sidebar */}
        <aside className="menu-sidebar">
          <ul className="category-list">
            {categories.map((cat) => (
              <li
                key={cat}
                className={`category-item ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        {/* Menu Listings */}
        <section className="menu-content">
          <div className="menu-filters">
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Menu Items ({filteredItems.length})</h2>
            <label className="veg-toggle">
              <input
                type="checkbox"
                className="checkbox-custom"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
              />
              <span className="badge badge-veg" style={{ padding: "6px 12px", borderRadius: "var(--border-radius-full)" }}>
                Veg Only
              </span>
            </label>
          </div>

          <div className="menu-items-grid animate-slide-up">
            {filteredItems.map((item) => {
              const qty = getCartQuantity(item.id);
              return (
                <div className="menu-item-card" key={item.id}>
                  {/* Info */}
                  <div className="item-info">
                    {item.isVeg ? (
                      <span className="veg-indicator" aria-label="Vegetarian">
                        <span className="veg-dot" />
                      </span>
                    ) : (
                      <span className="nonveg-indicator" aria-label="Non-Vegetarian">
                        <span className="nonveg-dot" />
                      </span>
                    )}
                    <h3 className="item-name">{item.name}</h3>
                    <div className="item-price">₹{item.price}</div>
                    <p className="item-desc">{item.description}</p>
                  </div>

                  {/* Image & Add Button */}
                  <div className="item-visual">
                    <img src={item.imageUrl} alt={item.name} className="item-image" loading="lazy" />
                    <div className="action-container">
                      {qty > 0 ? (
                        <div className="qty-selector">
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, qty - 1)} aria-label="Decrease quantity">
                            <Minus size={14} strokeWidth={3} />
                          </button>
                          <span>{qty}</span>
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, qty + 1)} aria-label="Increase quantity">
                            <Plus size={14} strokeWidth={3} />
                          </button>
                        </div>
                      ) : (
                        <button className="btn-add-cart" onClick={() => handleAdd(item)} disabled={!item.available}>
                          {item.available ? "Add" : "Out of Stock"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
