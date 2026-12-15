"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Share2, Heart, Camera } from "lucide-react";
import type { GalleryImage } from "@/lib/mock-studio-detail";
import { useWishlist } from "@/lib/wishlist";

interface StudioGalleryProps {
  studioId: string;
  category: string;
  title: string;
  gallery: GalleryImage[];
}

export function StudioGallery({ studioId, category, title, gallery }: StudioGalleryProps) {
  const { isSaved, toggle } = useWishlist();
  const isWishlisted = isSaved(studioId);
  const [shared, setShared] = useState(false);

  const handleShare = () => {
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  const mainImage = gallery[0];
  const sideImages = gallery.slice(1, 5);

  return (
    <div className="mb-8">
      {/* Breadcrumb + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
          <Link href="/studios" className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
            Explore Studios
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link href={`/studios?category=${encodeURIComponent(category)}`} className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
            {category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-light-on-surface dark:text-dark-on-surface">{title}</span>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            {shared ? "Copied!" : "Share"}
          </button>
          <button
            type="button"
            aria-pressed={isWishlisted}
            onClick={() => toggle(studioId)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline dark:border-dark-outline font-label text-label-lg transition-colors duration-state-change ${
              isWishlisted
                ? "bg-light-surface-elevated dark:bg-dark-surface-elevated text-electric-amber border-electric-amber"
                : "bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
            }`}
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} aria-hidden="true" />
            {isWishlisted ? "Saved" : "Save to Wishlist"}
          </button>
        </div>
      </div>

      {/* Bento Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 rounded-lg overflow-hidden">
        {/* Main Image */}
        <div className="lg:col-span-2 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-light-surface-elevated dark:bg-dark-surface-elevated overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mainImage.url}
            alt={mainImage.alt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Side Images Grid */}
        <div className="grid grid-cols-2 gap-2">
          {sideImages.map((img, i) => (
            <div
              key={i}
              className={`relative aspect-[4/3] lg:aspect-auto lg:h-full bg-light-surface-elevated dark:bg-dark-surface-elevated overflow-hidden ${
                i === sideImages.length - 1 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
              {/* View All Photos overlay on last image */}
              {i === sideImages.length - 1 && (
                <button
                  type="button"
                  className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/50 transition-colors duration-state-change"
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-dark-surface/85 backdrop-blur-md border border-dark-outline font-label text-label-md text-dark-on-surface">
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    View All Photos
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
