import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Official vendor/product logos (unframed, tightly cropped & optically calibrated for uniform visual height)
const PRODUCT_LOGO_MAP = {
  archicad: { src: '/images/wp/hero-logos/archicad.svg', cls: 'h-8 sm:h-9' },
  bimcloud: { src: '/images/wp/hero-logos/bimcloud.svg', cls: 'h-8 sm:h-9' },
  bimx: { src: '/images/wp/hero-logos/bimx.svg', cls: 'h-8 sm:h-9' },
  catenda: { src: '/images/wp/hero-logos/catenda.svg', cls: 'h-7 sm:h-8' },
  eptar: { src: '/images/wp/hero-logos/eptar.svg', cls: 'h-9 sm:h-10' },
  solibri: { src: '/images/wp/hero-logos/solibri.svg', cls: 'h-6 sm:h-7' },
  geo5: { src: '/images/wp/hero-logos/geo5.svg', cls: 'h-6 sm:h-7' },
  enscape: { src: '/images/wp/hero-logos/chaos-enscape.svg', cls: 'h-8 sm:h-9' },
  'v-ray': { src: '/images/wp/hero-logos/chaos-vray.svg', cls: 'h-8 sm:h-9' },
  corona: { src: '/images/wp/hero-logos/chaos-corona.svg', cls: 'h-8 sm:h-9' },
  veras: { src: '/images/wp/hero-logos/chaos-veras.svg', cls: 'h-8 sm:h-9' },
  'd5-render': { src: '/images/wp/hero-logos/d5-render.svg', cls: 'h-8 sm:h-9' },
  bluebeam: { src: '/images/wp/hero-logos/bluebeam.png', cls: 'h-7 sm:h-8' },
  zwcad: { src: '/images/wp/prod_zwcad.png', cls: 'h-7 sm:h-8' },
  allplan: { src: '/images/wp/prod_allplan.png', cls: 'h-7 sm:h-8' },
};

const FALLBACK_APP_MARKS = {};

function cleanVendorPrefix(vendor, productName) {
  const raw = String(vendor || '').trim();
  if (!raw) return '';
  const first = raw.split('/')[0].trim();
  if (first.toLowerCase() === String(productName || '').trim().toLowerCase()) return '';
  if (/^fine\s+software$/i.test(first)) return 'FINE';
  if (/^catenda$/i.test(first) && /catenda/i.test(productName)) return 'OpenBIM';
  if (/^eptar$/i.test(first) && /eptar/i.test(productName)) return 'Archicad Add-on';
  return first;
}

export default function SoftwareCard({ product, lang }) {
  const customLogo = product.logoImg;
  const officialLogo = PRODUCT_LOGO_MAP[product.slug];
  const appMark = FALLBACK_APP_MARKS[product.slug];
  const vendorLabel = cleanVendorPrefix(product.vendor, product.name);
  const summary = lang === 'vi' ? product.summaryVi : product.summaryEn || product.summaryVi;

  return (
    <div className="group surface-card-light bg-white rounded-2xl p-7 sm:p-8 border border-slate-200/80 shadow-xs hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-950/5 transition-all duration-300 flex flex-col justify-between min-h-[286px]">
      <div className="space-y-5">
        {/* Top-left unframed official software logo / brand mark */}
        <div className="h-12 flex items-center justify-start overflow-hidden">
          {customLogo ? (
            <img
              src={customLogo}
              alt={product.name}
              loading="lazy"
              className="h-10 w-auto max-w-[170px] object-contain object-left dark:brightness-0 dark:invert"
            />
          ) : officialLogo ? (
            <img
              src={officialLogo.src}
              alt={product.name}
              loading="lazy"
              className={`${officialLogo.cls} w-auto max-w-[200px] object-contain object-left dark:brightness-0 dark:invert`}
            />
          ) : appMark ? (
            <div
              className={`w-11 h-11 rounded-xl ${appMark.bg} text-white flex flex-col items-center justify-center leading-none shadow-sm shrink-0`}
            >
              <span className="font-display font-extrabold text-base tracking-tight">{appMark.top}</span>
              <span className="text-[8px] font-bold tracking-wider opacity-90 mt-0.5">{appMark.sub}</span>
            </div>
          ) : (
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0E3B26] to-[#15803D] text-white font-display font-extrabold text-base flex items-center justify-center shadow-sm shrink-0">
              {String(product.name || 'S').slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>

        {/* Two-tone Vendor + Product Heading */}
        <h3 className="font-display text-xl sm:text-[22px] leading-snug tracking-tight">
          {vendorLabel && (
            <span className="card-vendor font-normal text-[#64748B] mr-1.5">{vendorLabel}</span>
          )}
          <span className="card-title font-bold text-[#0F172A]">{product.name}</span>
        </h3>

        {/* Clean Airy Description */}
        <p className="card-desc text-sm sm:text-[15px] text-[#475569] leading-[1.68] line-clamp-4">
          {summary}
        </p>
      </div>

      {/* Bottom-Right Pill Outline CTA */}
      <div className="pt-7 flex justify-end">
        <Link
          to={`/san-pham/${product.slug}`}
          className="group/btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#15803D] text-[#15803D] dark:text-emerald-400 dark:border-emerald-500/60 hover:bg-[#15803D] hover:text-white dark:hover:bg-[#15803D] dark:hover:text-white text-sm font-semibold transition-all duration-200"
        >
          <span>{lang === 'vi' ? 'Tìm hiểu thêm' : 'More information'}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
