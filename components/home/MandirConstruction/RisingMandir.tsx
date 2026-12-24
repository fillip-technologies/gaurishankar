"use client";

import type { MotionValue } from "framer-motion";
import { motion, useTransform } from "framer-motion";
import Image from "next/image";

import { stageImages } from "./mandir-construction.data";

// Scroll progress (0 to 1) over which each layer climbs from the ground to the top
export const DRAWING_RISE = [0.12, 0.42];
export const FINISHED_RISE = [0.52, 0.86];

const imageClass = "object-cover";
const imageSizes = "(min-width: 1024px) 62vw, 100vw";

type RisingMandirProps = {
  progress: MotionValue<number>;
  alts: string[];
  marks: { kalash: string; kalashHeight: string; flag: string; flagHeight: string };
};

function RisingLayer({ progress, range, src, alt }: { progress: MotionValue<number>; range: number[]; src: string; alt: string }) {
  const hidden = useTransform(progress, range, [100, 0]);
  const clipPath = useTransform(hidden, (value) => `inset(${value}% 0 0 0)`);
  const lineTop = useTransform(hidden, (value) => `${value}%`);
  // The line only exists while the layer is climbing
  const lineOpacity = useTransform(hidden, (value) => (value > 0 && value < 100 ? 1 : 0));

  return (
    <>
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <Image src={src} alt={alt} fill sizes={imageSizes} className={imageClass} />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 h-1 -translate-y-1/2 bg-[var(--color-accent-gold)]"
        style={{ top: lineTop, opacity: lineOpacity }}
      />
    </>
  );
}

export function RisingMandir({ progress, alts, marks }: RisingMandirProps) {
  // A function keeps this in step with the layers above; the range form is handed to the
  // browser's own scroll animation, which left the marks invisible here.
  const marksOpacity = useTransform(progress, (value) =>
    Math.min(1, Math.max(0, (value - FINISHED_RISE[1]) / 0.05)),
  );

  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--color-border)]">
      <Image src={stageImages.today} alt={alts[0]} fill sizes={imageSizes} className={imageClass} />
      <RisingLayer progress={progress} range={DRAWING_RISE} src={stageImages.drawing} alt={alts[1]} />
      <RisingLayer progress={progress} range={FINISHED_RISE} src={stageImages.finished} alt={alts[2]} />

      {/* In the picture the flagpole tops out at 1.5% and the kalash at 12.6% of the height. */}
      <motion.div aria-hidden="true" className="absolute inset-0 text-[var(--color-temple-name)]" style={{ opacity: marksOpacity }}>
        <div className="absolute right-[53%] top-[1.5%] w-[30%] border-t-2 border-current pt-1 lg:w-[24%]">
          <span className="block text-sm leading-5 sm:text-base">{marks.flag}</span>
          <span className="block whitespace-nowrap text-base font-semibold leading-6 sm:text-2xl sm:leading-8">{marks.flagHeight}</span>
        </div>
        <div className="absolute left-[51%] top-[12.6%] w-[30%] border-t-2 border-current pt-1 text-right lg:w-[24%]">
          <span className="block text-sm leading-5 sm:text-base">{marks.kalash}</span>
          <span className="block whitespace-nowrap text-base font-semibold leading-6 sm:text-2xl sm:leading-8">{marks.kalashHeight}</span>
        </div>
      </motion.div>
    </div>
  );
}
