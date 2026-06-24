import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import OrdersList from "@/components/OrdersList";

export default async function DashboardOrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return null;

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: {
      restaurant: true,
      orderItems: {
        include: {
          menuItem: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return <OrdersList initialOrders={orders} />;
}
