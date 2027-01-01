/** Sized and placed so that no emoji is cut off at the edges, as they vary in width. */
const draw = (emoji: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="46" font-size="76" text-anchor="middle" dominant-baseline="central" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">${emoji}</text></svg>`;

/** The address of a tab icon for a bucket's `icon`, which is an emoji or the path of an image. */
export const favicon = (icon: string) =>
  icon.startsWith('/') ? icon : `data:image/svg+xml,${encodeURIComponent(draw(icon))}`;
