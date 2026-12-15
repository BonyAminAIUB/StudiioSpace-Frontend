interface GoogleButtonProps {
  onClick: () => void;
  loading?: boolean;
}

export function GoogleButton({ onClick, loading = false }: GoogleButtonProps) {
  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 mb-5">
        <span className="flex-1 h-px bg-light-outline dark:bg-dark-outline" />
        <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
          or continue with
        </span>
        <span className="flex-1 h-px bg-light-outline dark:bg-dark-outline" />
      </div>

      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change disabled:opacity-60 disabled:pointer-events-none"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"
          />
          <path
            fill="#34A853"
            d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
          />
          <path
            fill="#FBBC05"
            d="M3.97 10.72A5.41 5.41 0 0 1 3.68 9c0-.6.1-1.18.28-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3.01-2.33z"
          />
          <path
            fill="#EA4335"
            d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59C13.46.9 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
          />
        </svg>
        {loading ? "Redirecting to Google…" : "Continue with Google"}
      </button>
    </div>
  );
}
