"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  hint?: string;
}

export function AuthInput({
  id,
  label,
  icon: Icon,
  error,
  hint,
  type = "text",
  className,
  ...props
}: AuthInputProps) {
  const isPassword = type === "password";
  const [revealed, setRevealed] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="block font-label text-label-sm text-light-on-surface dark:text-dark-on-surface mb-1.5"
      >
        {label}
      </label>
      <div className="relative">
        <Icon
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none"
          aria-hidden="true"
        />
        <input
          id={id}
          type={isPassword && revealed ? "text" : type}
          aria-invalid={error ? true : undefined}
          className={cn(
            "w-full pl-10 pr-4 py-2.5 rounded bg-light-surface dark:bg-dark-surface border text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber transition-colors duration-state-change",
            isPassword && "pr-11",
            error
              ? "border-error focus:ring-error"
              : "border-light-outline dark:border-dark-outline",
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={revealed ? "Hide password" : "Show password"}
            onClick={() => setRevealed(!revealed)}
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
          >
            {revealed ? (
              <EyeOff className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Eye className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 font-body text-body-sm text-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
