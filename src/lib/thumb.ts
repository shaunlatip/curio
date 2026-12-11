import type { Artwork } from "@/lib/types";

/**
 * A small version of a work's thumbnail, for the thread's step strips,
 * attachment chips and example cards (20–120px on screen). AIC and SMK serve
 * IIIF, so the size segment can be rewritten; the other museums have no sizing
 * hook and their ~800px thumbnail is used as-is (the browser caches it for the
 * wall anyway).
 *
 * Width-only (`240,`) on purpose. It is IIIF level 1, so every server must
 * accept it. AIC's IIIF host started rejecting the level 2 best-fit form
 * (`!240,240`) with a 403 "IIIF allowlist policy" in December 2026.
 */
export function smallThumb(artwork: Pick<Artwork, "source" | "imageThumb">, width = 240): string {
  if (artwork.source === "aic" || artwork.source === "smk") {
    return artwork.imageThumb.replace(/\/full\/[^/]+\//, `/full/${width},/`);
  }
  return artwork.imageThumb;
}
