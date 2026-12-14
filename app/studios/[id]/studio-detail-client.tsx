"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { ALL_STUDIOS } from "@/lib/mock-studios";
import { getStudioDetail } from "@/lib/mock-studio-detail";
import { StudioGallery } from "@/components/studio-details/studio-gallery";
import { StudioInfo } from "@/components/studio-details/studio-info";
import { BookingWidget } from "@/components/studio-details/booking-widget";
import { BookingModal } from "@/components/studio-details/booking-modal";

interface BookingData {
  date: string;
  startTime: string;
  duration: number;
  crewSize: string;
  subtotal: number;
  total: number;
}

interface StudioDetailClientProps {
  id: string;
}

export function StudioDetailClient({ id }: StudioDetailClientProps) {
  const detail = getStudioDetail(id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [booking, setBooking] = useState<BookingData | null>(null);

  const studio = detail ?? ALL_STUDIOS.find((s) => s._id === id);

  if (!studio) {
    notFound();
  }

  const fallbackDetail = !detail && studio
    ? {
        _id: studio._id,
        title: studio.title,
        subtitle: studio.spec ?? "Premium Creative Workspace",
        category: studio.category,
        hourlyRate: studio.hourlyRate,
        rating: studio.rating,
        reviewCount: studio.reviewCount ?? 0,
        location: studio.location,
        city: studio.location.split(", ").pop() ?? "",
        state: "",
        imageUrl: studio.imageUrl,
        spec: studio.spec,
        maxCapacity: studio.maxCapacity,
        featured: studio.featured,
        verified: true,
        instantBook: true,
        securityDeposit: 200,
        host: {
          name: "StudioSpace Host",
          initials: "SS",
          verified: true,
          responseTime: "Responds within 30 mins",
          bio: "Experienced studio host offering professional creative spaces for film, photo, and audio productions.",
        },
        specs: {
          maxCapacity: `${studio.maxCapacity ?? 10} Crew`,
          area: studio.spec ?? "—",
          ceiling: "14 ft",
          power: "100A 3-Phase",
        },
        overview: [
          `${studio.title} is a professionally maintained ${studio.category.toLowerCase()} space designed for demanding creative productions. The room features controlled lighting, acoustic treatment, and full connectivity for modern workflows.`,
          "Every booking includes access to our on-site support team, high-speed internet, and flexible load-in scheduling to keep your production on track.",
        ],
        gallery: [
          { url: studio.imageUrl, alt: studio.title },
          { url: studio.imageUrl, alt: `${studio.title} interior view` },
          { url: studio.imageUrl, alt: `${studio.title} equipment setup` },
          { url: studio.imageUrl, alt: `${studio.title} detail shot` },
          { url: studio.imageUrl, alt: `${studio.title} alternate angle` },
        ],
        amenities: [
          { label: "Professional Lighting", icon: "lightbulb" },
          { label: "High-Speed Wi-Fi", icon: "wifi" },
          { label: "Climate Control", icon: "wind" },
          { label: "Freight Access", icon: "arrow-up-down" },
          { label: "Green Room", icon: "door-open" },
          { label: "Dedicated Parking", icon: "car" },
        ],
        reviewSummary: { average: studio.rating, total: studio.reviewCount ?? 0 },
        reviews: [
          {
            author: "Alex Rivera",
            initials: "AR",
            role: "Producer",
            date: "Nov 2026",
            rating: studio.rating,
            text: "Excellent space with great amenities. The host was responsive and the setup made our shoot day run smoothly.",
          },
          {
            author: "Jordan Lee",
            initials: "JL",
            role: "Director",
            date: "Oct 2026",
            rating: studio.rating,
            text: "Clean, well-equipped, and easy to access. Would definitely book again for future productions.",
          },
        ],
      }
    : null;

  const activeDetail = detail ?? fallbackDetail;

  if (!activeDetail) {
    notFound();
  }

  const handleBook = (bookingData: BookingData) => {
    setBooking(bookingData);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <StudioGallery
        category={activeDetail.category}
        title={activeDetail.title}
        gallery={activeDetail.gallery}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Studio Info */}
        <div className="lg:col-span-2">
          <StudioInfo detail={activeDetail} />
        </div>

        {/* Right: Booking Widget (sticky) */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <BookingWidget
              hourlyRate={activeDetail.hourlyRate}
              securityDeposit={activeDetail.securityDeposit}
              instantBook={activeDetail.instantBook}
              onBook={handleBook}
            />
          </div>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {booking && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          studioTitle={`${activeDetail.title} — ${activeDetail.subtitle}`}
          booking={booking}
        />
      )}
    </div>
  );
}
