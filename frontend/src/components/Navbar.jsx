import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { UI_TEXT } from '../data/translations';
import { useCms, getMergedProducts } from '../data/cmsStore';

const USECASE_COLUMNS = [
  {
    id: 'bim-design',
    titleVi: 'BIM THIẾT KẾ',
    titleEn: 'BIM DESIGN',
    subtitleVi: 'Kiến trúc · Kết cấu · Cộng tác',
    subtitleEn: 'Architecture · Structure · Teamwork',
    slugs: ['archicad', 'allplan', 'bimcloud', 'bimx'],
  },
  {
    id: 'render-ai',
    titleVi: 'DIỄN HỌA 3D & AI',
    titleEn: '3D RENDERING & AI',
    subtitleVi: 'Render Real-time & Ray-tracing',
    subtitleEn: 'Real-time & Photorealistic AI',
    slugs: ['enscape', 'v-ray', 'corona', 'd5-render', 'veras'],
  },
  {
    id: 'qaqc-cde',
    titleVi: 'QA/QC & CDE',
    titleEn: 'QA/QC & CDE',
    subtitleVi: 'Kiểm định mô hình · Dữ liệu chung',
    subtitleEn: 'Model Checking · OpenBIM CDE',
    slugs: ['solibri', 'bluebeam', 'catenda'],
  },
  {
    id: 'cad-tech',
    titleVi: 'CAD & KỸ THUẬT',
    titleEn: 'CAD & ENGINEERING',
    subtitleVi: 'CAD 2D/3D · Địa kỹ thuật · Add-on',
    subtitleEn: '2D/3D CAD · Geotech · Add-ons',
    slugs: ['zwcad', 'geo5', 'eptar'],
  },
];

const SHORT_DESC = {
  archicad: { vi: 'Thiết kế BIM Kiến trúc', en: 'Architectural BIM design' },
  allplan: { vi: 'BIM Kết cấu & Hạ tầng', en: 'Structural & civil BIM' },
  bimcloud: { vi: 'Cộng tác BIM thời gian thực', en: 'Real-time BIM collaboration' },
  bimx: { vi: 'Trình diễn 3D & bản vẽ 2D', en: '3D & 2D presentation app' },
  enscape: { vi: 'Render Real-time & VR', en: 'Real-time rendering & VR' },
  'v-ray': { vi: 'Render chuẩn điện ảnh', en: 'Photorealistic ray-tracing' },
  corona: { vi: 'Diễn họa Kiến trúc & Nội thất', en: 'ArchViz & interior render' },
  'd5-render': { vi: 'Render Real-time tích hợp AI', en: 'Real-time AI rendering' },
  veras: { vi: 'Tạo phương án diễn họa AI', en: 'AI design visualization' },
  solibri: { vi: 'Kiểm tra xung đột & QA/QC', en: 'Clash detection & QA/QC' },
  bluebeam: { vi: 'Đo bóc & duyệt bản vẽ PDF', en: 'PDF takeoff & review' },
  catenda: { vi: 'Môi trường dữ liệu OpenBIM', en: 'OpenBIM CDE platform' },
  zwcad: { vi: 'CAD 2D/3D chuẩn DWG', en: '2D/3D DWG-native CAD' },
  geo5: { vi: 'Phân tích Địa kỹ thuật', en: 'Geotechnical engineering' },
  eptar: { vi: 'Add-on Cốt thép & Địa hình', en: 'Rebar & terrain add-ons' },
};

// Uniform 24x24 square brand app-icons (eliminates mismatched photos and oversized/tiny wordmarks)
function ProductMenuIcon({ slug, name }) {
  const s = slug || '';
  switch (s) {
    case 'archicad':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#0086D1" />
          <path d="M12 5.2L6.2 18.2h2.7l1.2-2.9h3.8l1.2 2.9h2.7L12 5.2zm-1 7.8l1-2.5 1 2.5h-2z" fill="#fff" />
        </svg>
      );
    case 'allplan':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#00529B" />
          <path d="M5.5 18L11 6h2l5.5 12h-2.6l-1.1-2.6H9.2L8.1 18H5.5zm4.6-4.8h3.8L12 8.7l-1.9 4.5z" fill="#fff" />
        </svg>
      );
    case 'bimcloud':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#0D9488" />
          <path d="M8.5 16.8h7.6a3.2 3.2 0 0 0 .5-6.36A4.7 4.7 0 0 0 7.5 9.6a3.5 3.5 0 0 0 1 7.2z" fill="#fff" />
        </svg>
      );
    case 'bimx':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#F59E0B" />
          <path d="M6.8 14.8c-1.4 0-2.5-1.1-2.5-2.8s1.1-2.8 2.5-2.8c1.9 0 3.3 2 5.2 2.8 1.9.8 3.3 2.8 5.2 2.8 1.4 0 2.5-1.1 2.5-2.8s-1.1-2.8-2.5-2.8c-1.9 0-3.3 2-5.2 2.8-1.9.8-3.3 2.8-5.2 2.8z" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'enscape':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#F26522" />
          <path d="M12 4.8L18.2 8.4v7.2L12 19.2l-6.2-3.6V8.4L12 4.8z" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12 12l6.2-3.6M12 12v7.2M12 12L5.8 8.4" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'v-ray':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#1D4ED8" />
          <circle cx="12" cy="12" r="6.8" fill="none" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M8.2 8.6L12 16.4l3.8-7.8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'corona':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#EA580C" />
          <circle cx="12" cy="12" r="4.2" fill="#fff" />
          <path d="M12 4.5v2.1M12 17.4v2.1M4.5 12h2.1M17.4 12h2.1M6.7 6.7l1.5 1.5M15.8 15.8l1.5 1.5M17.3 6.7l-1.5 1.5M8.2 15.8l-1.5 1.5" stroke="#FED7AA" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'd5-render':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#0F766E" />
          <text x="12" y="15.8" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800" fontFamily="system-ui, sans-serif">D5</text>
        </svg>
      );
    case 'veras':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#7C3AED" />
          <path d="M12 4.8l1.7 4.7 4.7 1.7-4.7 1.7L12 17.6l-1.7-4.7-4.7-1.7 4.7-1.7L12 4.8z" fill="#fff" />
        </svg>
      );
    case 'solibri':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#1E293B" />
          <path d="M7.2 12.4l3.1 3.2 6.6-6.8" fill="none" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'bluebeam':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#0284C7" />
          <path d="M7.8 6.8h4.8c2 0 3.2 1 3.2 2.6 0 1.1-.6 1.9-1.6 2.2 1.3.3 2.1 1.2 2.1 2.5 0 1.8-1.4 3-3.6 3H7.8V6.8zm2.4 4h2c.8 0 1.3-.4 1.3-1.1s-.5-1-1.3-1h-2v2.1zm0 4.3h2.3c.9 0 1.5-.4 1.5-1.2s-.6-1.2-1.5-1.2h-2.3v2.4z" fill="#fff" />
        </svg>
      );
    case 'catenda':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#047857" />
          <circle cx="8.2" cy="12" r="2.2" fill="#fff" />
          <circle cx="15.8" cy="8.2" r="2" fill="#A7F3D0" />
          <circle cx="15.8" cy="15.8" r="2" fill="#A7F3D0" />
          <path d="M10.1 11.1l3.9-2M10.1 12.9l3.9 2" stroke="#fff" strokeWidth="1.6" />
        </svg>
      );
    case 'zwcad':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#0369A1" />
          <path d="M6.8 7.6h10.4L8.6 16.4h8.6" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'geo5':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#15803D" />
          <path d="M5.5 9.5l6.5-3 6.5 3-6.5 3-6.5-3z" fill="#fff" />
          <path d="M5.5 13l6.5 3 6.5-3M5.5 16.2l6.5 3 6.5-3" fill="none" stroke="#BBF7D0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'eptar':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#14532D" />
          <path d="M6.5 8.5h11M6.5 15.5h11M9 6v12M15 6v12" stroke="#4ADE80" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <span className="w-6 h-6 rounded-md bg-[#14532D] text-white text-[10px] font-extrabold flex items-center justify-center">
          {String(name || 'PM').slice(0, 2).toUpperCase()}
        </span>
      );
  }
}

export default function Navbar({ lang, setLang, theme = 'light', toggleTheme }) {
  const [showPromo, setShowPromo] = useState(true);
  const cms = useCms();
  const promoCms = cms?.promoBanner || null;
  const [megaOpen, setMegaOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProdOpen, setMobileProdOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const suppressHoverUntilRef = useRef(0);
  const { pathname, hash } = useLocation();
  const t = UI_TEXT[lang];

  const mergedProducts = useMemo(() => getMergedProducts(PRODUCTS, cms), [cms]);
  const menuColumns = useMemo(() => {
    const bySlug = new Map(mergedProducts.map((p) => [p.slug, p]));
    const placed = new Set();
    const cols = USECASE_COLUMNS.map((col) => {
      const items = col.slugs
        .map((s) => bySlug.get(s))
        .filter((p) => {
          if (!p) return false;
          placed.add(p.slug);
          return true;
        });
      return { ...col, items };
    });
    // Append any newly created custom products from Admin to the appropriate column
    const extras = mergedProducts.filter((p) => !placed.has(p.slug));
    for (const p of extras) {
      const targetIdx =
        p.group === 'render-ai' ? 1 : p.group === 'geotech' || p.group === 'electrical' ? 3 : 0;
      cols[targetIdx].items.push(p);
    }
    return cols.filter((col) => col.items.length > 0);
  }, [mergedProducts]);

  const closeAllMenus = () => {
    suppressHoverUntilRef.current = Date.now() + 450;
    setMegaOpen(false);
    setServiceOpen(false);
    setAboutOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    closeAllMenus();
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bannerEnabled = showPromo && !scrolled && (promoCms ? promoCms.enabled !== false : true);
  const bannerBadge = promoCms ? (lang === 'vi' ? promoCms.badgeVi : promoCms.badgeEn) : t.promoBadge;
  const bannerText = promoCms ? (lang === 'vi' ? promoCms.textVi : promoCms.textEn) : t.promoText;
  const bannerCta = promoCms ? (lang === 'vi' ? promoCms.ctaVi : promoCms.ctaEn) : t.promoCta;
  const bannerLink = promoCms?.link || '/bao-gia?product=archicad';

  return (
    <>
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top Promo Bar */}
      {bannerEnabled && (
        <div className="bg-[#14532D] text-white text-xs sm:text-sm py-2 px-4 relative">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 pr-6 text-center">
            <span className="bg-white/20 px-2 py-0.5 rounded text-[11px] font-bold tracking-wide shrink-0">
              {bannerBadge}
            </span>
            <Link to={bannerLink} className="hover:underline font-medium truncate">
              {bannerText} <span className="font-bold ml-1">{bannerCta}</span>
            </Link>
          </div>
          <button
            onClick={() => setShowPromo(false)}
            aria-label="Đóng thông báo"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Full-width Backdrop Navbar on scroll (prevents peeking content at edges) */}
      <div
        className={`transition-all duration-300 relative ${
          scrolled
            ? 'w-full bg-[#FAF9F6]/90 dark:bg-[#07140e]/90 backdrop-blur-xl border-b border-slate-200/70 dark:border-emerald-500/20 shadow-md shadow-slate-900/10'
            : 'bg-[#FAF9F6]/80 dark:bg-[#07140e]/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-emerald-500/15'
        }`}
        onMouseLeave={() => {
          setMegaOpen(false);
          setServiceOpen(false);
          setAboutOpen(false);
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-4">
          {/* Logo (Unboxed for strict brand guidelines) */}
          <Link
            to="/"
            className="group flex items-center shrink-0 py-1 transition-transform duration-300 hover:scale-[1.03]"
          >
            <img
              src="/images/wp/greends-logo-main.png"
              alt="Green Dragon Solution — GreenDS"
              className="h-11 sm:h-[50px] w-auto object-contain dark:brightness-0 dark:invert transition-transform duration-300"
            />
          </Link>

          {/* Desktop Navigation (4 clean items) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <div
              className="py-5"
              onMouseEnter={() => {
                if (Date.now() < suppressHoverUntilRef.current) return;
                setMegaOpen(true);
                setServiceOpen(false);
                setAboutOpen(false);
              }}
            >
              <Link
                to="/san-pham"
                className={`flex items-center gap-1 transition-colors ${
                  megaOpen ? 'text-[#16A34A]' : 'hover:text-[#16A34A]'
                }`}
              >
                {t.navProducts} <ChevronDown className="w-4 h-4" />
              </Link>
            </div>

            <div
              className="relative py-5"
              onMouseEnter={() => {
                if (Date.now() < suppressHoverUntilRef.current) return;
                setServiceOpen(true);
                setMegaOpen(false);
                setAboutOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => setServiceOpen((v) => !v)}
                className="flex items-center gap-1 hover:text-[#16A34A] transition-colors cursor-pointer"
              >
                {t.navServices} <ChevronDown className="w-4 h-4" />
              </button>
              {serviceOpen && (
                <div className="absolute top-full left-0 w-80 bg-white dark:bg-[#0A1F14] border border-green-100 dark:border-emerald-500/25 rounded-2xl shadow-xl p-2 z-50">
                  <Link
                    to="/dich-vu/dao-tao"
                    onClick={closeAllMenus}
                    className="block rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-[#14532D] dark:hover:text-emerald-300"
                  >
                    <div className="font-bold text-sm whitespace-nowrap">{lang === 'vi' ? 'Đào tạo BIM / Archicad' : 'BIM / Archicad Training'}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang === 'vi' ? 'Cá nhân & Doanh nghiệp' : 'Corporate & Individual'}</div>
                  </Link>
                  <Link
                    to="/dich-vu/gia-cong-ban-ve"
                    onClick={closeAllMenus}
                    className="block rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-[#14532D] dark:hover:text-emerald-300"
                  >
                    <div className="font-bold text-sm whitespace-nowrap">{lang === 'vi' ? 'Gia công bản vẽ (Shop Drawing)' : 'Shop Drawing Outsourcing'}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang === 'vi' ? 'Tiêu chuẩn Nhật Bản & Châu Âu' : 'Japan & EU Standards (LOD 200-450)'}</div>
                  </Link>
                  <Link
                    to="/dich-vu/tu-van-trien-khai"
                    onClick={closeAllMenus}
                    className="block rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-[#14532D] dark:hover:text-emerald-300"
                  >
                    <div className="font-bold text-sm whitespace-nowrap">{lang === 'vi' ? 'Tư vấn triển khai BIM' : 'BIM Implementation'}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang === 'vi' ? 'Chuẩn hóa quy trình & BIMcloud' : 'Workflow, Templates & BIMcloud'}</div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/tin-tuc"
              onMouseEnter={() => {
                setMegaOpen(false);
                setServiceOpen(false);
                setAboutOpen(false);
              }}
              className="hover:text-[#16A34A] transition-colors py-5"
            >
              {t.navNews}
            </Link>

            <div
              className="relative py-5"
              onMouseEnter={() => {
                if (Date.now() < suppressHoverUntilRef.current) return;
                setAboutOpen(true);
                setMegaOpen(false);
                setServiceOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => setAboutOpen((v) => !v)}
                className="flex items-center gap-1 hover:text-[#16A34A] transition-colors cursor-pointer"
              >
                {t.navAbout} <ChevronDown className="w-4 h-4" />
              </button>
              {aboutOpen && (
                <div className="absolute top-full left-0 w-72 bg-white dark:bg-[#0A1F14] border border-green-100 dark:border-emerald-500/25 rounded-2xl shadow-xl p-2 z-50">
                  <Link to="/ve-greends" onClick={closeAllMenus} className="block rounded-xl px-4 py-2.5 text-slate-800 dark:text-slate-100 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-[#14532D] dark:hover:text-emerald-300">
                    <div className="text-sm font-bold">{lang === 'vi' ? 'Giới thiệu GreenDS' : 'About GreenDS'}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang === 'vi' ? 'Hồ sơ năng lực & Đối tác Graphisoft' : 'Profile & Official Graphisoft Partner'}</div>
                  </Link>
                  <Link to="/cuoc-thi-bim" onClick={closeAllMenus} className="block rounded-xl px-4 py-2.5 text-slate-800 dark:text-slate-100 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-[#14532D] dark:hover:text-emerald-300">
                    <div className="text-sm font-bold">{lang === 'vi' ? 'Cuộc thi Archicad BIM' : 'BIM Competition'}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang === 'vi' ? 'Sân chơi sinh viên kiến trúc thường niên' : 'Annual national architectural BIM contest'}</div>
                  </Link>
                  <Link to="/ve-greends#faq" onClick={closeAllMenus} className="block rounded-xl px-4 py-2.5 text-slate-800 dark:text-slate-100 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-[#14532D] dark:hover:text-emerald-300">
                    <div className="text-sm font-bold">FAQ</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang === 'vi' ? 'Giải đáp bản quyền, VAT & Hỗ trợ' : 'Licensing, VAT & Support questions'}</div>
                  </Link>
                  <Link to="/bao-gia" onClick={closeAllMenus} className="block rounded-xl px-4 py-2.5 text-slate-800 dark:text-slate-100 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-[#14532D] dark:hover:text-emerald-300">
                    <div className="text-sm font-bold">{lang === 'vi' ? 'Liên hệ & Văn phòng' : 'Contact & Offices'}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang === 'vi' ? 'TP.HCM & Đà Nẵng · Hotline 0903 877 966' : 'HCMC & Da Nang · Hotline +84 903 877 966'}</div>
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            {toggleTheme && (
              <button
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? (lang === 'vi' ? 'Chuyển giao diện Sáng' : 'Switch to Light Mode') : (lang === 'vi' ? 'Chuyển giao diện Tối' : 'Switch to Dark Mode')}
                title={theme === 'dark' ? (lang === 'vi' ? 'Giao diện Sáng' : 'Light Mode') : (lang === 'vi' ? 'Giao diện Tối' : 'Dark Mode')}
                className="p-2 rounded-lg text-slate-600 dark:text-amber-300 hover:text-[#14532D] dark:hover:text-amber-200 hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            <button
              onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#14532D] dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/10 cursor-pointer"
            >
              {lang === 'vi' ? 'VI | EN' : 'EN | VI'}
            </button>
            <Link
              to="/bao-gia"
              className="cta-contact-btn group inline-flex items-center gap-2.5 pl-5 pr-2.5 py-2 rounded-2xl bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] text-white font-display text-base font-extrabold tracking-wide shadow-md shadow-emerald-700/25 hover:shadow-lg hover:shadow-emerald-500/40"
            >
              <span>{t.btnQuote}</span>
              <span className="w-7 h-7 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center group-hover:bg-white group-hover:text-[#14532D] transition-colors">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center gap-2">
            {toggleTheme && (
              <button
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                className="p-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 text-slate-700 dark:text-amber-300"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 text-slate-700 dark:text-slate-200"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* 4-Column Use-Case Products Mega Menu (Uniform 36x36 square app icons + crisp 2-line horizontal items) */}
        {megaOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white/98 dark:bg-[#081A11]/98 backdrop-blur-xl border-t border-slate-100 dark:border-emerald-500/20 border-b border-slate-200/80 rounded-b-3xl shadow-2xl shadow-slate-900/15 z-40">
            <div className="max-w-7xl mx-auto px-8 pt-7 pb-6">
              <div className="grid grid-cols-4 gap-7">
                {menuColumns.map((col) => (
                  <div key={col.id} className="space-y-2.5">
                    <div className="pb-2 border-b border-slate-100 dark:border-emerald-500/15">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                        <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#14532D] dark:text-[#4ADE80]">
                          {lang === 'vi' ? col.titleVi : col.titleEn}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 pl-3.5">
                        {lang === 'vi' ? col.subtitleVi : col.subtitleEn}
                      </div>
                    </div>

                    <div className="space-y-1">
                      {col.items.map((p) => {
                        const shortDesc = SHORT_DESC[p.slug]
                          ? lang === 'vi'
                            ? SHORT_DESC[p.slug].vi
                            : SHORT_DESC[p.slug].en
                          : lang === 'vi'
                          ? p.taglineVi
                          : p.taglineEn;
                        const badgeText = lang === 'vi' ? p.badgeVi : p.badgeEn;
                        return (
                          <Link
                            key={p.slug}
                            to={`/san-pham/${p.slug}`}
                            onClick={closeAllMenus}
                            className="group flex items-center gap-3 p-2.5 -mx-2 rounded-xl hover:bg-emerald-50/70 dark:hover:bg-emerald-500/15 transition"
                          >
                            <div className="w-9 h-9 rounded-lg border border-slate-100 dark:border-emerald-500/20 bg-slate-50 dark:bg-[#0E261A] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                              <ProductMenuIcon slug={p.slug} name={p.name} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 group-hover:text-[#14532D] dark:group-hover:text-[#4ADE80] truncate">
                                  {p.name}
                                </span>
                                {badgeText && (
                                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 text-[#14532D] dark:text-[#4ADE80] text-[10px] font-bold shrink-0">
                                    {badgeText}
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                                {shortDesc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Clean Compact Bottom Bar */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-emerald-500/15 flex items-center justify-between gap-4">
                <Link
                  to="/san-pham"
                  onClick={closeAllMenus}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#14532D] dark:text-[#4ADE80] hover:text-[#16A34A] transition-colors"
                >
                  <span>
                    {lang === 'vi'
                      ? `Xem tất cả ${mergedProducts.length} phần mềm bản quyền`
                      : `Explore all ${mergedProducts.length} licensed products`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="flex items-center gap-3 text-xs font-bold">
                  <Link
                    to="/dung-thu"
                    onClick={closeAllMenus}
                    className="px-3.5 py-1.5 rounded-full border border-slate-300 dark:border-emerald-500/30 text-slate-700 dark:text-slate-200 hover:border-[#14532D] hover:text-[#14532D] dark:hover:text-[#4ADE80] transition-colors"
                  >
                    {lang === 'vi' ? 'Đăng ký Dùng thử' : 'Free Trial'}
                  </Link>
                  <Link
                    to="/bao-gia"
                    onClick={closeAllMenus}
                    className="px-4 py-1.5 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white transition-colors"
                  >
                    {lang === 'vi' ? 'Nhận Báo giá →' : 'Request Quote →'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white dark:bg-[#0A1F14] border-t border-slate-200 dark:border-emerald-500/20 px-4 py-4 space-y-2 max-h-[calc(100vh-74px)] overflow-y-auto">
            <div>
              <button
                type="button"
                onClick={() => setMobileProdOpen((v) => !v)}
                className="w-full flex items-center justify-between py-2 font-bold text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                <span>{t.navProducts} ({mergedProducts.length})</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileProdOpen ? 'rotate-180 text-[#16A34A]' : ''}`} />
              </button>
              {mobileProdOpen && (
                <div className="pl-3 border-l-2 border-emerald-500/30 space-y-3 py-1.5 mb-1">
                  {menuColumns.map((col) => (
                    <div key={col.id} className="space-y-1.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#16A34A]">
                        {lang === 'vi' ? col.titleVi : col.titleEn}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {col.items.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/san-pham/${p.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-emerald-950/60 border border-slate-200/80 dark:border-emerald-500/20 text-xs font-bold text-slate-700 dark:text-slate-200"
                          >
                            <ProductMenuIcon slug={p.slug} name={p.name} />
                            <span>{p.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Link
                    to="/san-pham"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] dark:text-[#4ADE80] pt-1"
                  >
                    {lang === 'vi' ? 'Xem tất cả sản phẩm →' : 'View all products →'}
                  </Link>
                </div>
              )}
            </div>
            <div className="pl-3 border-l-2 border-emerald-500/30 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A] pt-1">{t.navServices}</div>
              <Link to="/dich-vu/dao-tao" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{lang === 'vi' ? 'Đào tạo BIM / Archicad' : 'BIM / Archicad Training'}</Link>
              <Link to="/dich-vu/gia-cong-ban-ve" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{lang === 'vi' ? 'Gia công bản vẽ (Shop Drawing)' : 'Shop Drawing Outsourcing'}</Link>
              <Link to="/dich-vu/tu-van-trien-khai" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{lang === 'vi' ? 'Tư vấn triển khai BIM' : 'BIM Consulting'}</Link>
            </div>
            <Link to="/tin-tuc" onClick={() => setMobileOpen(false)} className="block py-2 font-bold text-slate-800 dark:text-slate-100">{t.navNews}</Link>
            <Link to="/cuoc-thi-bim" onClick={() => setMobileOpen(false)} className="block py-2 font-bold text-slate-800 dark:text-slate-100">{lang === 'vi' ? 'Cuộc thi Archicad BIM' : 'Archicad BIM Competition'}</Link>
            <Link to="/ve-greends" onClick={() => setMobileOpen(false)} className="block py-2 font-bold text-slate-800 dark:text-slate-100">{t.navAbout}</Link>
            <Link to="/ve-greends#faq" onClick={() => setMobileOpen(false)} className="block py-2 font-bold text-slate-800 dark:text-slate-100">FAQ</Link>
            <div className="pt-2">
              <Link to="/bao-gia" onClick={() => setMobileOpen(false)} className="cta-contact-btn block w-full text-center py-3 rounded-xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white font-display font-extrabold text-base tracking-wide shadow-md">{t.btnQuote}</Link>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
                className="py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#14532D] dark:text-emerald-300 font-bold text-xs cursor-pointer"
              >
                {lang === 'vi' ? '🌐 English (EN)' : '🌐 Tiếng Việt (VI)'}
              </button>
              {toggleTheme && (
                <button
                  onClick={toggleTheme}
                  className="py-2.5 rounded-lg bg-slate-100 dark:bg-emerald-950/60 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
    <div className={showPromo && (promoCms ? promoCms.enabled !== false : true) ? 'h-[108px]' : 'h-[74px]'} aria-hidden="true" />
    </>
  );
}
