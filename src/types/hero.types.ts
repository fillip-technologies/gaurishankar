// What the public website receives
export type PublicHeroSlide = {
  _id: string;
  imageUrl: string;
  alt: string;
};

export type HeroSlideRecord = PublicHeroSlide & {
  order: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
};

// Values the admin form sends
export type HeroSlideInput = {
  alt: string;
  isPublished: boolean;
};
