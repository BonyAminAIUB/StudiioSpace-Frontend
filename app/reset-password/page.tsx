"use client";

import { useState, useMemo, Suspense, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Lock, ArrowRight, ArrowLeft, Check, X } from "lucide-react";

import { AuthShell } from "@/components/auth/auth-shell";
import { AuthInput } from "@/components/auth/auth-input";
import { authClient } from "@/lib/auth-client";

interface PasswordRule {
  label: string;
  test: (value: string) => boolean;
}

// Same contract as registration: min 6 chars, one uppercase, one lowercase.
const PASSWORD_RULES: PasswordRule[] = [
  { label: "At least 6 characters", test: (v) => v.length >= 6 },
  { label: "One uppercase letter (A-Z)", test: (v) => /[A-Z]/.test(v) },
  { label: "One lowercase letter (a-z)", test: (v) => /[a-z]/.test(v) },
];

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // BetterAuth's /reset-password/:token callback bounces here with ?token=…
  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const ruleStatus = useMemo(
    () => PASSWORD_RULES.map((rule) => rule.test(newPassword)),
    [newPassword]
  );
  const passwordValid = ruleStatus.every(Boolean);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) {
      toast.error("Invalid reset link", {
        description: "Request a new password reset link and try again.",
      });
      return;
    }
    if (!passwordValid) {
      setError("Your password doesn't meet all requirements yet.");
      return;
    }
    if (newPassword !== confirm) {
      setError("Passwords don't match.");
      return;
    }

    setSubmitting(true);
    const { error: resetError } = await authClient.resetPassword({
      newPassword,
      token,
    });
    setSubmitting(false);

    if (resetError) {
      toast.error("Reset link is invalid or expired", {
        description:
          resetError.message ??
          "Request a new link from the login page and try again.",
      });
      return;
    }

    toast.success("Password updated", {
      description: "You can now sign in with your new password.",
    });
    router.push("/login");
  };

  // Link opened without a token (or after BetterAuth rejected it).
  if (!token) {
    return (
      <AuthShell
        headline="Set a New Password"
        subtext="Choose a strong password to secure your StudioSpace account."
      >
        <div className="flex flex-col gap-5">
          <div className="mb-1">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Link missing or expired
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
              This password reset link is incomplete or has already expired.
              Request a fresh link and open it right away.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/forgot-password"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Request a new link
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 font-label text-label-lg text-electric-amber hover:underline underline-offset-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Login
            </Link>
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      headline="Set a New Password"
      subtext="Choose a strong password to secure your StudioSpace account."
    >
      <div className="mb-7">
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Create a new password
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
          Already set it?{" "}
          <Link
            href="/login"
            className="font-label text-label-sm text-electric-amber hover:underline underline-offset-2"
          >
            Back to Login
          </Link>
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div>
          <AuthInput
            id="new-password"
            label="New Password"
            type="password"
            icon={Lock}
            placeholder="••••••••"
            autoComplete="new-password"
            value={newPassword}
            error={
              error && !passwordValid && newPassword ? error : undefined
            }
            onChange={(e) => {
              setNewPassword(e.target.value);
              setError(null);
            }}
          />

          {/* Live password requirements — same contract as registration. */}
          <ul
            className="mt-2.5 flex flex-col gap-1.5"
            aria-label="Password requirements"
          >
            {PASSWORD_RULES.map((rule, i) => (
              <li
                key={rule.label}
                className={`inline-flex items-center gap-1.5 font-body text-body-sm transition-colors duration-state-change ${
                  ruleStatus[i]
                    ? "text-success"
                    : newPassword.length > 0
                      ? "text-error"
                      : "text-light-on-surface-muted dark:text-dark-on-surface-muted"
                }`}
              >
                {ruleStatus[i] ? (
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                {rule.label}
              </li>
            ))}
          </ul>
        </div>

        <AuthInput
          id="confirm-password"
          label="Confirm Password"
          type="password"
          icon={Lock}
          placeholder="••••••••"
          autoComplete="new-password"
          value={confirm}
          error={error && confirm && newPassword !== confirm ? error : undefined}
          onChange={(e) => {
            setConfirm(e.target.value);
            setError(null);
          }}
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 disabled:pointer-events-none"
        >
          {submitting ? "Updating…" : "Reset Password"}
          {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
        </button>
      </form>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
          <div className="w-full max-w-md h-96 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline animate-pulse" />
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
