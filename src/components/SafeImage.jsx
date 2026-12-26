import { useEffect, useState } from 'react';

// Image with a calm fallback (audit fix C, 2026-12-18): if the file is
// missing or fails to load, render a flat neutral panel carrying the
// title instead of a broken-image icon or an empty hole. The fallback
// keeps the same className/style as the img so layout (aspect ratio,
// absolute hero fill) is unchanged; styles.css sizes .img-fallback in
// each context (.card, .ep-thumb, .billboard, .detail-hero, ...).
// Pass fallbackTitle for the visible panel text; when the title already
// sits on top of the image (resume cards), omit it for the panel only.
// alt stays meaningful for screen readers; when alt is empty the image
// is decorative (title text adjacent) and the fallback is hidden from
// assistive tech too.
// Responsive variants (PageSpeed fix, 2026-12-18): posters ship a
// 320w variant beside the 800w original, series/hero art a 640w beside
// 1200w. Cards render ~120-190px wide, heroes ~360px on phones, so the
// small variant is what phones download. Unknown paths pass through.
function variantSrcSet(src) {
  if (typeof src !== 'string') return undefined;
  const heroArt = src.match(/^(assets\/hero\/.+)\.jpg$/);
  if (heroArt && !/-960$/.test(heroArt[1])) return `${heroArt[1]}-960.jpg 960w, ${src} 1920w`;
  const poster = src.match(/^(assets\/posters\/.+)\.jpg$/);
  if (poster && !/-320$/.test(poster[1])) return `${poster[1]}-320.jpg 320w, ${src} 800w`;
  const series = src.match(/^(assets\/series\/.+)\.jpg$/);
  if (series && !/-640$/.test(series[1])) return `${series[1]}-640.jpg 640w, ${src} 1200w`;
  const hero = src.match(/^(assets\/(?:hero-bordeaux|napa|tuscany|champagne2|decant|pour|barrels))\.jpg$/);
  if (hero) return `${hero[1]}-640.jpg 640w, ${src} 1080w`;
  // Personalized lesson maps (Napa/Sonoma/Paso, plus Bordeaux/Burgundy/Loire
  // wired 2026-12-20, Willamette added 2026-12-21, Tuscany added 2026-12-22, Champagne added 2026-12-22, Rioja added 2026-12-23) ship an 800w inline variant beside the 1600w original
  // the lightbox opens. The Dec 20 slugs are listed explicitly so the older
  // grape-course maps sharing those prefixes (bordeaux-right-bank,
  // burgundy-chardonnay, loire-sancerre-pouilly, ...) keep passing through.
  const napaMap = src.match(/^(assets\/maps\/(?:(?:napa|sonoma|paso)-.+|bordeaux-(?:intro|margaux|pauillac|saint-julien|saint-estephe|haut-medoc|pessac-leognan|pomerol|saint-emilion|sauternes|entre-deux-mers)|burgundy-(?:intro|chablis|cote-de-nuits|cote-de-beaune|cote-chalonnaise|maconnais|beaujolais)|loire-(?:intro|river|muscadet|anjou|saumur|touraine|vouvray|chinon|bourgueil|sancerre|pouilly-fume|menetou-salon)|willamette-(?:intro|dundee-hills|eola-amity-hills|yamhill-carlton|chehalem-mountains)|tuscany-(?:intro|chianti-classico|montalcino|montepulciano|bolgheri|maremma)|champagne-(?:intro|montagne-de-reims|vallee-de-la-marne|cote-des-blancs|cote-des-bar)|rioja-(?:intro|alta|alavesa|oriental|towns)|rhone-(?:intro|north|south|chateauneuf)|piedmont-(?:intro|barolo|barbaresco|gavi)|mosel-(?:intro|middle)|veneto-(?:intro|valpolicella|soave|prosecco)|douro-(?:intro|cima-corgo)|marlborough-(?:intro|wairau-awatere|southern-valleys)|barossa-(?:intro|valley|eden-valley)|ribera-(?:intro|corridor))|mendoza-(?:intro|departments|uco-valley)|stellenbosch-(?:intro|wards)|tokaj-(?:intro|villages))\.jpg$/);
  if (napaMap && !/-800$/.test(napaMap[1])) return `${napaMap[1]}-800.jpg 800w, ${src} 1600w`;
  return undefined;
}
// Portrait hero variants (2026-12-23): hero art ships a 3:4 phone
// crop beside the landscape file, <id>-portrait.jpg at 1200w with a
// 600w <id>-portrait-600.jpg. Used through the portraitSrc prop,
// which renders a <picture> so narrow screens get the portrait crop
// and wider screens keep the landscape file untouched.
function portraitSrcSet(src) {
  if (typeof src !== 'string') return undefined;
  const m = src.match(/^(assets\/hero\/.+)-portrait\.jpg$/);
  if (m) return `${m[1]}-portrait-600.jpg 600w, ${src} 1200w`;
  return undefined;
}
function defaultSizes(src) {
  if (typeof src !== 'string') return undefined;
  if (src.includes('assets/hero/')) return '100vw';
  if (src.includes('assets/posters/')) return '(min-width: 900px) 190px, 32vw';
  if (src.includes('assets/series/')) return '(min-width: 900px) 1200px, 100vw';
  if (src.includes('assets/maps/napa-') || src.includes('assets/maps/sonoma-') || src.includes('assets/maps/paso-') || src.includes('assets/maps/bordeaux-') || src.includes('assets/maps/burgundy-') || src.includes('assets/maps/loire-') || src.includes('assets/maps/willamette-') || src.includes('assets/maps/tuscany-') || src.includes('assets/maps/champagne-') || src.includes('assets/maps/rioja-') || src.includes('assets/maps/rhone-') || src.includes('assets/maps/piedmont-') || src.includes('assets/maps/mosel-') || src.includes('assets/maps/veneto-') || src.includes('assets/maps/douro-') || src.includes('assets/maps/marlborough-') || src.includes('assets/maps/barossa-') || src.includes('assets/maps/ribera-') || src.includes('assets/maps/mendoza-') || src.includes('assets/maps/stellenbosch-') || src.includes('assets/maps/tokaj-')) return '(min-width: 900px) 760px, 100vw';
  return undefined;
}

export default function SafeImage({
  src,
  portraitSrc,
  alt = '',
  fallbackTitle,
  className,
  style,
  loading,
  fetchPriority,
  sizes,
  onError,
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

  const img = (
    <img
      src={src}
      srcSet={variantSrcSet(src)}
      sizes={sizes ?? defaultSizes(src)}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => {
        setFailed(true);
        onError?.();
      }}
    />
  );

  // With a portrait variant, narrow screens take the 3:4 crop via
  // <picture>; the img (landscape srcset) stays the default, so
  // desktop rendering is byte-for-byte the pre-picture markup.
  const pSrcSet = portraitSrcSet(portraitSrc);
  if (!pSrcSet) return img;
  return (
    <picture>
      <source media="(max-width: 760px)" srcSet={pSrcSet} sizes="100vw" />
      {img}
    </picture>
  );
}
