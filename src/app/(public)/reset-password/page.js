"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, ArrowRight, KeyRound } from "lucide-react";
import toast from "react-hot-toast";
import AuthShell from "@/components/auth/AuthShell";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import PasswordField from "@/components/ui/PasswordField";
import Button from "@/components/ui/Button";
import { authClient } from "@/lib/auth-client";
import { resetPasswordSchema } from "@/lib/validators";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams?.get("token") || "";
  const urlError = searchParams?.get("error") || "";

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const newPasswordValue = useWatch({ control, name: "newPassword" }) || "";

  async function onSubmit(values) {
    if (!token) {
      toast.error("Reset token is missing. Please request a new link.");
      return;
    }

    try {
      const res = await authClient.resetPassword({
        newPassword: values.newPassword,
        token,
      });

      if (res?.error) {
        toast.error(
          res.error.message ||
            "Could not reset password. Your link may have expired."
        );
        return;
      }

      toast.success("Password updated! Please sign in with your new password.");
      router.replace("/login");
    } catch (err) {
      toast.error(err?.message || "Could not reset password. Please try again.");
    }
  }

  if (!token || urlError) {
    return (
      <AuthShell
        title="Reset link invalid"
        subtitle="This password reset link is missing a valid token or has expired."
      >
        <div className="space-y-6 rounded-2xl border border-danger/30 bg-danger/5 p-6 text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-danger/12 text-danger">
            <AlertTriangle className="size-7" aria-hidden="true" />
          </span>
          <p className="text-sm leading-relaxed text-muted">
            Request a fresh password reset link to continue.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/forgot-password" variant="primary">
              Request New Link
            </Button>
            <Button href="/login" variant="outline">
              Back to Login
            </Button>
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Set a new password"
      subtitle="Choose a strong new password for your MeraMart account."
    >
      <div className="space-y-5">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="space-y-2.5">
            <PasswordField
              label="New password"
              autoComplete="new-password"
              placeholder="Create a strong password"
              required
              error={errors.newPassword?.message}
              {...register("newPassword")}
            />
            <PasswordChecklist password={newPasswordValue} />
          </div>

          <PasswordField
            label="Confirm new password"
            autoComplete="new-password"
            placeholder="Re-enter your new password"
            required
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={isSubmitting}
          >
            <KeyRound className="size-4" aria-hidden="true" />
            <span>Update Password</span>
            <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
          </Button>
        </form>

        <p className="pt-2 text-center text-sm text-muted">
          Back to{" "}
          <Link
            href="/login"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordContent />
    </Suspense>
  );
}
