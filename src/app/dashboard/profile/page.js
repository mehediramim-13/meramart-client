"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Edit3,
  Mail,
  MapPin,
  Phone,
  Shield,
  User,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ImageUpload from "@/components/ui/ImageUpload";
import SectionHeading from "@/components/ui/SectionHeading";
import { authClient, useSession } from "@/lib/auth-client";
import { ROLE_LABELS } from "@/lib/constants";
import { getInitials } from "@/lib/format";
import { profileSchema } from "@/lib/validators";
import { updateProfile } from "@/services/users.service";

export default function ProfilePage() {
  const { data: session } = useSession();
  const user = session?.user;

  const [editing, setEditing] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      phone: user?.phone || "",
      address: user?.address || "",
      image: user?.image || "",
    },
  });

  useEffect(() => {
    if (!user) return;
    reset({
      name: user.name || "",
      phone: user.phone || "",
      address: user.address || "",
      image: user.image || "",
    });
  }, [user, reset]);

  const avatarDraft = useWatch({ control, name: "image" }) || "";

  async function onSubmit(values) {
    try {
      await updateProfile({
        name: values.name,
        phone: values.phone,
        address: values.address,
        image: values.image,
      });

      // Refresh Better Auth client session so navbar/sidebar reflect updated profile immediately
      await authClient.getSession({ query: { disableCookieCache: true } });

      setSavedSuccess(true);
      toast.success("Profile updated successfully");
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setSavedSuccess(false);
        setEditing(false);
      }, 900);
    } catch (err) {
      toast.error(err?.message || "Could not update profile");
    }
  }

  if (!user) return null;

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Account Settings"
        title="My Profile"
        description="View your account details and keep your delivery contact information up to date."
        size="md"
        action={
          !editing ? (
            <Button variant="primary" onClick={() => setEditing(true)}>
              <Edit3 className="size-4" aria-hidden="true" />
              Edit Profile
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => {
                reset({
                  name: user.name || "",
                  phone: user.phone || "",
                  address: user.address || "",
                  image: user.image || "",
                });
                setEditing(false);
              }}
            >
              <X className="size-4" aria-hidden="true" />
              Cancel
            </Button>
          )
        }
      />

      <Card padded={false} className="overflow-hidden">
        <div className="relative h-36 bg-gradient-to-r from-[#14532d] via-[#1c6b3b] to-[#f97316]/85 sm:h-44">
          <div
            aria-hidden="true"
            className="bg-grain pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
          />
        </div>

        <div className="px-6 pb-7">
          <div className="-mt-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="relative size-28 shrink-0 overflow-hidden rounded-3xl border-4 border-surface bg-primary shadow-lift ring-2 ring-accent/40">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "Avatar"}
                    fill
                    sizes="112px"
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <span className="flex size-full items-center justify-center font-display text-3xl font-bold text-primary-foreground">
                    {getInitials(user.name)}
                  </span>
                )}
              </div>

              <div className="space-y-1.5 pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {user.name}
                  </h2>
                  <Badge tone="primary">
                    {ROLE_LABELS[user.role] || user.role}
                  </Badge>
                </div>
                <p className="text-sm text-muted">{user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {editing ? (
        <Card>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ImageUpload
                  label="Profile Photo"
                  folder="avatars"
                  value={avatarDraft}
                  onChange={(url) =>
                    setValue("image", url, { shouldValidate: true })
                  }
                  error={errors.image?.message}
                />
                <Input
                  label="Or paste photo URL"
                  placeholder="https://..."
                  className="mt-3"
                  error={errors.image?.message}
                  {...register("image")}
                />
              </div>

              <div className="space-y-4 lg:col-span-7">
                <Input
                  label="Full name"
                  icon={User}
                  required
                  error={errors.name?.message}
                  {...register("name")}
                />

                <Input
                  label="Email address"
                  icon={Mail}
                  value={user.email || ""}
                  disabled
                  hint="Your sign-in email cannot be changed."
                />

                <Input
                  label="Phone number"
                  icon={Phone}
                  placeholder="+880 1XXX-XXXXXX"
                  error={errors.phone?.message}
                  {...register("phone")}
                />

                <Input
                  label="Default delivery address"
                  icon={MapPin}
                  placeholder="House, Road, Area, Dhaka"
                  error={errors.address?.message}
                  {...register("address")}
                />

                <div className="flex flex-wrap justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    loading={isSubmitting}
                    success={savedSuccess}
                    successLabel="Saved"
                  >
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          <Card className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              Personal Information
            </h3>
            <dl className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <dt className="text-xs text-muted">Full Name</dt>
                  <dd className="font-semibold text-foreground">{user.name}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <dt className="text-xs text-muted">Email</dt>
                  <dd className="font-semibold text-foreground">{user.email}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <dt className="text-xs text-muted">Role</dt>
                  <dd className="font-semibold text-foreground">
                    {ROLE_LABELS[user.role] || user.role}
                  </dd>
                </div>
              </div>
            </dl>
          </Card>

          <Card className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              Contact &amp; Delivery
            </h3>
            <dl className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-text" />
                <div>
                  <dt className="text-xs text-muted">Phone Number</dt>
                  <dd className="font-semibold text-foreground">
                    {user.phone || "Not added yet"}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-text" />
                <div>
                  <dt className="text-xs text-muted">Address</dt>
                  <dd className="font-semibold text-foreground">
                    {user.address || "Not added yet"}
                  </dd>
                </div>
              </div>
            </dl>
          </Card>
        </div>
      )}
    </div>
  );
}
