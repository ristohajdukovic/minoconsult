// Owner-approved abstract placeholder. Replace the source and bilingual alt
// together when the client supplies a photograph; regenerate all renditions.
export const HERO_IMAGE = Object.freeze({
  src: '/images/hero.jpg',
  width: 1200,
  height: 900,
  alt: Object.freeze({
    de: 'Abstrakte geometrische Formen in Mintgrün und Dunkelgrün',
    hr: 'Apstraktni geometrijski oblici u svijetlozelenoj i tamnozelenoj boji',
  }),
  isPlaceholder: true,
  widths: Object.freeze([480, 800, 1200]),
  sizes: '(min-width: 1024px) 42vw, 88vw',
});

export function heroImagePath(width, format) {
  return HERO_IMAGE.src.replace(/\.jpg$/, `-${width}.${format}`);
}

export function heroImageSrcSet(base, format) {
  return HERO_IMAGE.widths.map((width) => `${base}${heroImagePath(width, format).replace(/^\//, '')} ${width}w`).join(', ');
}

export function heroImageBuildNotice() {
  return HERO_IMAGE.isPlaceholder ? 'Notice: hero uses an abstract placeholder image; replace it before launch.' : null;
}
