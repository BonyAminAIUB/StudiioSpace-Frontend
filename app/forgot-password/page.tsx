"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Mail, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";

import { AuthShell } from "@/components/auth/auth-shell";
import { AuthInput } from "@/components/auth/auth-input";
import { authClient } from "@/lib/auth-client";

function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("Email required", {
        description: "Enter the email address for your account.",
      });
      return;
    }

    setSubmitting(true);
    const { data, error } = await authClient.requestPasswordReset({
      email: trimmed,
      redirectTo: "/reset-password",
    });
    setSubmitting(false);

    if (error) {
      toast.error("Couldn't send the reset link", {
        description: error.message ?? "Please try again in a moment.",
      });
      return;
    }

    setSent(true);
    toast.success("Reset link sent", {
      description:
        data?.message ??
        "Check your inbox for the password reset link.",
    });
  };

  return (
    <AuthShell
      headline="Reset Your Password"
      subtext="Enter the email address tied to your StudioSpace account and we'll send you a link to set a new password."
    >
      {sent ? (
        <div className="flex flex-col gap-5">
          <div className="mb-1">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-electric-amber/15 text-electric-amber mb-4">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Check your inbox
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
              If an account exists for{" "}
              <span className="text-light-on-surface dark:text-dark-on-surface">
                {email.trim()}
              </span>
              , a reset link is on its way. The link expires shortly, so open
              it soon.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setSent(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
            >
              Use a different email
            </button>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 font-label text-label-lg text-electric-amber hover:underline underline-offset-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Login
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-7">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Forgot your password?
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
              Remember it instead?{" "}
              <Link
                href="/login"
                className="font-label text-label-sm text-electric-amber hover:underline underline-offset-2"
              >
                Back to Login
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <AuthInput
              id="email"
              label="Email"
              type="email"
              icon={Mail}
              placeholder="maya.lin@gmail.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 disabled:pointer-events-none"
            >
              {submitting ? "Sending…" : "Send Reset Link"}
              {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
            </button>
          </form>
        </>
      )}
    </AuthShell>
  );
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
