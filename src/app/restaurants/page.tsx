import React from "react";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RestaurantsCatalog from "@/components/RestaurantsCatalog";

export default async function RestaurantsPage() {
  const restaurants = await prisma.restaurant.findMany({
    orderBy: { rating: "desc" },
  });

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "80vh" }}>
        <RestaurantsCatalog initialRestaurants={restaurants} />
      </main>
      <Footer />
    </>
  );
}
