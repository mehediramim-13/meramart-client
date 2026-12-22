"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/cn";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_BYTES = 5 * 1024 * 1024;

export default function ImageUpload({
  label = "Product Image",
  value = "",
  onChange,
  onUpload,
  folder = "products",
  error,
  hint = "JPEG, PNG, WEBP, or AVIF up to 5 MB.",
  className,
  required,
}) {
  const inputId = useId();
  const fileRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function processFile(file) {
    if (!file) return;
    if (!ALLOWED_TYPES.has(file.type)) {
      toast.error("Please select a JPEG, PNG, WEBP, or AVIF image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      toast.error("Image must be smaller than 5 MB.");
      return;
    }

    setUploading(true);
    try {
      if (onUpload) {
        const url = await onUpload(file, folder);
        onChange?.(url);
      } else {
        const formData = new FormData();
        formData.append("image", file);
        formData.append("folder", folder);
        const res = await fetch("/api/uploads/image", {
          method: "POST",
          body: formData,
          credentials: "include",
        });
        const payload = await res.json().catch(() => ({}));
        if (!res.ok || payload?.success === false) {
          throw new Error(payload?.message || "Image upload failed");
        }
        onChange?.(payload?.data?.url || "");
        toast.success("Image uploaded");
      }
    } catch (err) {
      toast.error(err?.message || "Could not upload image");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-foreground"
        >
          {label}
          {required && (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer?.files?.[0];
          processFile(file);
        }}
        className={cn(
          "relative overflow-hidden rounded-2xl border-2 border-dashed transition-colors",
          dragging
            ? "border-primary bg-primary-soft/50"
            : error
              ? "border-danger bg-danger/5"
              : "border-border-strong bg-elevated/50 hover:border-primary/60"
        )}
      >
        <input
          ref={fileRef}
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            processFile(file);
            e.target.value = "";
          }}
        />

        {value ? (
          <div className="group relative aspect-[16/10] w-full bg-elevated">
            <Image
              src={value}
              alt="Uploaded preview"
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/70 via-black/15 to-transparent p-3">
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileRef.current?.click()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-surface/95 px-3.5 text-xs font-semibold text-foreground shadow-soft backdrop-blur transition hover:bg-surface"
              >
                {uploading ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <Upload className="size-3.5" />
                )}
                Replace
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={() => onChange?.("")}
                aria-label="Remove image"
                className="inline-flex size-10 items-center justify-center rounded-xl bg-danger text-danger-foreground shadow-soft transition hover:brightness-110"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2.5 px-6 py-9 text-center"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              {uploading ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <ImagePlus className="size-5" />
              )}
            </span>
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-foreground">
                {uploading
                  ? "Uploading image..."
                  : "Drop an image here, or click to browse"}
              </p>
              <p className="text-xs text-muted">{hint}</p>
            </div>
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
