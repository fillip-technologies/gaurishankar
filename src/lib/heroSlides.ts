import "server-only";

import { heroSlides as defaultSlides } from "@/components/home/Hero/hero.data";
import type { HeroSlide } from "@/components/home/Hero/hero.types";
import { ENDPOINTS } from "@/src/constants/endpoints";
import type { PublicHeroSlide } from "@/src/types/hero.types";

export const HERO_SLIDES_TAG = "hero-slides";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

/** Slides managed from the dashboard, or the built-in ones if there are none or the server is down. */
export async function getHeroSlides(): Promise<HeroSlide[]> {
  try {
    const res = await fetch(`${API_URL}${ENDPOINTS.HERO.GET_PUBLISHED}`, {
      // The dashboard clears this tag after every change; 60s is only a fallback.
      next: { revalidate: 60, tags: [HERO_SLIDES_TAG] },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);

    const body: { data?: PublicHeroSlide[] } = await res.json();
    const slides = Array.isArray(body.data) ? body.data : [];

    return slides.length > 0
      ? slides.map((slide) => ({ id: slide._id, imageSrc: slide.imageUrl, alt: slide.alt }))
      : defaultSlides;
  } catch (err) {
    console.warn("Could not load hero slides from the server, showing default slides", err);
    return defaultSlides;
  }
}
