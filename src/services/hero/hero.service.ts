import { api } from "@/src/lib/api";
import { ENDPOINTS } from "@/src/constants/endpoints";
import type { HeroSlideInput, HeroSlideRecord } from "@/src/types/hero.types";

const toFormData = (input: Partial<HeroSlideInput>, image?: File | null) => {
  const formData = new FormData();

  Object.entries(input).forEach(([key, value]) => {
    if (value !== undefined) formData.append(key, String(value));
  });

  // Backend expects the image under "file" (multer upload.single("file"))
  if (image) formData.append("file", image);

  return formData;
};

const asList = (payload: unknown): HeroSlideRecord[] =>
  Array.isArray(payload) ? (payload as HeroSlideRecord[]) : [];

// Admin calls. The website reads its slides on the server: see src/lib/heroSlides.ts
export const heroService = {
  async getAllSlides(): Promise<HeroSlideRecord[]> {
    const res = await api.get(ENDPOINTS.HERO.GET_ALL);
    return asList(res?.data?.data);
  },

  async createSlide(input: HeroSlideInput, image: File): Promise<HeroSlideRecord> {
    const res = await api.post(ENDPOINTS.HERO.CREATE, toFormData(input, image));
    return res.data.data;
  },

  async updateSlide(
    id: string,
    input: Partial<HeroSlideInput>,
    image?: File | null,
  ): Promise<HeroSlideRecord> {
    const res = await api.patch(ENDPOINTS.HERO.UPDATE(id), toFormData(input, image));
    return res.data.data;
  },

  async reorderSlides(ids: string[]): Promise<HeroSlideRecord[]> {
    const res = await api.patch(ENDPOINTS.HERO.REORDER, { ids });
    return asList(res?.data?.data);
  },

  async deleteSlide(id: string): Promise<void> {
    await api.delete(ENDPOINTS.HERO.DELETE(id));
  },
};
