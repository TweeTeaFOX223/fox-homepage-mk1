"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HamburgerNavButton from "./HamburgerNavButton";
import { navBarItems } from "../config/navbar-item";
import HorizontalNavButton from "./HorizontalNavButton";

// OGP画像の題名に合わせた、白い文字に茶色の縁取り。
// 縁は文字の外側に1.5pxだけ見える(paint-orderで縁を先に描き、文字を上に重ねる)。
// 上下左右のpaddingは、字の位置のずれと末尾の字間の分だけ差を付けて中央に揃えている
const logoClass =
  "pl-3 pr-2.5 pt-0.5 pb-1.5 text-[26px] sm:text-[22px] xl:text-[26px] leading-7 font-black tracking-[0.08em] whitespace-nowrap text-white [-webkit-text-stroke:3px_#431407] [paint-order:stroke_fill] bg-[#ff8a2b] border-2 border-orange-950 rounded-sm hover:bg-[#ff9f50] transition-colors duration-150";

export default function TopNavBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <nav className="sticky top-0 z-50 overflow-x-hidden">
        {/* OGP画像の看板に合わせた黄色 */}
        <div className="absolute inset-0 bg-[#ffd817]"></div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-950"></div>

        <div className="relative w-full px-3 py-1 flex items-center gap-2 overflow-x-hidden">
          <div className="flex items-center shrink-0">
            {isHome ? (
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  window.history.pushState(null, "", "/");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={logoClass}
              >
                T2-FOX
              </a>
            ) : (
              <Link
                href="/"
                className={logoClass}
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
