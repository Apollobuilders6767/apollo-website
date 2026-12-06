import { Helmet } from "react-helmet-async";
import manifest from "@/lib/imageManifest.json";

// Chrome fetches a preload href even when imagesrcset is set. Point href at the
// 960-wide file a phone actually paints, instead of the full-size webp, so the
// hero is not downloaded twice.
function preloadHref(meta) {
  const candidates = (meta.webpSrcSet || "").split(",").map((part) => {
    const [url, width] = part.trim().split(/\s+/);
    return { url, width: Number.parseInt(width, 10) || 0 };
  });
  const mobile = candidates.find((candidate) => candidate.width === 960);
  return (mobile || candidates[candidates.length - 1] || { url: meta.webp }).url;
}

// Picture + WebP srcset for images produced by scripts/optimize_images.py.
// `display: contents` keeps the img in the same layout slot as a plain <img>.
export default function OptimizedImage({
  src,
  alt = "",
  className,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 80vw",
  loading,
  fetchPriority,
  decoding = "async",
  priority = false,
  onError,
  ...rest
}) {
  const meta = src ? manifest[src] : null;
  if (!meta) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading || "lazy"}
        decoding={decoding}
        fetchPriority={fetchPriority}
        onError={onError}
        {...rest}
      />
    );
  }

  const high = priority || fetchPriority === "high";
  const eager = high || loading === "eager";
  return (
    <>
      {high ? (
        <Helmet>
          <link
            rel="preload"
            as="image"
            href={preloadHref(meta)}
            imageSrcSet={meta.webpSrcSet}
            imageSizes={sizes}
            fetchPriority="high"
            type="image/webp"
          />
        </Helmet>
      ) : null}
      <picture className="contents">
        <source type="image/webp" srcSet={meta.webpSrcSet} sizes={sizes} />
        <img
          src={meta.fallback}
          alt={alt}
          className={className}
          width={width || meta.width}
          height={height || meta.height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          decoding={decoding}
          fetchPriority={high ? "high" : undefined}
          onError={onError}
          {...rest}
        />
      </picture>
    </>
  );
}
