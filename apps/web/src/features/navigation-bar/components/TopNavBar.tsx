"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HamburgerNavButton from "./HamburgerNavButton";
import { navBarItems } from "../config/navbar-item";
import HorizontalNavButton from "./HorizontalNavButton";

export default function TopNavBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <nav className="sticky top-0 z-50 overflow-x-hidden">
        <div className="absolute inset-0 bg-emerald-700"></div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-900"></div>

        <div className="relative w-full px-4 py-2 flex items-center gap-3 overflow-x-hidden">
          <div className="flex items-center shrink-0">
            {isHome ? (
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  window.history.pushState(null, "", "/");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="font-black text-xl whitespace-nowrap text-white bg-orange-600 border-2 border-orange-800 px-3 py-1 rounded-sm hover:bg-orange-700 transition-colors duration-150"
              >
                T2-FOX
              </a>
            ) : (
              <Link
                href="/"
                className="font-black text-xl whitespace-nowrap text-white bg-orange-600 border-2 border-orange-800 px-3 py-1 rounded-sm hover:bg-orange-700 transition-colors duration-150"
              >
                T2-FOX
              </Link>
            )}
          </div>

          <div className="hidden sm:flex flex-1 min-w-0 lg:justify-center">
            <HorizontalNavButton config={navBarItems} />
          </div>

          <div className="flex sm:hidden ml-auto">
            <HamburgerNavButton config={navBarItems} />
          </div>
        </div>
      </nav>
    </>
  );
}
