import { useEffect, useState } from 'react';

// Image with a calm fallback (audit fix C, 2026-12-18): if the file is
// missing or fails to load, render a brand-gradient panel carrying the
// title instead of a broken-image icon or an empty hole. The fallback
// keeps the same className/style as the img so layout (aspect ratio,
// absolute hero fill) is unchanged; styles.css sizes .img-fallback in
// each context (.card, .ep-thumb, .billboard, .detail-hero, ...).
// Pass fallbackTitle for the visible panel text; when the title already
// sits on top of the image (resume cards), omit it for gradient only.
// alt stays meaningful for screen readers; when alt is empty the image
// is decorative (title text adjacent) and the fallback is hidden from
// assistive tech too.
export default function SafeImage({
  src,
  alt = '',
  fallbackTitle,
  className,
  style,
  loading,
}) {
  const [failed, setFailed] = useState(false);
  // A new src gets a fresh chance (cards recycle across routes).
  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <span
        className={`img-fallback${className ? ` ${className}` : ''}`}
        style={style}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : 'true'}
      >
        {fallbackTitle ? (
          <span className="img-fallback-title">{fallbackTitle}</span>
        ) : null}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      onError={() => setFailed(true)}
    />
  );
}
