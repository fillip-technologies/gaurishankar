"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Upload, X } from "lucide-react";

import { themeCssVariables } from "@/src/constants/theme";
import { heroService } from "@/src/services/hero/hero.service";
import type { HeroSlideInput, HeroSlideRecord } from "@/src/types/hero.types";
import { getApiErrorMessage } from "@/src/utils/apiError";

// Same limit as the backend's upload middleware
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

type HeroSlideFormModalProps = {
  isOpen: boolean;
  // The slide being edited, or null to add a new one
  slide: HeroSlideRecord | null;
  onClose: () => void;
  onSaved: () => void;
};

export function HeroSlideFormModal({ isOpen, slide, onClose, onSaved }: HeroSlideFormModalProps) {
  // The parent gives this modal a new key each time it opens, so these start fresh from the slide.
  const [form, setForm] = useState<HeroSlideInput>(() => ({
    alt: slide?.alt ?? "",
    isPublished: slide?.isPublished ?? true,
  }));
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(slide?.imageUrl ?? null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Free the local preview URL when it is replaced
  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Lets the same file be picked again after an error
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("This image is larger than 5 MB. Please choose a smaller one.");
      return;
    }

    setError("");
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!slide && !imageFile) {
      setError("Please choose an image.");
      return;
    }
    if (!form.alt.trim()) {
      setError("Please describe the image.");
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);
      if (slide) {
        await heroService.updateSlide(slide._id, form, imageFile);
      } else if (imageFile) {
        await heroService.createSlide(form, imageFile);
      }
      onSaved();
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const close = () => {
    if (!isSubmitting) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[11000] grid place-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--color-primary-text)_86%,transparent)] p-4 backdrop-blur-md"
          style={themeCssVariables}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="hero-slide-form-title"
            className="relative my-8 w-full max-w-[640px] rounded-lg border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-white p-6 text-left shadow-2xl sm:p-8"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute right-4 top-4 grid size-10 cursor-pointer place-items-center rounded-full bg-[var(--color-soft-cream)] text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)]"
              onClick={close}
            >
              <X size={20} />
            </button>

            <h3 id="hero-slide-form-title" className="text-2xl font-semibold text-[var(--color-temple-name)]">
              {slide ? "Edit Slide" : "Add Slide"}
            </h3>

            {error ? (
              <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-600">
                {error}
              </p>
            ) : null}

            <form className="mt-5 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="group block cursor-pointer">
                  <span className="text-sm font-semibold text-[var(--color-primary-text)]">Image</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="peer sr-only" />
                  <span className="mt-1.5 block overflow-hidden rounded-lg border-2 border-dashed border-[var(--color-border)] bg-[var(--color-soft-cream)] group-hover:border-[var(--color-accent-gold)] peer-focus-visible:border-[var(--color-temple-maroon)]">
                    {previewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={previewUrl} alt="" className="aspect-video w-full object-cover" />
                    ) : null}
                    <span className="flex items-center justify-center gap-2 p-4 text-sm font-semibold text-[var(--color-temple-maroon)]">
                      <Upload size={18} className="text-[var(--color-warm-saffron)]" />
                      {previewUrl ? "Change image" : "Choose an image"}
                    </span>
                  </span>
                </label>
                <p className="mt-1.5 text-xs text-[var(--color-secondary-text)]">
                  Use a wide photo, 1920 × 1080 or larger, up to 5 MB. Phones show only the middle of it.
                </p>
              </div>

              <label className="block text-sm font-semibold text-[var(--color-primary-text)]">
                Image description
                <input
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--color-border)] bg-white px-3 text-sm outline-none focus:border-[var(--color-accent-gold)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-accent-gold)_22%,transparent)]"
                  value={form.alt}
                  onChange={(e) => setForm((prev) => ({ ...prev, alt: e.target.value }))}
                  placeholder="e.g. Evening aarti at the main shrine"
                  maxLength={200}
                  required
                />
                <span className="mt-1.5 block text-xs font-normal text-[var(--color-secondary-text)]">
                  Read aloud to visitors who cannot see the image. It does not appear on the slide.
                </span>
              </label>

              <label className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary-text)]">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm((prev) => ({ ...prev, isPublished: e.target.checked }))}
                  className="size-4 accent-[var(--color-temple-maroon)]"
                />
                Show on website
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={close}
                  className="cursor-pointer rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-secondary-text)] hover:bg-[var(--color-soft-cream)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer rounded-lg bg-[var(--color-temple-maroon)] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--color-donate-hover)] disabled:opacity-60"
                >
                  {isSubmitting ? "Saving..." : slide ? "Save Changes" : "Add Slide"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
