"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CalendarCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  X,
} from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About Us", href: "/#host-guarantee" },
] as const;

const USER_MENU_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Add New Studio", href: "/add-studio", icon: PlusCircle },
  { label: "My Studio Listings", href: "/my-listings", icon: Building2 },
  { label: "My Bookings", href: "/my-bookings", icon: CalendarCheck },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-light-outline dark:border-dark-outline bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-5 font-label text-label-lg transition-colors duration-state-change",
                  active
                    ? "text-light-on-surface dark:text-dark-on-surface"
                    : "text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface"
                )}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-electric-amber rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />

          {/* Desktop Auth / User Menu */}
          <div className="hidden md:flex items-center gap-2">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
                >
                  <span className="w-7 h-7 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-md inline-flex items-center justify-center">
                    ML
                  </span>
                  <span className="hidden sm:inline font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Maya Lin
                  </span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-light-on-surface-muted dark:text-dark-on-surface-muted"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card py-1.5 shadow-xl z-50"
                  >
                    {USER_MENU_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
                      >
                        <item.icon className="w-[18px] h-[18px]" aria-hidden="true" />
                        {item.label}
                      </Link>
                    ))}
                    <div className="my-1 border-t border-light-outline dark:border-dark-outline" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsLoggedIn(false);
                        setUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 font-body text-body-sm text-error hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated text-left"
                    >
                      <LogOut className="w-[18px] h-[18px]" aria-hidden="true" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setIsLoggedIn(true)}
                  className="inline-flex items-center justify-center px-4 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setIsLoggedIn(true)}
                  className="inline-flex items-center justify-center px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
                >
                  Register
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-light-surface-card dark:bg-dark-surface-card border-l border-light-outline dark:border-dark-outline flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-light-outline dark:border-dark-outline shrink-0">
              <BrandLogo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4 flex-1 overflow-y-auto">
              {NAV_LINKS.map((link) => {
                const active = isRouteActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded px-3 py-2.5 font-label text-label-lg transition-colors duration-state-change",
                      active
                        ? "bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface"
                        : "text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Auth Section */}
            <div className="border-t border-light-outline dark:border-dark-outline p-4 shrink-0">
              {isLoggedIn ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 px-2 pb-2">
                    <span className="w-9 h-9 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-md inline-flex items-center justify-center">
                      ML
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                        Maya Lin
                      </p>
                      <p className="truncate font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        maya@example.com
                      </p>
                    </div>
                  </div>
                  {USER_MENU_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded font-body text-body-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
                    >
                      <item.icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      {item.label}
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setIsLoggedIn(false);
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded font-body text-body-sm text-error hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated text-left mt-1"
                  >
                    <LogOut className="w-[18px] h-[18px]" aria-hidden="true" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLoggedIn(true);
                      setMobileOpen(false);
                    }}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsLoggedIn(true);
                      setMobileOpen(false);
                    }}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
