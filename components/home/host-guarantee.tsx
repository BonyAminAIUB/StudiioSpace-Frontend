import { BadgeCheck, Headphones, ShieldCheck, Wrench } from "lucide-react";

export function HostGuarantee() {
  return (
    <section
      id="host-guarantee"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-light-outline dark:border-dark-outline"
    >
      <div className="max-w-2xl mb-10">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Host Guarantee & Creator Support
        </h2>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 text-balance">
          Built for high-stakes shoots and sensitive studio gear, with protection
          on both sides of the lens.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Wide Card: Liability Protection */}
        <article className="md:col-span-2 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-8 flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-electric-amber">
              <ShieldCheck className="w-[26px] h-[26px]" aria-hidden="true" />
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-md">
              $2M Coverage
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Liability Protection
            </h3>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-xl">
              Every confirmed StudioSpace reservation includes commercial general
              liability protection covering crew, talent, and studio
              property—so producers and studio owners shoot with peace of mind.
            </p>
          </div>
        </article>

        {/* Card: Verified Profiles */}
        <article className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-6 flex flex-col justify-between gap-6">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-electric-amber">
            <BadgeCheck className="w-[22px] h-[22px]" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Verified Profiles
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Government ID verification, production credits, and peer reviews
              ensure transparent booking between hosts and crews.
            </p>
          </div>
        </article>

        {/* Card: Equipment Safety */}
        <article className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-6 flex flex-col justify-between gap-6">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-electric-amber">
            <Wrench className="w-[22px] h-[22px]" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Equipment Safety
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Automated security deposit holds and gear check-in checklists
              protect house strobes, consoles, and cinema rigs.
            </p>
          </div>
        </article>

        {/* Wide Card: 24/7 Support */}
        <article className="md:col-span-2 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-8 flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-electric-amber">
              <Headphones className="w-[26px] h-[26px]" aria-hidden="true" />
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Avg. 4 min response
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              24/7 Host & Shoot Support
            </h3>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-xl">
              Early morning load-in or overnight wrap—our production support desk
              is on standby around the clock to resolve access, overtime, or
              rescheduling needs.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
