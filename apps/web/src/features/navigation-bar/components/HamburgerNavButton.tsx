"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  // DropdownMenuLabel,
  // DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Apple,
  AppWindow,
  BookText,
  CircleUserRound,
  Compass,
  Menu,
  Sparkles,
  Swords,
} from "lucide-react";
import { NavBarItem, NavBarItemConfig } from "../types/navbar-type";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

interface HamburgerNavProps {
  config: NavBarItemConfig;
}

export default function HamburgerNavButton({ config }: HamburgerNavProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const iconMap = {
    CircleUserRound,
    Sparkles,
    Swords,
    Apple,
    BookText,
    AppWindow,
    Compass,
  };

  const sectionIds = useMemo(
    () =>
      config.navBarItem
        .map((item) => item.href)
        .filter((href) => href.includes("#"))
        .map((href) => href.split("#")[1]),
    [config.navBarItem]
  );

  useEffect(() => {
    if (!isHome) return;
    const elements = sectionIds
      .map((id) => (id ? document.getElementById(id) : null))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-50% 0px -50% 0px",
        threshold: [0, 0.01],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, sectionIds]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="メニュー"
        className="p-1.5 rounded-lg hover:bg-white/50 transition-colors duration-150"
      >
        <Menu className="w-8 h-8 text-orange-950" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-max bg-white border-2 border-orange-950 shadow-none">
        {config.navBarItem.map((item: NavBarItem) => {
          const Icon = iconMap[item.iconName];

          const href = isHome && item.href.startsWith("/#")
            ? item.href.replace("/#", "#")
            : item.href;
          const shouldUseAnchor = isHome && href.startsWith("#");
          const sectionId = href.includes("#") ? href.split("#")[1] : null;
          const isActive = isHome
            ? sectionId !== null && sectionId === activeSection
            : pathname === item.href;
          const activeClass = isActive
            ? "bg-amber-200 text-orange-950 underline decoration-orange-600 underline-offset-4"
            : "text-orange-950";

          return (
            <DropdownMenuItem
              key={item.href}
              className={`focus:bg-amber-100 focus:text-orange-950 hover:bg-amber-100 ${activeClass}`}
            >
              {shouldUseAnchor ? (
                <a
                  href={href}
                  className="flex items-center w-full py-2 px-1 rounded-md transition-colors duration-200"
                >
                 <Icon className="w-6 h-6 mr-2 text-orange-700" />
                  <span className="font-bold text-lg leading-tight">
                    {item.name}
                  </span>
                </a>
              ) : (
                <Link
                  href={href}
                  className="flex items-center w-full py-2 px-1 rounded-md transition-colors duration-200"
                >
                  <Icon className="w-6 h-6 mr-2 text-orange-700" />
                  <span className="font-bold text-lg leading-tight">
                    {item.name}
                  </span>
                </Link>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
