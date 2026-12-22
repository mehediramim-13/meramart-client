"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Mail } from "lucide-react";
import toast from "react-hot-toast";
import AuthShell from "@/components/auth/AuthShell";
import GoogleButton from "@/components/auth/GoogleButton";
import { sanitizeRedirect } from "@/components/auth/RequireAuth";
import Input from "@/components/ui/Input";
import PasswordField from "@/components/ui/PasswordField";
import Button from "@/components/ui/Button";
import { signIn, useSession } from "@/lib/auth-client";
import { getRoleDashboardPath } from "@/lib/constants";
import { loginSchema } from "@/lib/validators";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = useSession();

  const intended = sanitizeRedirect(searchParams?.get("redirect"));

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace(intended || getRoleDashboardPath(session.user.role));
    }
  }, [isPending, session, intended, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values) {
    try {
      const res = await signIn.email({
        email: values.email,
        password: values.password,
      });

      if (res?.error) {
        toast.error(res.error.message || "Invalid email or password");
        return;
      }

      const signedInRole = res?.data?.user?.role;
      const target = intended || getRoleDashboardPath(signedInRole);
      toast.success("Welcome back to MeraMart!");
      router.push(target);
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not sign in. Please try again.");
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your cart, track deliveries, or open your store dashboard."
    >
      <div className="space-y-5">
        <GoogleButton callbackURL={intended || "/dashboard"} />

        <div className="relative flex items-center py-1">
          <div className="flex-1 border-t border-border" />
          <span className="px-3 text-xs font-medium uppercase tracking-wider text-muted">
            or continue with email
          </span>
          <div className="flex-1 border-t border-border" />
        </div>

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

          <div className="space-y-1.5">
            <PasswordField
              label="Password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              error={errors.password?.message}
              {...register("password")}
            />
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={isSubmitting}
          >
            <span>Login</span>
            <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
          </Button>
        </form>

        <p className="pt-2 text-center text-sm text-muted">
          New to MeraMart?{" "}
          <Link
            href={
              intended
                ? `/register?redirect=${encodeURIComponent(intended)}`
                : "/register"
            }
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginFormContent />
    </Suspense>
  );
}
