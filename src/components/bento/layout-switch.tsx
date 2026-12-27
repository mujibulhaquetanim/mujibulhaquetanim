"use client";

import type { ReactNode } from "react";
import { useTheme } from "@/lib/theme";

// Both home layouts are server-rendered and CSS picks one before paint.
// The hidden one unmounts after hydration.
export function LayoutSwitch({ bento, standard }: { bento: ReactNode; standard: ReactNode }) {
  const theme = useTheme();
  return (
    <>
      {(theme === null || theme === "bento") && <div className="only-bento-layout">{bento}</div>}
      {(theme === null || theme !== "bento") && <div className="not-bento-layout">{standard}</div>}
    </>
  );
}

export type HeadingTag = "h1" | "h2" | "h3";

// Renders a div until the theme is known, so the raw HTML doesn't have two h1s.
export function useLayoutHeadingTag(tag: HeadingTag) {
  const theme = useTheme();
  return theme === null ? { Tag: "div" as const, marker: tag } : { Tag: tag, marker: undefined };
}

export function LayoutHeading({ as, className, children }: { as: HeadingTag; className?: string; children: ReactNode }) {
  const { Tag, marker } = useLayoutHeadingTag(as);
  return (
    <Tag data-heading={marker} className={className}>
      {children}
    </Tag>
  );
}
