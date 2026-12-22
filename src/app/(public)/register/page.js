"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Image as ImageIcon,
  Mail,
  ShoppingBag,
  Store,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import AuthShell from "@/components/auth/AuthShell";
import GoogleButton from "@/components/auth/GoogleButton";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import { sanitizeRedirect } from "@/components/auth/RequireAuth";
import Input from "@/components/ui/Input";
import PasswordField from "@/components/ui/PasswordField";
import Button from "@/components/ui/Button";
import { signUp, useSession } from "@/lib/auth-client";
import { getRoleDashboardPath, ROLES } from "@/lib/constants";
import { registerSchema } from "@/lib/validators";
import { cn } from "@/lib/cn";

const ROLE_CARDS = [
  {
    value: ROLES.CUSTOMER,
    title: "Normal User",
    description: "Shop fresh groceries, save favourites & track deliveries",
    icon: ShoppingBag,
  },
  {
    value: ROLES.MANAGER,
    title: "Store Manager",
    description: "Manage store inventory, pricing & customer orders",
    icon: Store,
  },
];

function RegisterFormContent() {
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
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      photoUrl: "",
      password: "",
      role: ROLES.CUSTOMER,
    },
  });

  const passwordValue = useWatch({ control, name: "password" }) || "";
  const selectedRole = useWatch({ control, name: "role" }) || ROLES.CUSTOMER;

  async function onSubmit(values) {
    try {
      const res = await signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        image: values.photoUrl || undefined,
        role: values.role,
      });

      if (res?.error) {
        toast.error(res.error.message || "Registration failed");
        return;
      }

      toast.success("Account created! Please sign in to continue.");
      router.push(
        intended ? `/login?redirect=${encodeURIComponent(intended)}` : "/login"
      );
    } catch (err) {
      toast.error(err?.message || "Could not create account. Please try again.");
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join MeraMart as a shopper or register your neighbourhood grocery store."
    >
      <div className="space-y-5">
        <div className="space-y-1.5">
          <GoogleButton callbackURL={intended || "/dashboard"} />
          <p className="text-center text-xs text-muted">
            Google sign-up creates a Normal User account.
          </p>
        </div>

        <div className="relative flex items-center py-0.5">
          <div className="flex-1 border-t border-border" />
          <span className="px-3 text-xs font-medium uppercase tracking-wider text-muted">
            or register with email
          </span>
          <div className="flex-1 border-t border-border" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-foreground">
              Choose your role <span className="text-danger">*</span>
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ROLE_CARDS.map((card) => {
                const Icon = card.icon;
                const active = selectedRole === card.value;
                return (
                  <button
                    key={card.value}
                    type="button"
                    onClick={() =>
                      setValue("role", card.value, { shouldValidate: true })
                    }
                    aria-pressed={active}
                    className={cn(
                      "flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition-[border-color,background-color,transform,box-shadow] duration-200",
                      active
                        ? "border-primary bg-primary-soft/60 shadow-soft"
                        : "border-border bg-surface hover:border-border-strong hover:bg-elevated/50"
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-xl transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-elevated text-muted"
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-muted">
                        {card.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            {errors.role?.message && (
              <p role="alert" className="text-xs font-medium text-danger">
                {errors.role.message}
              </p>
            )}
          </div>

          <Input
            label="Full name"
            autoComplete="name"
            placeholder="e.g. Ayesha Rahman"
            icon={User}
            required
            error={errors.name?.message}
            {...register("name")}
          />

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

          <Input
            label="Photo URL"
            type="url"
            placeholder="https://example.com/avatar.jpg (optional)"
            icon={ImageIcon}
            error={errors.photoUrl?.message}
            {...register("photoUrl")}
          />

          <div className="space-y-2.5">
            <PasswordField
              label="Password"
              autoComplete="new-password"
              placeholder="Create a strong password"
              required
              error={errors.password?.message}
              {...register("password")}
            />
            <PasswordChecklist password={passwordValue} />
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={isSubmitting}
          >
            <span>Create Account</span>
            <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
          </Button>
        </form>

        <p className="pt-1 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link
            href={
              intended
                ? `/login?redirect=${encodeURIComponent(intended)}`
                : "/login"
            }
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterFormContent />
    </Suspense>
  );
}
