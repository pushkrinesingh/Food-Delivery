import React from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CheckoutClient from "@/components/CheckoutClient";

export default async function CheckoutPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login?callbackUrl=/checkout");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      phone: true,
      defaultAddress: true,
    },
  });

  if (!user) {
    redirect("/login?callbackUrl=/checkout");
  }

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "85vh" }}>
        <CheckoutClient user={user} />
      </main>
      <Footer />
    </>
  );
}
