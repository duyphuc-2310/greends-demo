import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { PRODUCT_MEDIA_MAP } from '../data/productVisualsMap';
import { UI_TEXT } from '../data/translations';
import { useCms, getMergedProducts } from '../data/cmsStore';

const VENDOR_GROUPS = [
  {
    id: 'graphisoft',
    title: 'GRAPHISOFT',
    subtitleVi: 'Official Partner cao nhất VN',
    subtitleEn: 'Highest Official Partner VN',
    match: (p) => /graphisoft|eptar/i.test(p.vendor || '') || ['archicad', 'bimcloud', 'bimx', 'eptar'].includes(p.slug),
  },
  {
    id: 'chaos',
    title: 'CHAOS',
    subtitleVi: 'Diễn họa 3D & AI Visualization',
    subtitleEn: '3D Rendering & AI Visualization',
    match: (p) => /chaos|evolvelab/i.test(p.vendor || '') || ['enscape', 'v-ray', 'corona', 'veras'].includes(p.slug),
  },
  {
    id: 'nemetschek',
    title: 'NEMETSCHEK',
    subtitleVi: 'BIM QA/QC · Kết cấu · PDF',
    subtitleEn: 'BIM QA/QC · Structural · PDF',
    match: (p) => /nemetschek|solibri|allplan|bluebeam/i.test(p.vendor || '') || ['solibri', 'allplan', 'bluebeam'].includes(p.slug),
  },
  {
    id: 'partners',
    title: 'ZWSOFT · FINE · KHÁC',
    titleEn: 'ZWSOFT · FINE · OTHERS',
    subtitleVi: 'CAD 2D/3D · Địa kỹ thuật · CDE',
    subtitleEn: '2D/3D CAD · Geotech · OpenBIM CDE',
    match: () => true,
  },
];

const SHORT_DESC = {
  archicad: { vi: 'Thiết kế BIM Kiến trúc hàng đầu', en: 'Leading Architectural BIM software' },
  bimcloud: { vi: 'Cộng tác BIM thời gian thực', en: 'Real-time BIM team collaboration' },
  bimx: { vi: 'Trình diễn mô hình 3D & bản vẽ 2D', en: 'Interactive 3D & 2D presentation' },
  eptar: { vi: 'Add-on Cốt thép 3D & Địa hình', en: '3D Rebar & Terrain add-ons' },
  enscape: { vi: 'Render Real-time & Thực tế ảo VR', en: 'Real-time rendering & VR plugin' },
  'v-ray': { vi: 'Render Ray-tracing chuẩn điện ảnh', en: 'Photorealistic ray-tracing engine' },
  corona: { vi: 'Diễn họa Kiến trúc & Nội thất', en: 'Architectural & interior rendering' },
  veras: { vi: 'Tạo phương án diễn họa bằng AI', en: 'AI-powered design visualization' },
  solibri: { vi: 'Kiểm tra xung đột & QA/QC BIM', en: 'BIM model checking & QA/QC' },
  allplan: { vi: 'BIM Kết cấu, Cốt thép & Hạ tầng', en: 'Structural & Civil BIM suite' },
  bluebeam: { vi: 'Đánh dấu, đo bóc & duyệt PDF', en: 'AEC PDF markup & takeoffs' },
  zwcad: { vi: 'CAD 2D/3D tương thích 100% DWG', en: 'Perpetual 100% DWG-native CAD' },
  geo5: { vi: 'Phân tích Địa kỹ thuật & Nền móng', en: 'Geotechnical & foundation suite' },
  catenda: { vi: 'Môi trường dữ liệu chung OpenBIM', en: 'ISO 19650 OpenBIM CDE platform' },
  'd5-render': { vi: 'Diễn họa Real-time tích hợp AI', en: 'Next-gen real-time AI renderer' },
};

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
  const vendorColumns = useMemo(() => {
    const used = new Set();
    return VENDOR_GROUPS.map((grp) => {
      const items = mergedProducts.filter((p) => {
        if (used.has(p.slug)) return false;
        if (grp.match(p)) {
          used.add(p.slug);
          return true;
        }
        return false;
      });
      return { ...grp, items };
    }).filter((col) => col.items.length > 0);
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
          {/* Logo */}
          <Link
            to="/"
            className="logo-surface cta-contact-btn group flex items-center shrink-0 rounded-2xl px-3 py-1.5 bg-white/95 dark:bg-emerald-50/90 border border-emerald-500/15 dark:border-emerald-400/25 shadow-xs hover:shadow-md hover:shadow-emerald-500/20 hover:scale-[1.04] transition-all duration-300"
          >
            <img
              src="/images/wp/greends-logo-main.png"
              alt="Green Dragon Solution — GreenDS"
              className="h-11 sm:h-[52px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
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

        {/* Clean 4-Column Vendor-Based Products Mega Menu */}
        {megaOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white/98 dark:bg-[#081A11]/98 backdrop-blur-xl border-t border-slate-100 dark:border-emerald-500/20 border-b border-slate-200/80 rounded-b-3xl shadow-2xl shadow-slate-900/15 z-40">
            <div className="max-w-7xl mx-auto px-8 pt-7 pb-6">
              <div className="grid grid-cols-4 gap-7">
                {vendorColumns.map((col) => (
                  <div key={col.id} className="space-y-3">
                    <div className="pb-2 border-b border-slate-100 dark:border-emerald-500/15">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                        <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#14532D] dark:text-[#4ADE80]">
                          {lang === 'en' && col.titleEn ? col.titleEn : col.title}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-400 mt-0.5 pl-3.5">
                        {lang === 'vi' ? col.subtitleVi : col.subtitleEn}
                      </div>
                    </div>

                    <div className="space-y-1">
                      {col.items.map((p) => {
                        const logoSrc = p.logo || PRODUCT_MEDIA_MAP[p.slug]?.logo;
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
                            className="group flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-emerald-50/80 dark:hover:bg-emerald-500/15 transition-colors"
                          >
                            <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center p-1.5 shrink-0 overflow-hidden shadow-2xs">
                              {logoSrc ? (
                                <img src={logoSrc} alt={p.name} className="w-full h-full object-contain" />
                              ) : (
                                <span className="font-display font-extrabold text-xs text-[#14532D]">
                                  {p.name.slice(0, 2).toUpperCase()}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-display font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-[#14532D] dark:group-hover:text-[#4ADE80] truncate">
                                  {p.name}
                                </span>
                                {badgeText && (
                                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 text-[#14532D] dark:text-[#4ADE80] text-[10px] font-bold shrink-0">
                                    {badgeText}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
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
                  {vendorColumns.map((col) => (
                    <div key={col.id} className="space-y-1">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#16A34A]">
                        {lang === 'en' && col.titleEn ? col.titleEn : col.title}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {col.items.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/san-pham/${p.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-emerald-950/60 border border-slate-200/80 dark:border-emerald-500/20 text-xs font-bold text-slate-700 dark:text-slate-200"
                          >
                            {p.name}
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
