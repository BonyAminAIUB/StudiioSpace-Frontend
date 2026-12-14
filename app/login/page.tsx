"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, Lock, ArrowRight } from "lucide-react";

import { AuthShell } from "@/components/auth/auth-shell";
import { AuthInput } from "@/components/auth/auth-input";
import { GoogleButton } from "@/components/auth/google-button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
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

    // Simulated auth (no backend yet)
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Welcome back!", {
        description: `Signed in as ${email}. Redirecting to Explore Studios…`,
      });
      setTimeout(() => router.push("/studios"), 900);
    }, 700);
  };

  const handleGoogle = () => {
    toast.info("Google sign-in", {
      description: "Social auth will connect to BetterAuth soon.",
    });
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
                  description: "Reset emails will be sent once auth is connected.",
                })
              }
              className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-electric-amber transition-colors duration-state-change"
            >
              Forgot password?
            </button>
          </div>
        </div>

        {error && (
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

      <GoogleButton onClick={handleGoogle} />
    </AuthShell>
  );
}
