"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { BrandLogo } from "@/components/shared/brand-logo";

const PLATFORM_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Host Guarantee", href: "/#host-guarantee" },
] as const;

const CATEGORY_LINKS = [
  { label: "Photo Studios", href: "/studios?category=Photo+Studios" },
  { label: "Sound Stages", href: "/studios?category=Sound+Stages" },
  { label: "Podcast Rooms", href: "/studios?category=Podcast+Rooms" },
  { label: "Music Suites", href: "/studios?category=Music+Suites" },
] as const;

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="border-t border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <BrandLogo />
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-sm">
              Connecting filmmakers, photographers, podcasters, musicians, and
              artists with production-ready creative spaces worldwide.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StudioSpace on X"
                className="w-9 h-9 rounded-full border border-light-outline dark:border-dark-outline inline-flex items-center justify-center text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-electric-amber transition-colors duration-state-change"
              >
                <XIcon />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StudioSpace on Instagram"
                className="w-9 h-9 rounded-full border border-light-outline dark:border-dark-outline inline-flex items-center justify-center text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-electric-amber transition-colors duration-state-change"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StudioSpace on YouTube"
                className="w-9 h-9 rounded-full border border-light-outline dark:border-dark-outline inline-flex items-center justify-center text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-electric-amber transition-colors duration-state-change"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Platform
            </h3>
            <ul className="flex flex-col gap-2.5">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Categories
            </h3>
            <ul className="flex flex-col gap-2.5">
              {CATEGORY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Production Dispatch
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              New studio openings, off-peak stage credits, and creator spotlights.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="producer@studiospace.io"
                className="flex-1 px-4 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-light-outline dark:border-dark-outline flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            © 2026 StudioSpace Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/#terms"
              className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              Terms of Service
            </Link>
            <Link
              href="/#privacy"
              className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              Privacy Policy
            </Link>
            <Link
              href="/#insurance"
              className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              Insurance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
