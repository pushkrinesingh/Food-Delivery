import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MapPin, Plus } from "lucide-react";

export default async function AddressesPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { defaultAddress: true },
  });

  return (
    <div className="animate-slide-up">
      <div className="dashboard-section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1 className="dashboard-section-title">Saved Addresses</h1>
          <p style={{ color: "var(--neutral-500)", fontSize: "0.875rem", marginTop: "4px" }}>
            Manage your default and secondary delivery addresses.
          </p>
        </div>
        <button className="btn btn-primary" style={{ fontSize: "0.875rem", padding: "8px 16px" }}>
          <Plus size={16} /> Add Address
        </button>
      </div>

      <div className="card-gradient" style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "24px" }}>
        <MapPin size={24} style={{ color: "var(--brand-primary)", marginTop: "2px" }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--foreground)" }}>Default Delivery Address</span>
            <span className="badge badge-premium" style={{ textTransform: "uppercase", fontSize: "0.6875rem" }}>Primary</span>
          </div>
          <p style={{ color: "var(--neutral-600)", marginTop: "10px", fontSize: "0.9375rem", lineHeight: 1.5 }}>
            {user?.defaultAddress || "No default address saved. Add one during checkout."}
          </p>
        </div>
      </div>
    </div>
  );
}
