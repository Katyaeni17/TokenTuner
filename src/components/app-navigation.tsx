"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Settings, Zap } from "lucide-react";

const primaryLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/analyzer", label: "Cost Analyzer" },
  { href: "/matchmaker", label: "Matchmaker" },
  { href: "/simulator", label: "Simulator" },
  { href: "/reports", label: "Reports" },
];

const toolLinks = [
  { href: "/intake", label: "Workload Intake" },
  { href: "/token-estimator", label: "Token Estimator" },
  { href: "/health-check", label: "Spend Health Check" },
  { href: "/explain", label: "Recommendation Explanation" },
];

const allLinks = [...primaryLinks, ...toolLinks, { href: "/settings", label: "Settings" }];

function linkClass(active: boolean) {
  return `rounded-lg px-3 py-2 text-sm transition ${
    active
      ? "bg-teal-400/10 font-semibold text-teal-300"
      : "text-gray-300 hover:bg-gray-800 hover:text-white"
  }`;
}

export function AppNavigation() {
  const pathname = usePathname();
  const hasExistingDesktopSidebar = pathname === "/dashboard" || pathname === "/analyzer";
  if (pathname === "/") return null;

  return (
    <header className={`sticky top-0 z-40 border-b border-gray-800 bg-[#080e1b]/95 text-white shadow-lg shadow-black/10 backdrop-blur ${hasExistingDesktopSidebar ? "md:hidden" : ""}`}>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-xl font-bold" aria-label="TokenTuner home">
          <Zap className="text-teal-400" size={21} />
          Token<span className="text-teal-400">Tuner</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {primaryLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={linkClass(active)} aria-current={active ? "page" : undefined}>
                {link.label}
              </Link>
            );
          })}

          <details className="relative">
              <summary className={`${linkClass(toolLinks.some((link) => pathname === link.href))} flex cursor-pointer list-none items-center gap-1`}>
                Tools <ChevronDown size={15} />
              </summary>
              <div className="absolute right-0 top-full mt-2 w-60 rounded-xl border border-gray-700 bg-[#111b2c] p-2 shadow-xl">
                {toolLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link key={link.href} href={link.href} className={`block ${linkClass(active)}`} aria-current={active ? "page" : undefined}>
                      {link.label}
                    </Link>
                  );
                })}
              </div>
          </details>

          <Link href="/settings" className={`${linkClass(pathname === "/settings")} inline-flex items-center gap-2`} aria-current={pathname === "/settings" ? "page" : undefined}>
            <Settings size={16} /> Settings
          </Link>

        </nav>

        <Link
          href="/settings"
          className="hidden shrink-0 rounded-lg bg-teal-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-teal-300 lg:inline-flex"
        >
          Preferences
        </Link>

        <MobileNavigationMenu expandAt={hasExistingDesktopSidebar ? "md" : "lg"} />
      </div>
    </header>
  );
}

export function MobileNavigationMenu({
  expandAt = "md",
}: {
  expandAt?: "md" | "lg";
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLandingPage = pathname === "/";
  const breakpointClass = expandAt === "md" ? "md:hidden" : "lg:hidden";

  return (
    <div className={`relative ${breakpointClass}`}>
      <button
        type="button"
        className="inline-flex min-h-11 items-center rounded-lg border border-gray-700 px-3 text-sm font-medium text-gray-100 hover:border-teal-400"
        aria-label="Toggle primary navigation menu"
        aria-expanded={mobileOpen}
        aria-controls="mobile-primary-navigation"
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? "Close" : "Menu"}
      </button>
      {mobileOpen && (
        <nav id="mobile-primary-navigation" aria-label="Mobile primary navigation" className="absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-[min(92vw,24rem)] overflow-y-auto rounded-xl border border-gray-700 bg-[#0b1423] p-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            {allLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${linkClass(active)} min-h-11 flex items-center`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            {isLandingPage && (
              <>
                <a href="#features" className={`${linkClass(false)} min-h-11 flex items-center`} onClick={() => setMobileOpen(false)}>Features</a>
                <a href="#how-it-works" className={`${linkClass(false)} min-h-11 flex items-center`} onClick={() => setMobileOpen(false)}>How it works</a>
                <a href="#about" className={`${linkClass(false)} min-h-11 flex items-center`} onClick={() => setMobileOpen(false)}>About</a>
              </>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
