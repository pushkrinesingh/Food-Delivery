"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, ShoppingBag, Clock, MapPin, CheckCircle } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  price: number;
}

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  menuItem: MenuItem;
}

interface Restaurant {
  id: string;
  name: string;
  coverImage: string;
}

interface Order {
  id: string;
  totalAmount: number;
  status: string;
  deliveryAddress: string;
  paymentStatus: string;
  createdAt: Date;
  restaurant: Restaurant;
  orderItems: OrderItem[];
}

interface OrdersListProps {
  initialOrders: Order[];
}

export default function OrdersList({ initialOrders }: OrdersListProps) {
  const [expandedOrders, setExpandedOrders] = useState<Record<string, boolean>>({});

  const toggleOrder = (orderId: string) => {
    setExpandedOrders((prev) => ({ ...prev, [orderId]: !prev[orderId] }));
  };

  const getActiveStep = (status: string) => {
    const s = status.toUpperCase();
    if (s === "PENDING") return 0;
    if (s === "PREPARING") return 1;
    if (s === "OUT_FOR_DELIVERY") return 2;
    if (s === "DELIVERED") return 3;
    return -1;
  };

  const getProgressWidth = (status: string) => {
    const s = status.toUpperCase();
    if (s === "PENDING") return "0%";
    if (s === "PREPARING") return "33.3%";
    if (s === "OUT_FOR_DELIVERY") return "66.6%";
    if (s === "DELIVERED") return "100%";
    return "0%";
  };

  return (
    <div className="animate-slide-up">
      <div className="dashboard-section-header">
        <h1 className="dashboard-section-title">Your Orders</h1>
        <p style={{ color: "var(--neutral-500)", fontSize: "0.875rem", marginTop: "4px" }}>
          View history and monitor live statuses of active orders.
        </p>
      </div>

      {initialOrders.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {initialOrders.map((order) => {
            const isExpanded = !!expandedOrders[order.id];
            const statusLower = order.status.toLowerCase();
            const isActive = ["PENDING", "PREPARING", "OUT_FOR_DELIVERY"].includes(order.status.toUpperCase());
            const activeStep = getActiveStep(order.status);

            return (
              <div className="order-card" key={order.id}>
                {/* Header */}
                <div className="order-card-header" onClick={() => toggleOrder(order.id)}>
                  <div>
                    <h2 className="order-card-title">{order.restaurant.name}</h2>
                    <p className="order-meta-info">
                      ID: {order.id.toUpperCase()} • {new Date(order.createdAt).toLocaleDateString()} at{" "}
                      {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <span style={{ fontWeight: 700, fontSize: "1.125rem" }}>₹{order.totalAmount}</span>
                    <span className={`status-badge ${statusLower}`}>{order.status}</span>
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>

                {/* Details Drawer */}
                {isExpanded && (
                  <div className="order-details-drawer">
                    <h3 style={{ fontSize: "0.9375rem", fontWeight: 700, marginBottom: "12px" }}>Order Details</h3>
                    <div className="order-items-list">
                      {order.orderItems.map((item: OrderItem) => (
                        <div className="order-item-row" key={item.id}>
                          <span style={{ color: "var(--neutral-600)" }}>
                            {item.menuItem?.name || "Gourmet Dish"} <strong style={{ color: "var(--foreground)", marginLeft: "4px" }}>x{item.quantity}</strong>
                          </span>
                          <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.875rem", color: "var(--neutral-500)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <MapPin size={14} /> <span>Delivery Address: {order.deliveryAddress}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Clock size={14} /> <span>Payment Status: <strong style={{ color: order.paymentStatus === "PAID" ? "var(--success)" : "var(--brand-primary)" }}>{order.paymentStatus}</strong></span>
                      </div>
                    </div>

                    {/* Timeline Live Tracking Progress Bar */}
                    {isActive && (
                      <div className="tracking-timeline-container">
                        <h4 className="tracking-timeline-title">Live Tracking</h4>
                        <div className="tracking-steps">
                          {/* Active tracking line indicator */}
                          <div className="tracking-line-active" style={{ width: getProgressWidth(order.status) }} />

                          {/* Node 1: Placed */}
                          <div className={`step-node ${activeStep >= 0 ? "completed" : ""} ${activeStep === 0 ? "active" : ""}`}>
                            <div className="step-circle">1</div>
                            <span className="step-label">Placed</span>
                          </div>

                          {/* Node 2: Preparing */}
                          <div className={`step-node ${activeStep >= 1 ? "completed" : ""} ${activeStep === 1 ? "active" : ""}`}>
                            <div className="step-circle">2</div>
                            <span className="step-label">Preparing</span>
                          </div>

                          {/* Node 3: On the Way */}
                          <div className={`step-node ${activeStep >= 2 ? "completed" : ""} ${activeStep === 2 ? "active" : ""}`}>
                            <div className="step-circle">3</div>
                            <span className="step-label">On the Way</span>
                          </div>

                          {/* Node 4: Delivered */}
                          <div className={`step-node ${activeStep >= 3 ? "completed" : ""} ${activeStep === 3 ? "active" : ""}`}>
                            <div className="step-circle">4</div>
                            <span className="step-label">Delivered</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {order.status.toUpperCase() === "DELIVERED" && (
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--success)", fontSize: "0.875rem", marginTop: "20px", padding: "10px", background: "rgba(16, 185, 129, 0.06)", borderRadius: "var(--border-radius-sm)" }}>
                        <CheckCircle size={16} /> <span>Your order was successfully delivered! Enjoy your meal.</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card-gradient" style={{ textAlign: "center", padding: "60px" }}>
          <ShoppingBag size={48} style={{ color: "var(--neutral-300)", marginBottom: "16px" }} />
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "8px" }}>No Orders Yet</h2>
          <p style={{ color: "var(--neutral-500)", marginBottom: "24px" }}>
            Ready to taste something delicious? Start ordering today!
          </p>
          <button className="btn btn-primary" onClick={() => (window.location.href = "/restaurants")}>
            Browse Restaurants
          </button>
        </div>
      )}
    </div>
  );
}
