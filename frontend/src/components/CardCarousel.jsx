import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * In-card photo slider.
 * - Click arrows / dots / tap edges -> change photo (without navigating)
 * - Touch swipe supported on mobile
 * - Renders children as overlay (badges, name, etc.)
 */
export default function CardCarousel({
  images = [],
  alt = "",
  aspect = "aspect-[3/4]",
  className = "",
  imgClassName = "",
  zoomOnHover = true,
  dotPosition = "bottom",   // 'bottom' | 'top'
  arrowStyle = "default",   // 'default' | 'dark' | 'editorial'
  children,
}) {
  const [idx, setIdx] = useState(0);
  const touchStartX = useRef(null);

  const safeImages = images.length ? images : [""];
  const total = safeImages.length;

  const stop = (e) => { e.preventDefault(); e.stopPropagation(); };
  const go = (dir, e) => { stop(e); setIdx((i) => (i + dir + total) % total); };
  const goTo = (i, e) => { stop(e); setIdx(i); };

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      setIdx((i) => (i + (dx < 0 ? 1 : -1) + total) % total);
    }
    touchStartX.current = null;
  };

  const arrowClass =
    arrowStyle === "dark"
      ? "bg-black/55 hover:bg-black/75 text-white"
      : arrowStyle === "editorial"
      ? "bg-white text-stone-900 hover:bg-pink-700 hover:text-white"
      : "bg-white/90 hover:bg-white text-zinc-900";

  return (
    <div
      className={`relative overflow-hidden ${aspect} ${className}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides */}
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {safeImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${alt} ${i + 1}`}
            loading={i === 0 ? "eager" : "lazy"}
            className={`w-full h-full object-cover shrink-0 ${
              zoomOnHover ? "transition-transform duration-700 group-hover:scale-[1.04]" : ""
            } ${imgClassName}`}
          />
        ))}
      </div>

      {/* Arrows - shown on hover (desktop) or always on mobile */}
      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => go(-1, e)}
            className={`absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full grid place-items-center ${arrowClass} shadow opacity-0 group-hover:opacity-100 md:opacity-0 transition-opacity duration-300 focus:opacity-100`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => go(1, e)}
            className={`absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full grid place-items-center ${arrowClass} shadow opacity-0 group-hover:opacity-100 md:opacity-0 transition-opacity duration-300 focus:opacity-100`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {/* Dots */}
      {total > 1 && (
        <div
          className={`absolute ${dotPosition === "top" ? "top-2" : "bottom-2"} left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10`}
        >
          {safeImages.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to photo ${i + 1}`}
              onClick={(e) => goTo(i, e)}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}

      {/* Overlay content (badges, info, gradients) */}
      {children}
    </div>
  );
}
