"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import {
  Building2,
  CalendarCheck,
  LogOut,
  Menu,
  PlusCircle,
  X,
} from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About Us", href: "/#host-guarantee" },
] as const;

const USER_MENU_ITEMS = [
  { label: "Add New Studio", href: "/add-studio", icon: PlusCircle },
  { label: "My Studio Listings", href: "/my-listings", icon: Building2 },
  { label: "My Bookings", href: "/my-bookings", icon: CalendarCheck },
] as const;

function getInitials(name?: string | null, email?: string | null): string {
  const source = name?.trim() || email?.trim() || "";
  if (!source) return "SS";
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function Navbar() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const user = session?.user ?? null;
  const isLoggedIn = Boolean(user);

  // Close menus when the route changes (adjust-during-render pattern).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setUserMenuOpen(false);
    setMobileOpen(false);
  }

  // Close the desktop dropdown on outside click.
  useEffect(() => {
    if (!userMenuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [userMenuOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    setMobileOpen(false);
    const { error } = await signOut();
    if (error) {
      toast.error("Logout failed", {
        description: error.message ?? "Please try again.",
      });
      return;
    }
    toast.success("Signed out", { description: "See you on the next shoot." });
  };

  const userAvatar = user?.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={user.image}
      alt={user.name ?? "Account"}
      className="w-7 h-7 rounded-full object-cover"
    />
  ) : (
    <span className="w-7 h-7 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-md inline-flex items-center justify-center">
      {getInitials(user?.name, user?.email)}
    </span>
  );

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
            {isPending ? (
              /* Session resolving — avoid flashing Login/Register. */
              <div
                aria-hidden="true"
                className="flex items-center gap-2 animate-pulse"
              >
                <div className="h-9 w-24 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card" />
                <div className="h-9 w-24 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              </div>
            ) : isLoggedIn ? (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
                >
                  {userAvatar}
                  <span className="hidden sm:inline font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    {user?.name}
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
                    className={cn(
                      "text-light-on-surface-muted dark:text-dark-on-surface-muted transition-transform duration-state-change",
                      userMenuOpen && "rotate-180"
                    )}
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
                    <div className="px-4 pb-2 mb-1 border-b border-light-outline dark:border-dark-outline">
                      <p className="truncate font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                        {user?.name}
                      </p>
                      <p className="truncate font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {user?.email}
                      </p>
                    </div>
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
                      onClick={handleLogout}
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
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-4 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
                >
                  Register
                </Link>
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
              {isPending ? (
                <div aria-hidden="true" className="flex flex-col gap-2.5 animate-pulse">
                  <div className="h-11 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                  <div className="h-11 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                </div>
              ) : isLoggedIn ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 px-2 pb-2">
                    {user?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.image}
                        alt={user.name ?? "Account"}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                    ) : (
                      <span className="w-9 h-9 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-md inline-flex items-center justify-center">
                        {getInitials(user?.name, user?.email)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                        {user?.name}
                      </p>
                      <p className="truncate font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {user?.email}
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
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded font-body text-body-sm text-error hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated text-left mt-1"
                  >
                    <LogOut className="w-[18px] h-[18px]" aria-hidden="true" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
