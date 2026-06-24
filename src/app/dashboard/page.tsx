import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { ShoppingBag, ArrowRight, Utensils, Award } from "lucide-react";

export default async function DashboardOverviewPage() {
  const session = await getServerSession(authOptions);
  // Checked in layout, but typescript requires confirmation
  if (!session || !session.user) return null;

  // Fetch orders stats
  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { restaurant: true },
    orderBy: { createdAt: "desc" },
  });

  const totalOrders = orders.length;
  const totalSpent = orders
    .filter((o) => o.paymentStatus === "PAID")
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const roundedSpent = Math.round(totalSpent * 100) / 100;

  // Recent 3 orders
  const recentOrders = orders.slice(0, 3);

  return (
    <div className="animate-slide-up">
      {/* Welcome Banner */}
      <div className="dashboard-welcome-banner">
        <div>
          <h1 className="welcome-title">Welcome Back, {session.user.name || "Foodie"}! 👋</h1>
          <p className="welcome-text">Track your live deliveries, view history, or start a new gourmet order.</p>
        </div>
        <Link href="/restaurants">
          <button className="btn btn-primary" style={{ display: "inline-flex", gap: "8px" }}>
            Order Now <ArrowRight size={16} />
          </button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-title">Total Orders</div>
          <div className="stat-value" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ShoppingBag size={24} style={{ color: "var(--brand-primary)" }} /> {totalOrders}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Total Spent</div>
          <div className="stat-value" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Award size={24} style={{ color: "var(--brand-accent)" }} /> ₹{roundedSpent}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Workspace Tier</div>
          <div className="stat-value" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Utensils size={24} style={{ color: "var(--success)" }} /> Gold Member
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="dashboard-section-header">
        <h2 className="dashboard-section-title">Recent Orders</h2>
      </div>

      {recentOrders.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="card-gradient"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px 24px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--foreground)" }}>
                  {order.restaurant.name}
                </h3>
                <p style={{ fontSize: "0.8125rem", color: "var(--neutral-500)", marginTop: "4px" }}>
                  Ordered on: {new Date(order.createdAt).toLocaleDateString()} • ID: {order.id.slice(-8).toUpperCase()}
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <span style={{ fontWeight: 700 }}>₹{order.totalAmount}</span>
                <span className={`status-badge ${order.status.toLowerCase()}`}>{order.status}</span>
              </div>
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: "12px" }}>
            <Link
              href="/dashboard/orders"
              style={{
                fontSize: "0.9375rem",
                fontWeight: 600,
                color: "var(--brand-primary)",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              View Order History →
            </Link>
          </div>
        </div>
      ) : (
        <div className="card-gradient" style={{ textAlign: "center", padding: "40px" }}>
          <p style={{ color: "var(--neutral-500)", marginBottom: "16px" }}>You haven&apos;t placed any orders yet.</p>
          <Link href="/restaurants">
            <button className="btn btn-secondary">Browse Local Restaurants</button>
          </Link>
        </div>
      )}
    </div>
  );
}
