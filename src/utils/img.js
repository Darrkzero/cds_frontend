/* ═══════════════════════════════════════
   Cloudinary delivery
   ═══════════════════════════════════════ */

/**
 * Build a delivery URL that lets Cloudinary do the work.
 *
 * The source images are ~2MB uncompressed PNGs. `f_auto` serves WebP or AVIF
 * to browsers that accept it, `q_auto` picks a quality that holds up visually,
 * and `c_limit` caps the width without ever upscaling or changing the aspect
 * ratio. Together these cut each image by roughly 90–98%, which is the
 * difference between a usable and an unusable site on mobile data.
 *
 * Pass the width the image is actually painted at (a little over, for
 * high-density screens) — not the size of the original.
 */
export function cld(url, width) {
  if (typeof url !== "string") return url;

  const marker = "/image/upload/";
  const at = url.indexOf(marker);

  // Local assets and already-transformed URLs pass through untouched.
  if (at === -1 || url.includes("/f_auto")) return url;

  const insertAt = at + marker.length;
  return `${url.slice(0, insertAt)}f_auto,q_auto,c_limit,w_${width}/${url.slice(insertAt)}`;
}
