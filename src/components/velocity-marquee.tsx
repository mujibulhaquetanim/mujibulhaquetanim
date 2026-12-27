"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { coreStack, focusAreas } from "@/content/profile";
import { useTheme } from "@/lib/theme";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function Row({ items, baseVelocity }: { items: string[]; baseVelocity: number }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 60, stiffness: 140 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-2, 0, 2]);
  const skewX = useTransform(velocity, [-3000, 3000], [5, -5]);
  const translate = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    if (boost.get() < 0) direction.current = -1;
    else if (boost.get() > 0) direction.current = 1;
    move += direction.current * Math.abs(move) * Math.abs(boost.get());
    x.set(x.get() + move);
  });

  return (
    <div className="overflow-hidden">
      <motion.div className="flex w-max" style={{ x: translate, skewX: reduceMotion ? 0 : skewX }}>
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <span key={item} className="flex items-center">
                <span className={i % 2 ? "marquee-outline" : undefined}>{item}</span>
                <span className="mx-[0.35em] text-accent">✳</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee() {
  const theme = useTheme();
  if (theme !== "kinetic") return null;
  return (
    <div aria-hidden className="mt-16 overflow-x-clip py-6 lg:mt-24">
      <div className="marquee-band -mx-4 -rotate-2 select-none border-y border-line py-4 text-[clamp(2.5rem,7.5vw,6.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
        <Row items={focusAreas.map((f) => f.title)} baseVelocity={-1.2} />
        <Row items={coreStack} baseVelocity={1.2} />
      </div>
    </div>
  );
}
