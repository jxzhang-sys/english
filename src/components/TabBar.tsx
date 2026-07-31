"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function isImmersive(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return true;
  if (parts[0] === "episodes" && parts.length === 2) return true;
  if (parts[0] === "lab" && parts.length === 2) return true;
  return false;
}

function IconToday({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <circle
        cx="11"
        cy="11"
        r="7.25"
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.4}
      />
      <circle cx="11" cy="11" r={active ? 2.6 : 2.2} fill="currentColor" />
    </svg>
  );
}

function IconEpisodes({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <path
        d="M5 6.5h12M5 11h12M5 15.5h8"
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.4}
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCollection({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <rect
        x="4.5"
        y="4.5"
        width="13"
        height="13"
        rx="3"
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.4}
      />
      <path
        d="M8 11.2l2.1 2.1L14.2 9"
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TabBar() {
  const pathname = usePathname() ?? "/";

  if (isImmersive(pathname)) return null;

  const tabs = [
    {
      href: "/",
      label: "Today",
      active: pathname === "/",
      icon: IconToday,
    },
    {
      href: "/episodes",
      label: "Moments",
      active: pathname.startsWith("/episodes"),
      icon: IconEpisodes,
    },
    {
      href: "/collection",
      label: "My Life",
      active: pathname === "/collection",
      icon: IconCollection,
    },
  ];

  return (
    <nav className="tab-bar" aria-label="Primary">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="tab-item"
            data-active={tab.active}
          >
            <Icon active={tab.active} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
