import type { Accent } from "./accent";

const LILY: Record<string, string> = { "32x32": "/favicon-32x32.png", "192x192": "/icon-192.png", "180x180": "/apple-touch-icon.png" };

/** Browser tab icon: the butterfly normally, the star lily in Pink Mode. */
export function setSiteIcon(accent: Accent) {
  document.querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((link) => {
    link.dataset.butterfly ??= link.getAttribute("href") ?? "";
    link.href = accent === "pink" ? LILY[link.sizes.value] ?? LILY["32x32"] : link.dataset.butterfly;
  });
}
