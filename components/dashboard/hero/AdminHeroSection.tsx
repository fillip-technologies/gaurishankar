"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Loader2, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";

import { heroSlides as builtInSlides } from "@/components/home/Hero/hero.data";
import { heroService } from "@/src/services/hero/hero.service";
import type { HeroSlideRecord } from "@/src/types/hero.types";
import { getApiErrorMessage } from "@/src/utils/apiError";

import { refreshHeroSlides } from "./hero.actions";
import { HeroSlideFormModal } from "./HeroSlideFormModal";

const iconButton =
  "grid size-9 cursor-pointer place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-temple-maroon)] transition hover:border-[var(--color-accent-gold)] disabled:cursor-not-allowed disabled:opacity-40";

// The change is already saved; if this fails the home page still catches up within a minute.
const updateWebsite = () => refreshHeroSlides().catch((err) => console.warn("Could not refresh the home page", err));

export function AdminHeroSection() {
  const [slides, setSlides] = useState<HeroSlideRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlideRecord | null>(null);
  const [formKey, setFormKey] = useState(0);

  const fetchSlides = useCallback(
    () =>
      heroService
        .getAllSlides()
        .then((records) => {
          setSlides(records);
          setHasLoaded(true);
          setError("");
        })
        .catch((err) => setError(getApiErrorMessage(err)))
        .finally(() => setIsLoading(false)),
    [],
  );

  useEffect(() => {
    fetchSlides();
  }, [fetchSlides]);

  const reload = () => {
    setIsLoading(true);
    return fetchSlides();
  };

  const openForm = (slide: HeroSlideRecord | null) => {
    setEditingSlide(slide);
    setFormKey((key) => key + 1);
    setIsFormOpen(true);
  };

  const closeForm = useCallback(() => setIsFormOpen(false), []);

  // Runs one change at a time so two quick clicks cannot overwrite each other.
  const runChange = async (change: () => Promise<void>) => {
    try {
      setIsBusy(true);
      setError("");
      await change();
      await updateWebsite();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsBusy(false);
    }
  };

  const toggleVisible = (slide: HeroSlideRecord) =>
    runChange(async () => {
      const updated = await heroService.updateSlide(slide._id, { isPublished: !slide.isPublished });
      setSlides((prev) => prev.map((item) => (item._id === slide._id ? updated : item)));
    });

  const move = (index: number, offset: 1 | -1) =>
    runChange(async () => {
      const ids = slides.map((slide) => slide._id);
      [ids[index], ids[index + offset]] = [ids[index + offset], ids[index]];
      setSlides(await heroService.reorderSlides(ids));
    });

  const handleDelete = (slide: HeroSlideRecord) => {
    if (!confirm(`Delete the slide "${slide.alt}"? This cannot be undone.`)) return;

    runChange(async () => {
      await heroService.deleteSlide(slide._id);
      setSlides((prev) => prev.filter((item) => item._id !== slide._id));
    });
  };

  // Built-in images that are not in the dashboard yet, matched by their description.
  const missingBuiltIn = builtInSlides.filter((item) => !slides.some((slide) => slide.alt === item.alt));

  const uploadMissingBuiltIn = async () => {
    for (const slide of missingBuiltIn) {
      const res = await fetch(slide.imageSrc);
      if (!res.ok) throw new Error("Could not read the current website images");
      const blob = await res.blob();
      const name = slide.imageSrc.split("/").pop() ?? "slide.png";
      await heroService.createSlide({ alt: slide.alt, isPublished: true }, new File([blob], name, { type: blob.type }));
    }
  };

  // Copies the images that ship with the website into the dashboard so they can be edited too.
  const importBuiltIn = () =>
    runChange(async () => {
      try {
        await uploadMissingBuiltIn();
      } finally {
        setSlides(await heroService.getAllSlides());
      }
    });

  // Makes the home page show only the built-in images, in their own order. Other slides are hidden, not deleted.
  const showOnlyBuiltIn = () => {
    const names = builtInSlides.map((slide) => slide.imageSrc.split("/").pop()).join(", ");
    if (!confirm(`Show only ${names} on the home page? The other slides will be hidden, not deleted.`)) return;

    runChange(async () => {
      try {
        await uploadMissingBuiltIn();

        const records = await heroService.getAllSlides();
        const chosen = builtInSlides.flatMap((item) => records.find((slide) => slide.alt === item.alt) ?? []);
        const others = records.filter((slide) => !chosen.includes(slide));

        await heroService.reorderSlides([...chosen, ...others].map((slide) => slide._id));
        for (const slide of chosen) {
          if (!slide.isPublished) await heroService.updateSlide(slide._id, { isPublished: true });
        }
        for (const slide of others) {
          if (slide.isPublished) await heroService.updateSlide(slide._id, { isPublished: false });
        }
      } finally {
        setSlides(await heroService.getAllSlides());
      }
    });
  };

  const visibleSlides = slides.filter((slide) => slide.isPublished);
  const showsOnlyBuiltIn =
    visibleSlides.length === builtInSlides.length &&
    visibleSlides.every((slide, index) => slide.alt === builtInSlides[index].alt);

  const visibleCount = visibleSlides.length;
  let summary = `${visibleCount} of ${slides.length} showing on the home page, in this order.`;
  if (!hasLoaded) summary = "The large sliding images at the top of the home page.";
  else if (visibleCount === 0) summary = "No slides to show, so the home page is using its built-in images.";

  return (
    <div className="min-h-[calc(100vh-80px)] space-y-6 bg-white p-6">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-[var(--color-temple-name)]">Home Page Slides</h3>
          <p className="mt-1 text-sm text-[var(--color-secondary-text)]">{summary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={reload}
            disabled={isLoading || isBusy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-primary-text)] transition hover:bg-[var(--color-soft-cream)]"
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin text-[var(--color-temple-maroon)]" : ""} />
            Refresh
          </button>
          {slides.length > 0 && !showsOnlyBuiltIn ? (
            <button
              type="button"
              onClick={showOnlyBuiltIn}
              disabled={isLoading || isBusy}
              title={builtInSlides.map((slide) => slide.alt).join("\n")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-temple-maroon)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-temple-maroon)] transition hover:bg-[var(--color-soft-cream)] disabled:opacity-60"
            >
              {isBusy ? <Loader2 size={14} className="animate-spin" /> : null}
              {isBusy ? "Saving..." : `Show only the ${builtInSlides.length} website images`}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => openForm(null)}
            disabled={isBusy}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-temple-maroon)] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--color-donate-hover)] disabled:opacity-60"
          >
            <Plus size={16} />
            Add Slide
          </button>
        </div>
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-600">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center p-16 text-center">
          <Loader2 className="size-8 animate-spin text-[var(--color-temple-maroon)]" />
          <p className="mt-3 text-sm font-semibold text-[var(--color-primary-text)]">Loading slides...</p>
        </div>
      ) : !hasLoaded ? null : slides.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--color-border)] p-8 text-center">
          <p className="text-base font-semibold text-[var(--color-primary-text)]">
            The home page is showing these built-in images
          </p>
          <div className="mx-auto mt-5 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {builtInSlides.map((slide) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={slide.id} src={slide.imageSrc} alt={slide.alt} className="aspect-video w-full rounded object-cover" />
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-[var(--color-secondary-text)]">
            Import them to edit, reorder or remove them. If you add a new slide without importing, it replaces them.
          </p>
          <button
            type="button"
            onClick={importBuiltIn}
            disabled={isBusy}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-temple-maroon)] px-5 py-2.5 text-sm font-bold text-[var(--color-temple-maroon)] transition hover:bg-[var(--color-soft-cream)] disabled:opacity-60"
          >
            {isBusy ? <Loader2 size={16} className="animate-spin" /> : null}
            {isBusy ? "Importing..." : "Import these images"}
          </button>
        </div>
      ) : (
        <ol className="overflow-hidden rounded-lg border border-[var(--color-border)]">
          {slides.map((slide, index) => (
            <li
              key={slide._id}
              className="grid gap-4 border-b border-[var(--color-border)] p-4 last:border-b-0 sm:grid-cols-[auto_192px_1fr_auto] sm:items-center"
            >
              <div className="flex gap-2 sm:flex-col">
                <button
                  type="button"
                  title="Move earlier"
                  aria-label={`Move "${slide.alt}" earlier`}
                  disabled={isBusy || index === 0}
                  onClick={() => move(index, -1)}
                  className={iconButton}
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  type="button"
                  title="Move later"
                  aria-label={`Move "${slide.alt}" later`}
                  disabled={isBusy || index === slides.length - 1}
                  onClick={() => move(index, 1)}
                  className={iconButton}
                >
                  <ArrowDown size={16} />
                </button>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.imageUrl}
                alt=""
                className={`aspect-video w-full rounded bg-[var(--color-soft-cream)] object-cover ${slide.isPublished ? "" : "opacity-45 grayscale"}`}
              />

              <div className="min-w-0">
                <p className="font-semibold text-[var(--color-primary-text)]">
                  {index + 1}. {slide.alt}
                </p>
                {slide.isPublished ? null : (
                  <p className="mt-1 text-sm text-[var(--color-secondary-text)]">Hidden from the website</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  title={slide.isPublished ? "Hide from website" : "Show on website"}
                  aria-label={`${slide.isPublished ? "Hide" : "Show"} "${slide.alt}"`}
                  disabled={isBusy}
                  onClick={() => toggleVisible(slide)}
                  className={iconButton}
                >
                  {slide.isPublished ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button
                  type="button"
                  title="Edit"
                  aria-label={`Edit "${slide.alt}"`}
                  disabled={isBusy}
                  onClick={() => openForm(slide)}
                  className={iconButton}
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  title="Delete"
                  aria-label={`Delete "${slide.alt}"`}
                  disabled={isBusy}
                  onClick={() => handleDelete(slide)}
                  className={`${iconButton} text-red-600`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <HeroSlideFormModal
        key={formKey}
        isOpen={isFormOpen}
        slide={editingSlide}
        onClose={closeForm}
        onSaved={() => {
          updateWebsite();
          reload();
        }}
      />
    </div>
  );
}
