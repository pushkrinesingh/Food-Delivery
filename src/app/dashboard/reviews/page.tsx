import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Star, MessageSquare } from "lucide-react";

export default async function ReviewsPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return null;

  const reviews = await prisma.review.findMany({
    where: { userId: session.user.id },
    include: { restaurant: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="animate-slide-up">
      <div className="dashboard-section-header" style={{ marginBottom: "24px" }}>
        <h1 className="dashboard-section-title">Your Reviews</h1>
        <p style={{ color: "var(--neutral-500)", fontSize: "0.875rem", marginTop: "4px" }}>
          Feedback and ratings you left for restaurants.
        </p>
      </div>

      {reviews.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {reviews.map((review) => (
            <div className="card-gradient" key={review.id} style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <div>
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--foreground)" }}>
                    {review.restaurant.name}
                  </h3>
                  <span style={{ fontSize: "0.75rem", color: "var(--neutral-400)" }}>
                    Reviewed on {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--brand-accent)" }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < review.rating ? "currentColor" : "none"}
                      stroke="currentColor"
                    />
                  ))}
                </div>
              </div>
              <p style={{ color: "var(--neutral-600)", fontSize: "0.9375rem", lineHeight: 1.5 }}>
                &ldquo;{review.comment}&rdquo;
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="card-gradient" style={{ textAlign: "center", padding: "60px" }}>
          <MessageSquare size={48} style={{ color: "var(--neutral-300)", marginBottom: "16px" }} />
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "8px" }}>No Reviews Yet</h2>
          <p style={{ color: "var(--neutral-500)" }}>
            Share your feedback on restaurants after ordering to help others.
          </p>
        </div>
      )}
    </div>
  );
}
