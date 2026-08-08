"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/pw-coupon-code", label: "Coupon" },
  { href: "/pw-store-coupon-code", label: "Store Code" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="mobile-nav" aria-label="Main navigation">
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              id={`nav-${item.label.toLowerCase()}`}
              className={`mobile-nav-item ${isActive ? "active" : ""}`}
              aria-current={isActive ? "page" : undefined}
              style={{ textDecoration: "none" }}
            >
              {item.label}
              <span className="mobile-nav-dot" />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
