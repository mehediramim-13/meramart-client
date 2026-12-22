"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import toast from "react-hot-toast";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { authClient } from "@/lib/auth-client";
import { forgotPasswordSchema } from "@/lib/validators";

export default function ForgotPasswordPage() {
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values) {
    try {
      const redirectTo = `${window.location.origin}/reset-password`;
      const res = await authClient.requestPasswordReset({
        email: values.email,
        redirectTo,
      });

      if (res?.error) {
        toast.error(
          res.error.message || "Could not process password reset request"
        );
        return;
      }

      setSubmittedEmail(values.email);
      toast.success("Password reset instructions sent");
    } catch (err) {
      toast.error(err?.message || "Could not send reset link. Please try again.");
    }
  }

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter the email linked to your MeraMart account and we will send you a password reset link."
    >
      {submittedEmail ? (
        <div className="space-y-6 rounded-2xl border border-primary/25 bg-primary-soft/45 p-6 text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
            <CheckCircle2 className="size-7" aria-hidden="true" />
          </span>
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-foreground">
              Check your inbox
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              If an account exists for{" "}
              <strong className="text-foreground">{submittedEmail}</strong>, a
              password reset link has been sent. Open the link to choose a new
              password.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Button href="/login" variant="primary">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Login
            </Button>
            <Button
              variant="outline"
              onClick={() => setSubmittedEmail("")}
            >
              Try another email
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <Input
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              icon={Mail}
              required
              error={errors.email?.message}
              {...register("email")}
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="lg"
              loading={isSubmitting}
            >
              <span>Send Reset Link</span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Button>
          </form>

          <p className="pt-2 text-center text-sm text-muted">
            Remembered your password?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Back to Login
            </Link>
          </p>
        </div>
      )}
    </AuthShell>
  );
}
