"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const noop = () => () => {};

// motion's useReducedMotion differs between server and first client render.
// This one stays false until hydrated.
export function useHydratedReducedMotion() {
  const reduce = useReducedMotion();
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  return hydrated && !!reduce;
}
