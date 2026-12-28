// Automatically renders the true dark-mode variant of official software logos
// so colored brand icons keep their authentic colors while dark text turns crisp white.

const DARK_VARIANT_MAP = {
  '/images/wp/hero-logos/archicad.svg': '/images/wp/hero-logos/archicad-dark.svg',
  '/images/wp/hero-logos/bimcloud.svg': '/images/wp/hero-logos/bimcloud-dark.svg',
  '/images/wp/hero-logos/bimx.svg': '/images/wp/hero-logos/bimx-dark.svg',
  '/images/wp/hero-logos/catenda.svg': '/images/wp/hero-logos/catenda-dark.svg',
  '/images/wp/hero-logos/chaos-enscape.svg': '/images/wp/hero-logos/chaos-enscape-dark.svg',
  '/images/wp/hero-logos/chaos-vray.svg': '/images/wp/hero-logos/chaos-vray-dark.svg',
  '/images/wp/hero-logos/chaos-corona.svg': '/images/wp/hero-logos/chaos-corona-dark.svg',
  '/images/wp/hero-logos/chaos-veras.svg': '/images/wp/hero-logos/chaos-veras-dark.svg',
  '/images/wp/hero-logos/d5-render.svg': '/images/wp/hero-logos/d5-render-dark.svg',
  '/images/wp/hero-logos/geo5.svg': '/images/wp/hero-logos/geo5-dark.svg',
  '/images/wp/hero-logos/solibri.svg': '/images/wp/hero-logos/solibri-dark.svg',
  '/images/wp/prod_zwcad.png': '/images/wp/hero-logos/zwcad-dark.png',
};

// Logos with transparent cutouts / monochrome shapes that invert cleanly to pure white on dark mode
const INVERT_IN_DARK = new Set([
  '/images/wp/prod_allplan.png',
  '/images/wp/hero-logos/bluebeam.png',
  '/images/wp/greends-logo-main.png',
  '/images/wp/greends-logo.png',
]);

export default function BrandLogo({ src, alt, className = '', loading = 'lazy' }) {
  if (!src) return null;
  const darkSrc = DARK_VARIANT_MAP[src];

  if (darkSrc) {
    return (
      <>
        <img src={src} alt={alt} loading={loading} decoding="async" className={`${className} dark:hidden`} />
        <img src={darkSrc} alt={alt} loading={loading} decoding="async" className={`${className} hidden dark:block`} />
      </>
    );
  }

  const extraDark = INVERT_IN_DARK.has(src) ? ' dark:brightness-0 dark:invert' : '';
  return (
    <img src={src} alt={alt} loading={loading} decoding="async" className={`${className}${extraDark}`} />
  );
}
