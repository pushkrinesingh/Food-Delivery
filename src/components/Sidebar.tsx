"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingBag, MapPin, Star } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Order History", href: "/dashboard/orders", icon: ShoppingBag },
    { name: "Addresses", href: "/dashboard/addresses", icon: MapPin },
    { name: "Reviews", href: "/dashboard/reviews", icon: Star },
  ];

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-brand">Workspace</div>
      <ul className="sidebar-nav">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`sidebar-nav-link ${isActive ? "active" : ""}`}
              >
                <Icon size={18} /> {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
