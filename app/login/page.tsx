"use client";

import { useState, useEffect, Suspense, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Mail, Lock, ArrowRight } from "lucide-react";

import { AuthShell } from "@/components/auth/auth-shell";
import { AuthInput } from "@/components/auth/auth-input";
import { GoogleButton } from "@/components/auth/google-button";
import { signIn, useSession } from "@/lib/auth-client";

function safeCallback(raw: string | null): string {
  if (!raw) return "/";
  // Only allow same-origin relative paths to avoid open redirects.
  if (!raw.startsWith("/") || raw.startsWith("//")) return "/";
  return raw;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Supports both `callbackURL` (BetterAuth convention) and `callbackUrl`
  // (used by the booking widget's login prompt).
  const callbackURL = safeCallback(
    searchParams.get("callbackURL") ?? searchParams.get("callbackUrl")
  );

  const { data: session, isPending } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Already signed in (e.g. after a Google round-trip) → leave the page.
  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace(callbackURL);
    }
  }, [isPending, session?.user, callbackURL, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      toast.error("Email required", { description: "Please enter your email address." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      toast.error("Invalid email", { description: "Please enter a valid email address." });
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      toast.error("Password required", { description: "Please enter your password." });
      return;
    }

    setError(null);
    setSubmitting(true);

    const { error: signInError } = await signIn.email({
      email: email.trim(),
      password,
      rememberMe: true,
      callbackURL,
    });

    setSubmitting(false);

    if (signInError) {
      const message =
        signInError.message ?? "Unable to sign in with those credentials.";
      setError(message);
      toast.error("Login failed", { description: message });
      return;
    }

    toast.success("Welcome back!", {
      description: `Signed in as ${email}. Redirecting…`,
    });
    router.push(callbackURL);
    router.refresh();
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    const { error: googleError } = await signIn.social({
      provider: "google",
      callbackURL,
    });

    if (googleError) {
      setGoogleLoading(false);
      toast.error("Google sign-in failed", {
        description: googleError.message ?? "Please try again.",
      });
    }
    // On success BetterAuth redirects the browser away from this page.
  };

  return (
    <AuthShell
      headline="Welcome Back"
      subtext="Sign in to manage your studio bookings, save favorite spaces, and track your production calendar."
    >
      <div className="mb-7">
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Login to StudioSpace
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-label text-label-sm text-electric-amber hover:underline underline-offset-2"
          >
            Register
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
          error={error && !email.trim() ? error : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
        />

        <div>
          <AuthInput
            id="password"
            label="Password"
            type="password"
            icon={Lock}
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            error={error && email.trim() && !password ? error : undefined}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(null);
            }}
          />
          <div className="flex justify-end mt-2">
            <button
              type="button"
              onClick={() =>
                toast.info("Password reset", {
                  description: "Reset emails will be sent once email delivery is configured.",
                })
              }
              className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-electric-amber transition-colors duration-state-change"
            >
              Forgot password?
            </button>
          </div>
        </div>

        {error && email.trim() && password && (
          <p role="alert" className="font-body text-body-sm text-error">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 disabled:pointer-events-none"
        >
          {submitting ? "Signing in…" : "Login"}
          {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
        </button>
      </form>

      <GoogleButton onClick={handleGoogle} loading={googleLoading} />
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
          <div className="w-full max-w-md h-96 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline animate-pulse" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
