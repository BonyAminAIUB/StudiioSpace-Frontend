import { BrandLogo } from "@/components/shared/brand-logo";

const PANEL_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrCdQteKUYtBdYLwo7Dul983Px7ZeQYXuHIFW_UAH8bAazDNScBaPlJSgvdELXtKEAJipiRxUJmEkEf4l9EEBteHfQP4MI4RBpJBgdyBkq9gVHadUHujx2D4qyLhX4fZUCgKygOBXFa5WUKlcm4FhWS9IMCGa3ps41NEtIa2EPfxh5LCSWGHVv52c22I9r-QT7Qserfj2HUOAWvUmO3u4aFC1X6X9ql0GAv6kqb0TdxGB-0tm9A5y5u5XaiLu3bN";

interface AuthShellProps {
  headline: string;
  subtext: string;
  quote?: {
    text: string;
    author: string;
    role: string;
    initials: string;
  };
  children: React.ReactNode;
}

export function AuthShell({ headline, subtext, quote, children }: AuthShellProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
      {/* Left: Brand / Marketing Panel */}
      <div className="relative overflow-hidden bg-dark-surface min-h-[220px] lg:min-h-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PANEL_IMAGE}
          alt="Production studio with cyclorama lighting"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-dark-surface/85 via-dark-surface/60 to-indigo-tint/40"
        />

        <div className="relative h-full flex flex-col p-6 sm:p-10">
          <BrandLogo className="[&>span:last-child]:text-dark-on-surface!" />

          <div className="flex-1 flex flex-col justify-center py-8 lg:py-0">
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-dark-on-surface leading-[1.1] max-w-md">
              {headline}
            </h1>
            <p className="font-body text-body-md text-dark-on-surface/70 mt-4 max-w-md">
              {subtext}
            </p>
          </div>

          {quote && (
            <div className="hidden lg:flex items-start gap-3 max-w-md rounded-lg bg-dark-surface-card/70 backdrop-blur-md border border-dark-outline p-4">
              <span className="w-9 h-9 rounded-full bg-vibrant-indigo text-white font-label text-label-md inline-flex items-center justify-center shrink-0">
                {quote.initials}
              </span>
              <div>
                <p className="font-body text-body-sm text-dark-on-surface leading-relaxed">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <p className="font-label text-label-sm text-dark-on-surface-muted mt-1.5">
                  {quote.author} — {quote.role}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Form Panel */}
      <div className="flex items-center justify-center px-4 sm:px-8 py-10 lg:py-14 bg-light-surface dark:bg-dark-surface">
        <div className="w-full max-w-md rounded-xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-xl border border-light-outline dark:border-dark-outline shadow-xl p-6 sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
