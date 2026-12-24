import { themeCssVariables } from "@/src/constants/theme";

import { getHeroSlides } from "@/src/lib/heroSlides";

import { HeroOverlay } from "./HeroOverlay";
import { HeroSlider } from "./HeroSlider";

export async function Hero() {
  const slides = await getHeroSlides();

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-[var(--color-soft-cream)]"
      style={themeCssVariables}
      aria-label="Shri GauriShankar Temple hero"
    >
      <HeroSlider slides={slides} />
      <HeroOverlay />
    </section>
  );
}
