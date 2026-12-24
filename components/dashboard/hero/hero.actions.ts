"use server";

import { updateTag } from "next/cache";

import { HERO_SLIDES_TAG } from "@/src/lib/heroSlides";

/** Makes the home page load the latest hero slides on the next visit. */
export async function refreshHeroSlides() {
  updateTag(HERO_SLIDES_TAG);
}
