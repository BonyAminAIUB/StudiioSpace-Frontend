"use client";

import { useState, useMemo, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, Lock, User, ImagePlus, ArrowRight, Check, X } from "lucide-react";

import { AuthShell } from "@/components/auth/auth-shell";
import { AuthInput } from "@/components/auth/auth-input";
import { GoogleButton } from "@/components/auth/google-button";

interface PasswordRule {
  label: string;
  test: (value: string) => boolean;
}

const PASSWORD_RULES: PasswordRule[] = [
  { label: "At least 6 characters", test: (v) => v.length >= 6 },
  { label: "One uppercase letter (A-Z)", test: (v) => /[A-Z]/.test(v) },
  { label: "One lowercase letter (a-z)", test: (v) => /[a-z]/.test(v) },
];

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const ruleStatus = useMemo(
    () => PASSWORD_RULES.map((rule) => rule.test(password)),
    [password]
  );
  const isPasswordValid = ruleStatus.every(Boolean);

  const nameError = submitted && !name.trim() ? "Please enter your name." : undefined;
  const emailError = submitted
    ? !email.trim()
      ? "Please enter your email address."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "Please enter a valid email address."
        : undefined
    : undefined;
  const passwordError =
    submitted && !isPasswordValid
      ? "Password does not meet the requirements below."
      : undefined;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (!name.trim()) {
      toast.error("Name required", { description: "Please enter your name." });
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Invalid email", { description: "Please enter a valid email address." });
      return;
    }
    if (!isPasswordValid) {
      toast.error("Weak password", {
        description: "Your password must meet all three requirements.",
      });
      return;
    }

    setSubmitting(true);

    // Simulated auth (no backend yet)
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Account created!", {
        description: `Welcome to StudioSpace, ${name}. Redirecting to Explore Studios…`,
      });
      setTimeout(() => router.push("/studios"), 900);
    }, 700);
  };

  const handleGoogle = () => {
    toast.info("Google sign-up", {
      description: "Social auth will connect to BetterAuth soon.",
    });
  };

  return (
    <AuthShell
      headline="Join The Network"
      subtext="Create a free account to book production-grade studios, manage your shoots, and host your own spaces."
      quote={{
        text: "StudioSpace cut our location scouting from three days to one afternoon.",
        author: "Devon Brooks",
        role: "Commercial Director",
        initials: "DB",
      }}
    >
      <div className="mb-7">
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Create your Account
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-label text-label-sm text-electric-amber hover:underline underline-offset-2"
          >
            Login
          </Link>
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <AuthInput
          id="name"
          label="Name"
          type="text"
          icon={User}
          placeholder="Maya Lin"
          autoComplete="name"
          value={name}
          error={nameError}
          onChange={(e) => setName(e.target.value)}
        />

        <AuthInput
          id="email"
          label="Email"
          type="email"
          icon={Mail}
          placeholder="maya.lin@gmail.com"
          autoComplete="email"
          value={email}
          error={emailError}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthInput
          id="photo-url"
          label="Photo URL"
          type="url"
          icon={ImagePlus}
          placeholder="https://example.com/avatar.jpg"
          value={photoUrl}
          hint="Optional — used for your host profile."
          onChange={(e) => setPhotoUrl(e.target.value)}
        />

        <div>
          <AuthInput
            id="password"
            label="Password"
            type="password"
            icon={Lock}
            placeholder="••••••••"
            autoComplete="new-password"
            value={password}
            error={passwordError}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Live password requirements */}
          <ul className="mt-2.5 flex flex-col gap-1.5" aria-label="Password requirements">
            {PASSWORD_RULES.map((rule, i) => (
              <li
                key={rule.label}
                className={`inline-flex items-center gap-1.5 font-body text-body-sm transition-colors duration-state-change ${
                  ruleStatus[i]
                    ? "text-success"
                    : password.length > 0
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

        <button
          type="submit"
          disabled={submitting}
          className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 disabled:pointer-events-none"
        >
          {submitting ? "Creating account…" : "Register"}
          {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
        </button>
      </form>

      <GoogleButton onClick={handleGoogle} />
    </AuthShell>
  );
}
