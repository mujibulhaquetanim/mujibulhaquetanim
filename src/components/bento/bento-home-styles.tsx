"use client";

// Don't move these to body:has(). Next keeps the previous page in the DOM (<Activity>),
// so the rules leak onto the next page. The ref cleanup turns them off.
const css = `
[data-theme="bento"] body > footer { display: none; }
[data-theme="bento"] body > header > div { max-width: 90rem; padding-inline: 1rem; }
`;

export function BentoHomeStyles() {
  return (
    <style
      ref={(style) => {
        if (!style) return;
        style.media = "";
        return () => {
          style.media = "not all";
        };
      }}
    >
      {css}
    </style>
  );
}
