"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Apple,
  AppWindow,
  BookText,
  CircleUserRound,
  Compass,
  Sparkles,
  Swords,
} from "lucide-react";
import { NavBarItem, NavBarItemConfig } from "../types/navbar-type";

interface HorizontalNavBarProps {
  config: NavBarItemConfig;
}

// 全項目が横に収まる一番大きい文字を、画面幅ごとに指定している(スクロールバーの幅も見込む)。
// 項目を増やすときや名前を長くするときは、640px・768px・900px・1024px・1280pxで隠れないか確認する
const itemClass =
  "group relative flex items-center gap-[0.25em] rounded-lg font-bold text-orange-950 transition-colors duration-150 px-[5px] md:px-1 min-[900px]:px-[7px] lg:px-[9px] xl:px-3 py-2 text-[11px] min-[700px]:text-xs min-[900px]:text-sm lg:text-base xl:text-xl leading-tight";
// 768px未満は文字の大きさを優先し、アイコンを省く
const iconClass = "hidden md:block w-[1.1em] h-[1.1em] flex-shrink-0";

export default function HorizontalNavButton({ config }: HorizontalNavBarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    suppressClick: false,
  });
  const isSmMd = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 640px) and (max-width: 1023.98px)").matches;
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

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const mql = window.matchMedia("(min-width: 640px) and (max-width: 1023.98px)");
    const state = { active: false, startX: 0, startScrollLeft: 0 };

    const onPointerDown = (event: PointerEvent) => {
      if (!mql.matches || event.pointerType !== "mouse") return;
      state.active = true;
      state.startX = event.clientX;
      state.startScrollLeft = el.scrollLeft;
      dragStateRef.current = {
        active: true,
        moved: false,
        startX: event.clientX,
        suppressClick: false,
      };
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!state.active) return;
      const delta = event.clientX - state.startX;
      if (Math.abs(event.clientX - dragStateRef.current.startX) > 4) {
        dragStateRef.current.moved = true;
      }
      if (dragStateRef.current.moved) {
        el.scrollLeft = state.startScrollLeft - delta;
        event.preventDefault();
      }
    };

    const endDrag = (event: PointerEvent) => {
      if (!state.active) return;
      state.active = false;
      dragStateRef.current.active = false;
      dragStateRef.current.suppressClick = dragStateRef.current.moved;
      dragStateRef.current.moved = false;
      if (dragStateRef.current.suppressClick) {
        setTimeout(() => {
          dragStateRef.current.suppressClick = false;
        }, 0);
      }
    };

    const onPointerLeave = () => {
      if (!state.active) return;
      state.active = false;
      dragStateRef.current.active = false;
      dragStateRef.current.moved = false;
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("pointerleave", onPointerLeave);
    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="flex items-center h-12 justify-center w-full min-w-0 lg:w-auto">
      <div
        ref={scrollRef}
        className="nav-scroll flex items-center space-x-1 lg:space-x-2 overflow-x-auto whitespace-nowrap w-full min-w-0"
      >
        <div className="inline-flex items-center space-x-0.5 lg:space-x-1 xl:space-x-2 w-max">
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
            ? "underline decoration-2 decoration-orange-600 underline-offset-4 bg-white"
            : "hover:bg-white/50";

          return shouldUseAnchor ? (
            <a
              key={item.href}
              href={href}
              onDragStart={(event) => {
                if (isSmMd()) event.preventDefault();
              }}
              onClickCapture={(event) => {
                if (isSmMd() && dragStateRef.current.suppressClick) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }}
              className={`${itemClass} ${activeClass}`}
            >
              <Icon className={iconClass} />
              <span className="whitespace-nowrap">
                {item.name}
              </span>
            </a>
          ) : (
            <Link
              key={item.href}
              href={href}
              onDragStart={(event) => {
                if (isSmMd()) event.preventDefault();
              }}
              onClickCapture={(event) => {
                if (isSmMd() && dragStateRef.current.suppressClick) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }}
              className={`${itemClass} ${activeClass}`}
            >
              <Icon className={iconClass} />
              <span className="whitespace-nowrap">
                {item.name}
              </span>
            </Link>
          );
        })}
        </div>
      </div>
    </div>
  );
}
