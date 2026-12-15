"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  UploadCloud,
  Check,
  Plus,
  BadgeCheck,
  Send,
  X,
  Loader2,
} from "lucide-react";
import { AMENITY_OPTIONS } from "@/lib/mock-dashboard";
import { apiPatch, apiPost } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const CATEGORY_CHOICES = [
  "Photo Studios",
  "Sound Stages",
  "Podcast Rooms",
  "Music Suites",
  "Art Workshops",
] as const;

const FALLBACK_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrCdQteKUYtBdYLwo7Dul983Px7ZeQYXuHIFW_UAH8bAazDNScBaPlJSgvdELXtKEAJipiRxUJmEkEf4l9EEBteHfQP4MI4RBpJBgdyBkq9gVHadUHujx2D4qyLhX4fZUCgKygOBXFa5WUKlcm4FhWS9IMCGa3ps41NEtIa2EPfxh5LCSWGHVv52c22I9r-QT7Qserfj2HUOAWvUmO3u4aFC1X6X9ql0GAv6kqb0TdxGB-0tm9A5y5u5XaiLu3bN";

export interface StudioFormValues {
  title: string;
  category: string;
  hourlyRate: string;
  securityDeposit: string;
  maxCapacity: string;
  location: string;
  imageUrl: string;
  amenities: string[];
  overview: string;
}

interface StudioFormProps {
  mode: "create" | "edit";
  initialValues?: StudioFormValues;
  /** Mongo ObjectId of the studio being edited (edit mode). */
  studioId?: string;
  /**
   * Owner shown read-only in edit mode — taken from the fetched document so
   * the form reflects the listing's actual host. Falls back to the session.
   */
  initialOwner?: { name?: string; email?: string };
}

const labelCls =
  "block font-label text-label-sm text-light-on-surface dark:text-dark-on-surface mb-1.5";
const inputCls =
  "w-full px-3.5 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber transition-colors duration-state-change";

export function StudioForm({
  mode,
  initialValues,
  studioId,
  initialOwner,
}: StudioFormProps) {
  const router = useRouter();
  const { data: session } = useSession();

  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [category, setCategory] = useState(initialValues?.category ?? CATEGORY_CHOICES[0]);
  const [hourlyRate, setHourlyRate] = useState(initialValues?.hourlyRate ?? "");
  const [securityDeposit, setSecurityDeposit] = useState(initialValues?.securityDeposit ?? "");
  const [maxCapacity, setMaxCapacity] = useState(initialValues?.maxCapacity ?? "");
  const [location, setLocation] = useState(initialValues?.location ?? "");
  const [imageUrl, setImageUrl] = useState(initialValues?.imageUrl ?? "");
  const [amenities, setAmenities] = useState<string[]>(initialValues?.amenities ?? []);
  const [overview, setOverview] = useState(initialValues?.overview ?? "");
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  // Local blob URL shown while the ImgBB upload is in flight.
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Owner identity is read-only: the fetched document's owner in edit mode,
  // the signed-in account (BetterAuth) when creating. Never editable.
  const ownerName = initialOwner?.name ?? session?.user?.name ?? "";
  const ownerEmail = initialOwner?.email ?? session?.user?.email ?? "";

  const imagePreview = localPreview || imageUrl || FALLBACK_IMAGE;

  const clearLocalPreview = () => {
    setLocalPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  const toggleAmenity = (amenity: string) => {
    setAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  };

  /** Uploads the chosen file to ImgBB and stores the returned URL. */
  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Unsupported file", { description: "Please choose a PNG or JPG image." });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File too large", { description: "Maximum size is 10MB." });
      return;
    }

    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!apiKey) {
      toast.error("Image upload unavailable", {
        description: "NEXT_PUBLIC_IMGBB_API_KEY is missing from the environment.",
      });
      return;
    }

    clearLocalPreview();
    setLocalPreview(URL.createObjectURL(file));
    setUploadingImage(true);

    try {
      const form = new FormData();
      form.append("image", file);

      const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: "POST",
        body: form,
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        data?: { display_url?: string; url?: string };
        error?: { message?: string };
      } | null;

      if (!res.ok || !json?.success) {
        throw new Error(json?.error?.message ?? `Upload failed (status ${res.status}).`);
      }

      const remoteUrl = json.data?.display_url || json.data?.url;
      if (!remoteUrl) throw new Error("ImgBB did not return an image URL.");

      setImageUrl(remoteUrl);
      clearLocalPreview();
      toast.success("Photo uploaded", { description: file.name });
    } catch (error) {
      clearLocalPreview();
      toast.error("Upload failed", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Studio title required", { description: "Give your studio a name." });
      return;
    }
    if (!hourlyRate || Number(hourlyRate) <= 0) {
      toast.error("Invalid hourly rate", { description: "Enter a rate above $0." });
      return;
    }
    if (!location.trim()) {
      toast.error("Location required", { description: "Add the full studio address." });
      return;
    }

    // Both modes need a finished upload and a real cover photo.
    if (uploadingImage) {
      toast.error("Photo still uploading", {
        description: "Hang tight until the cover photo finishes uploading.",
      });
      return;
    }
    if (!imageUrl.trim()) {
      toast.error("Cover photo required", {
        description: "Upload a file or paste an image URL.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        title: title.trim(),
        category,
        hourlyRate: Number(hourlyRate),
        securityDeposit: Number(securityDeposit || 0),
        maxCapacity: Number(maxCapacity || 0),
        location: location.trim(),
        imageUrl: imageUrl.trim(),
        amenities,
        overview: overview.trim(),
      };

      if (mode === "create") {
        await apiPost("/api/studios", { ...payload, ownerName, ownerEmail });
        toast.success("Studio published!", {
          description: `"${title}" is now live on StudioSpace.`,
        });
      } else {
        if (!studioId) {
          setSubmitting(false);
          toast.error("Missing studio id", {
            description: "Reload the page and try again.",
          });
          return;
        }
        await apiPatch(`/api/studios/${studioId}`, payload);
        toast.success("Listing updated!", {
          description: `Changes to "${title}" have been saved.`,
        });
      }

      router.push("/my-listings");
      router.refresh();
    } catch (error) {
      setSubmitting(false);
      toast.error(
        mode === "create" ? "Couldn't publish studio" : "Couldn't update listing",
        {
          description:
            error instanceof Error ? error.message : "Please try again.",
        }
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          {mode === "create" ? "List a New Creative Studio" : "Edit Studio Listing"}
        </h1>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
          {mode === "create"
            ? "Provide transparent rates, specs, and high-res photos for creators."
            : "Update rates, specs, and availability for your published space."}
        </p>
      </div>

      <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5 sm:p-7 flex flex-col gap-6">
        {/* Row 1: Title + Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="studio-title" className={labelCls}>
              Studio Title
            </label>
            <input
              id="studio-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Luminary Cyc Loft"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="studio-category" className={labelCls}>
              Category
            </label>
            <select
              id="studio-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={cn(inputCls, "cursor-pointer")}
            >
              {CATEGORY_CHOICES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Rate + Deposit */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="hourly-rate" className={labelCls}>
              Hourly Rate ($)
            </label>
            <input
              id="hourly-rate"
              type="number"
              min={0}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              placeholder="145"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="security-deposit" className={labelCls}>
              Security Deposit ($)
            </label>
            <input
              id="security-deposit"
              type="number"
              min={0}
              value={securityDeposit}
              onChange={(e) => setSecurityDeposit(e.target.value)}
              placeholder="200"
              className={inputCls}
            />
          </div>
        </div>

        {/* Row 3: Capacity + Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="max-capacity" className={labelCls}>
              Max Capacity
            </label>
            <input
              id="max-capacity"
              type="number"
              min={1}
              value={maxCapacity}
              onChange={(e) => setMaxCapacity(e.target.value)}
              placeholder="25"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="studio-location" className={labelCls}>
              Location / Full Address
            </label>
            <input
              id="studio-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="742 Mateo St, Arts District, Los Angeles, CA"
              className={inputCls}
            />
          </div>
        </div>

        {/* Cover Photo */}
        <div>
          <span className={labelCls}>Studio Cover Photo</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label
              htmlFor="cover-file"
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                void handleFile(e.dataTransfer.files?.[0]);
              }}
              aria-busy={uploadingImage}
              className={cn(
                "flex flex-col items-center justify-center gap-2 h-36 rounded border-2 border-dashed cursor-pointer text-center px-4 transition-colors duration-state-change",
                uploadingImage && "pointer-events-none opacity-75",
                dragOver
                  ? "border-electric-amber bg-electric-amber/5"
                  : "border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface hover:border-electric-amber"
              )}
            >
              <input
                id="cover-file"
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  void handleFile(file);
                }}
              />
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-electric-amber/15 text-electric-amber">
                {uploadingImage ? (
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                ) : (
                  <UploadCloud className="w-5 h-5" aria-hidden="true" />
                )}
              </span>
              <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                {uploadingImage ? "Uploading to ImgBB…" : "Drop studio cover photo or browse"}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {uploadingImage
                  ? "This only takes a moment"
                  : "PNG or JPG up to 10MB (16:10 recommended)"}
              </span>
            </label>

            {/* Preview */}
            <div className="relative aspect-[16/10] rounded overflow-hidden bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Studio cover preview"
                className="w-full h-full object-cover"
              />
              {imageUrl && (
                <button
                  type="button"
                  aria-label="Remove selected photo"
                  onClick={() => {
                    clearLocalPreview();
                    setImageUrl("");
                  }}
                  className="absolute top-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-dark-surface/85 backdrop-blur-md border border-dark-outline text-dark-on-surface hover:text-electric-amber transition-colors duration-state-change"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="image-url" className={labelCls}>
              Or paste image URL:
            </label>
            <input
              id="image-url"
              type="url"
              value={imageUrl}
              onChange={(e) => {
                // A pasted URL replaces any in-flight upload preview.
                clearLocalPreview();
                setImageUrl(e.target.value);
              }}
              placeholder="https://studiospace.io/media/luminary-cyc-loft.jpg"
              className={inputCls}
            />
          </div>
        </div>

        {/* Amenities */}
        <div>
          <span className={labelCls}>Amenities List</span>
          <div className="flex flex-wrap gap-2">
            {AMENITY_OPTIONS.map((amenity) => {
              const selected = amenities.includes(amenity);
              return (
                <button
                  key={amenity}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleAmenity(amenity)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 rounded font-label text-label-sm transition-colors duration-state-change",
                    selected
                      ? "bg-electric-amber text-dark-on-primary"
                      : "bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-electric-amber"
                  )}
                >
                  {selected ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {amenity}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overview */}
        <div>
          <label htmlFor="detailed-overview" className={labelCls}>
            Detailed Overview
          </label>
          <textarea
            id="detailed-overview"
            rows={4}
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            placeholder="Describe ceiling height, power tie-ins, load-in access, blackout curtains, and included grip equipment…"
            className={cn(inputCls, "resize-y leading-relaxed")}
          />
        </div>

        {/* Host Credentials */}
        <div className="rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              Host Credentials
            </span>
            <span className="inline-flex items-center gap-1 font-label text-label-sm text-success">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Verified Account
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="host-name" className={labelCls}>
                Host Name
              </label>
              <input
                id="host-name"
                type="text"
                value={ownerName}
                readOnly
                placeholder="Signed-in account name"
                className={cn(inputCls, "cursor-not-allowed opacity-70")}
              />
            </div>
            <div>
              <label htmlFor="host-email" className={labelCls}>
                Host Email
              </label>
              <input
                id="host-email"
                type="email"
                value={ownerEmail}
                readOnly
                placeholder="Signed-in account email"
                className={cn(inputCls, "cursor-not-allowed opacity-70")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 mt-6">
        <Link
          href="/my-listings"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting || uploadingImage}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 disabled:pointer-events-none"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="w-4 h-4" aria-hidden="true" />
          )}
          {submitting
            ? "Saving…"
            : mode === "create"
              ? "Publish Studio Listing"
              : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
