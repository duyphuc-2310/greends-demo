import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight, Sun, Moon, Search } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { UI_TEXT } from '../data/translations';
import { useCms, getMergedProducts } from '../data/cmsStore';
import GlobalSearchOverlay from './GlobalSearchOverlay';

const VENDOR_DIRECTORY = [
  { label: 'Graphisoft', to: '/san-pham?vendor=Graphisoft#products' },
  { label: 'Chaos', to: '/san-pham?vendor=Chaos#products' },
  { label: 'Nemetschek', to: '/san-pham?vendor=Nemetschek#products' },
  { label: 'ZWSOFT', to: '/san-pham?vendor=ZWSOFT#products' },
  { label: 'FINE', to: '/san-pham?vendor=FINE#products' },
  { label: 'Catenda', to: '/san-pham?vendor=Catenda#products' },
  { label: 'Dimension 5', to: '/san-pham?vendor=Dimension+5#products' },
  { label: 'EPTAR', to: '/san-pham?vendor=EPTAR#products' },
];

const PRODUCT_COLUMNS = [
  {
    id: 'graphisoft',
    titleVi: 'GRAPHISOFT',
    titleEn: 'GRAPHISOFT',
    items: [
      { slug: 'archicad', tagVi: 'Chủ lực', tagEn: 'Flagship' },
      { slug: 'bimcloud' },
      { slug: 'bimx' },
    ],
  },
  {
    id: 'chaos',
    titleVi: 'CHAOS',
    titleEn: 'CHAOS',
    items: [
      { slug: 'enscape', tagVi: 'Phổ biến', tagEn: 'Popular' },
      { slug: 'v-ray' },
      { slug: 'corona' },
      { slug: 'veras', tagVi: 'Mới', tagEn: 'New' },
    ],
  },
  {
    id: 'nemetschek',
    titleVi: 'NEMETSCHEK',
    titleEn: 'NEMETSCHEK',
    items: [
      { slug: 'solibri' },
      { slug: 'allplan' },
      { slug: 'bluebeam' },
    ],
  },
  {
    id: 'cad-others',
    titleVi: 'CAD & KHÁC',
    titleEn: 'CAD & OTHERS',
    items: [
      { slug: 'zwcad' },
      { slug: 'geo5' },
      { slug: 'catenda' },
      { slug: 'd5-render' },
      { slug: 'eptar' },
    ],
  },
];

export default function Navbar({ lang, setLang, theme = 'light', toggleTheme }) {
  const [showPromo, setShowPromo] = useState(true);
  const cms = useCms();
  const promoCms = cms?.promoBanner || null;
  const [megaOpen, setMegaOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProdOpen, setMobileProdOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const suppressHoverUntilRef = useRef(0);
  const { pathname, hash } = useLocation();
  const t = UI_TEXT[lang];

  const mergedProducts = useMemo(() => getMergedProducts(PRODUCTS, cms), [cms]);
  const menuColumns = useMemo(() => {
    const bySlug = new Map(mergedProducts.map((p) => [p.slug, p]));
    const placed = new Set();
    const cols = PRODUCT_COLUMNS.map((col) => {
      const items = col.items
        .map((cfg) => {
          const prod = bySlug.get(cfg.slug);
          if (!prod) return null;
          placed.add(prod.slug);
          return { ...prod, menuTagVi: cfg.tagVi || '', menuTagEn: cfg.tagEn || '' };
        })
        .filter(Boolean);
      return { ...col, items };
    });
    // Include any custom products added via Admin into Column 5
    const extras = mergedProducts.filter((p) => !placed.has(p.slug));
    for (const p of extras) {
      cols[3].items.push({ ...p, menuTagVi: p.badgeVi || '', menuTagEn: p.badgeEn || '' });
    }
    return cols;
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

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMegaOpen(false);
        setServiceOpen(false);
        setAboutOpen(false);
        setMobileOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const bannerEnabled = showPromo && !scrolled && (promoCms ? promoCms.enabled !== false : true);
  const bannerBadge = promoCms ? (lang === 'vi' ? promoCms.badgeVi : promoCms.badgeEn) : t.promoBadge;
  const bannerText = promoCms ? (lang === 'vi' ? promoCms.textVi : promoCms.textEn) : t.promoText;
  const bannerCta = promoCms ? (lang === 'vi' ? promoCms.ctaVi : promoCms.ctaEn) : t.promoCta;
  const bannerLink = promoCms?.link || '/bao-gia?product=archicad';

  const isProductsActive = pathname.startsWith('/san-pham');
  const isServicesActive = pathname.startsWith('/dich-vu');
  const isNewsActive = pathname.startsWith('/tin-tuc');
  const isAboutActive = pathname === '/ve-greends' || pathname === '/cuoc-thi-bim' || pathname === '/archicad-bim-competition';

  return (
    <>
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top Promo Bar */}
      {bannerEnabled && (
        <div className="bg-gradient-to-r from-[#0E3B26] to-[#14532D] text-white text-xs sm:text-sm py-2 px-4 relative">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 pr-6 text-center">
            <span className="bg-white/15 px-2 py-0.5 rounded text-[11px] font-bold tracking-wide shrink-0">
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

      {/* Clean White Header Surface with Crisp Slate Border */}
      <div
        className={`transition-all duration-300 relative ${
          scrolled
            ? 'w-full bg-white/95 dark:bg-[#07140e]/95 backdrop-blur-xl border-b border-slate-200 dark:border-emerald-500/20 shadow-sm shadow-slate-900/5'
            : 'bg-white dark:bg-[#07140e] border-b border-slate-200 dark:border-emerald-500/15'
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

          {/* Desktop Navigation (4 clean items with clear #15803D active indicator) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <div
              className="relative py-5"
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
                  megaOpen || isProductsActive ? 'text-[#15803D] dark:text-emerald-400' : 'hover:text-[#15803D] dark:hover:text-emerald-400'
                }`}
              >
                {t.navProducts} <ChevronDown className="w-4 h-4" />
              </Link>
              {isProductsActive && <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#15803D] dark:bg-emerald-400" />}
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
                className={`flex items-center gap-1 transition-colors cursor-pointer ${
                  serviceOpen || isServicesActive ? 'text-[#15803D] dark:text-emerald-400' : 'hover:text-[#15803D] dark:hover:text-emerald-400'
                }`}
              >
                {t.navServices} <ChevronDown className="w-4 h-4" />
              </button>
              {isServicesActive && <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#15803D] dark:bg-emerald-400" />}
              {serviceOpen && (
                <div className="absolute top-full left-0 w-80 bg-white dark:bg-[#0A1F14] border border-slate-200 dark:border-emerald-500/25 rounded-xl shadow-lg shadow-slate-900/10 p-2 z-50 space-y-0.5">
                  {[
                    {
                      to: '/dich-vu/tu-van-trien-khai',
                      titleVi: 'Tư vấn & Triển khai BIM (OpenBIM)',
                      titleEn: 'BIM Implementation (OpenBIM)',
                      subVi: 'Chuẩn hóa quy trình, Template & BIMcloud',
                      subEn: 'Workflow standardization, Templates & BIMcloud',
                    },
                    {
                      to: '/dich-vu/dao-tao',
                      titleVi: 'Đào tạo Doanh nghiệp & Cá nhân',
                      titleEn: 'Corporate & Individual Training',
                      subVi: 'Đào tạo Archicad & BIM chuẩn Graphisoft',
                      subEn: 'Graphisoft-aligned Archicad & BIM courses',
                    },
                    {
                      to: '/dich-vu/gia-cong-ban-ve',
                      titleVi: 'Gia công Bản vẽ & Hỗ trợ Kỹ thuật',
                      titleEn: 'Shop Drawing & Technical Services',
                      subVi: 'Mô hình LOD 200–450 chuẩn Nhật & Âu',
                      subEn: 'Japan & EU standards (LOD 200–450)',
                    },
                  ].map((item) => {
                    const activeItem = pathname === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeAllMenus}
                        className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                          activeItem
                            ? 'bg-[#F4F7F5] dark:bg-emerald-500/15 text-[#15803D] dark:text-emerald-400'
                            : 'text-[#0F172A] dark:text-slate-100 hover:bg-[#F4F7F5] dark:hover:bg-emerald-500/15 hover:text-[#15803D] dark:hover:text-emerald-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-semibold text-sm">
                          {activeItem && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] dark:bg-emerald-400 shrink-0" />}
                          <span>{lang === 'vi' ? item.titleVi : item.titleEn}</span>
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                          {lang === 'vi' ? item.subVi : item.subEn}
                        </div>
                      </Link>
                    );
                  })}
                  <div className="pt-1.5 mt-1 border-t border-slate-100 dark:border-emerald-500/15">
                    <Link
                      to="/dich-vu"
                      onClick={closeAllMenus}
                      className={`flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                        pathname === '/dich-vu'
                          ? 'bg-[#E8F5EC] dark:bg-emerald-500/20 text-[#15803D] dark:text-emerald-300'
                          : 'text-[#15803D] dark:text-emerald-400 hover:bg-[#F4F7F5] dark:hover:bg-emerald-500/15'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {pathname === '/dich-vu' && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] dark:bg-emerald-400" />}
                        {lang === 'vi' ? 'Tổng quan tất cả Dịch vụ' : 'All Services Overview'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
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
              className={`relative transition-colors py-5 ${
                isNewsActive ? 'text-[#15803D] dark:text-emerald-400' : 'hover:text-[#15803D] dark:hover:text-emerald-400'
              }`}
            >
              {t.navNews}
              {isNewsActive && <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#15803D] dark:bg-emerald-400" />}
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
                className={`flex items-center gap-1 transition-colors cursor-pointer ${
                  aboutOpen || isAboutActive ? 'text-[#15803D] dark:text-emerald-400' : 'hover:text-[#15803D] dark:hover:text-emerald-400'
                }`}
              >
                {t.navAbout} <ChevronDown className="w-4 h-4" />
              </button>
              {isAboutActive && <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#15803D] dark:bg-emerald-400" />}
              {aboutOpen && (
                <div className="absolute top-full left-0 w-80 bg-white dark:bg-[#0A1F14] border border-slate-200 dark:border-emerald-500/25 rounded-xl shadow-lg p-2 z-50 space-y-0.5">
                  {[
                    {
                      to: '/ve-greends',
                      active: pathname === '/ve-greends' && !hash,
                      titleVi: 'Câu chuyện & Sứ mệnh GreenDS',
                      titleEn: 'Our Story & Mission',
                      subVi: 'Hồ sơ năng lực & hành trình từ 2015',
                      subEn: 'Company profile & journey since 2015',
                    },
                    {
                      to: '/ve-greends#doi-ngu',
                      active: pathname === '/ve-greends' && hash === '#doi-ngu',
                      titleVi: 'Đội ngũ Chuyên gia',
                      titleEn: 'Our Team & Specialists',
                      subVi: 'Kỹ sư BIM, giảng viên & tư vấn thực chiến',
                      subEn: 'BIM engineers, trainers & consultants',
                    },
                    {
                      to: '/ve-greends#doi-tac',
                      active: pathname === '/ve-greends' && hash === '#doi-tac',
                      titleVi: 'Đối tác & Khách hàng',
                      titleEn: 'Partners & Clients',
                      subVi: 'Hãng phần mềm chính hãng & doanh nghiệp tin dùng',
                      subEn: 'Official software vendors & enterprise clients',
                    },
                    {
                      to: '/cuoc-thi-bim',
                      active: pathname.startsWith('/cuoc-thi-bim') || pathname.startsWith('/archicad-bim-competition'),
                      titleVi: 'Cuộc thi Archicad BIM Competition',
                      titleEn: 'Archicad BIM Competition',
                      subVi: 'Sân chơi sinh viên kiến trúc thường niên',
                      subEn: 'Annual national architectural BIM contest',
                    },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeAllMenus}
                      className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                        item.active
                          ? 'bg-[#F4F7F5] dark:bg-emerald-500/15 text-[#15803D] dark:text-emerald-400'
                          : 'text-[#0F172A] dark:text-slate-100 hover:bg-[#F4F7F5] dark:hover:bg-emerald-500/15 hover:text-[#15803D] dark:hover:text-emerald-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        {item.active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] dark:bg-emerald-400 shrink-0" />
                        )}
                        <span>{lang === 'vi' ? item.titleVi : item.titleEn}</span>
                      </div>
                      <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                        {lang === 'vi' ? item.subVi : item.subEn}
                      </div>
                    </Link>
                  ))}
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
              type="button"
              onClick={() => {
                closeAllMenus();
                setSearchOpen(true);
              }}
              aria-label={lang === 'vi' ? 'Tìm kiếm (Ctrl+K)' : 'Search (Ctrl+K)'}
              title={lang === 'vi' ? 'Tìm kiếm toàn trang (Ctrl+K)' : 'Search site (Ctrl+K)'}
              className="w-9 h-9 rounded-full border border-slate-200 dark:border-emerald-500/25 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-[#15803D] hover:text-[#15803D] dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#14532D] dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/10 cursor-pointer"
            >
              {lang === 'vi' ? 'VI | EN' : 'EN | VI'}
            </button>
            <Link
              to="/lien-he"
              className="cta-contact-btn group inline-flex items-center gap-2.5 pl-5 pr-2.5 py-2 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white font-display text-sm sm:text-base font-bold tracking-wide shadow-sm shadow-emerald-950/15"
            >
              <span>{t.btnQuote}</span>
              <span className="w-7 h-7 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center group-hover:bg-white group-hover:text-[#14532D] transition-colors">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                closeAllMenus();
                setSearchOpen(true);
              }}
              aria-label={lang === 'vi' ? 'Tìm kiếm' : 'Search'}
              className="w-9 h-9 rounded-full border border-slate-200 dark:border-emerald-500/25 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-[#15803D] hover:text-[#15803D]"
            >
              <Search className="w-4 h-4" />
            </button>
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

        {/* Minimalist VietCAD-Style 5-Column Text-Only Products Mega Menu */}
        {megaOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white dark:bg-[#081A11] border-t border-slate-100 dark:border-emerald-500/20 border-b border-slate-200/80 shadow-2xl shadow-slate-900/10 z-40">
            <div className="max-w-7xl mx-auto px-8 pb-6">
              <div className="grid grid-cols-5 gap-8 py-8">
                {/* Col 1: THEO HANG */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-4">
                    {lang === 'vi' ? 'THEO HÃNG' : 'BY VENDOR'}
                  </div>
                  <ul className="space-y-3">
                    {VENDOR_DIRECTORY.map((v) => (
                      <li key={v.label}>
                        <Link
                          to={v.to}
                          onClick={closeAllMenus}
                          className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition"
                        >
                          {v.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cols 2–5: Software Groups */}
                {menuColumns.map((col) => (
                  <div key={col.id}>
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-4">
                      {lang === 'vi' ? col.titleVi : col.titleEn}
                    </div>
                    <ul className="space-y-3">
                      {col.items.map((p) => {
                        const tag = lang === 'vi' ? p.menuTagVi : p.menuTagEn;
                        return (
                          <li key={p.slug}>
                            <Link
                              to={`/san-pham/${p.slug}`}
                              onClick={closeAllMenus}
                              className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition"
                            >
                              <span>{p.name}</span>
                              {tag && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                                  {tag}
                                </span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Clean Footer Bar */}
              <div className="border-t border-slate-100 dark:border-emerald-500/15 pt-4 flex items-center justify-between gap-4">
                <Link
                  to="/san-pham"
                  onClick={closeAllMenus}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition"
                >
                  <span>
                    {lang === 'vi'
                      ? `Khám phá tất cả ${mergedProducts.length} phần mềm`
                      : `Explore all ${mergedProducts.length} software products`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="flex items-center gap-3 text-xs font-bold">
                  <Link
                    to="/dung-thu"
                    onClick={closeAllMenus}
                    className="px-4 py-2 rounded-full border border-slate-300 dark:border-emerald-500/30 text-slate-700 dark:text-slate-200 hover:border-emerald-700 hover:text-emerald-700 dark:hover:text-emerald-400 transition"
                  >
                    {lang === 'vi' ? 'Đăng ký Dùng thử' : 'Free Trial'}
                  </Link>
                  <Link
                    to="/bao-gia"
                    onClick={closeAllMenus}
                    className="px-4 py-2 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white transition"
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
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        {lang === 'vi' ? col.titleVi : col.titleEn}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {col.items.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/san-pham/${p.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-emerald-950/60 border border-slate-200/80 dark:border-emerald-500/20 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-emerald-700"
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
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 pt-1"
                  >
                    {lang === 'vi' ? `Khám phá tất cả ${mergedProducts.length} phần mềm →` : `Explore all ${mergedProducts.length} products →`}
                  </Link>
                </div>
              )}
            </div>
            <div className="pl-3 border-l-2 border-emerald-500/30 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#15803D] pt-1">{t.navServices}</div>
              <Link to="/dich-vu/tu-van-trien-khai" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-sm font-semibold ${pathname === '/dich-vu/tu-van-trien-khai' ? 'text-[#15803D]' : 'text-slate-700 dark:text-slate-200'}`}>{pathname === '/dich-vu/tu-van-trien-khai' && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />}{lang === 'vi' ? 'Tư vấn & Triển khai BIM (OpenBIM)' : 'BIM Implementation (OpenBIM)'}</Link>
              <Link to="/dich-vu/dao-tao" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-sm font-semibold ${pathname === '/dich-vu/dao-tao' ? 'text-[#15803D]' : 'text-slate-700 dark:text-slate-200'}`}>{pathname === '/dich-vu/dao-tao' && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />}{lang === 'vi' ? 'Đào tạo Doanh nghiệp & Cá nhân' : 'Corporate & Individual Training'}</Link>
              <Link to="/dich-vu/gia-cong-ban-ve" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-sm font-semibold ${pathname === '/dich-vu/gia-cong-ban-ve' ? 'text-[#15803D]' : 'text-slate-700 dark:text-slate-200'}`}>{pathname === '/dich-vu/gia-cong-ban-ve' && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />}{lang === 'vi' ? 'Gia công Bản vẽ & Hỗ trợ Kỹ thuật' : 'Shop Drawing & Technical Services'}</Link>
              <Link to="/dich-vu" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-xs font-bold ${pathname === '/dich-vu' ? 'text-[#15803D]' : 'text-[#15803D]/90'}`}>{lang === 'vi' ? 'Tổng quan tất cả Dịch vụ →' : 'All Services Overview →'}</Link>
            </div>
            <Link to="/tin-tuc" onClick={() => setMobileOpen(false)} className="block py-2 font-bold text-slate-800 dark:text-slate-100">{t.navNews}</Link>
            <div className="pl-3 border-l-2 border-emerald-500/30 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#15803D] pt-1">{t.navAbout}</div>
              <Link to="/ve-greends" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-sm font-semibold ${pathname === '/ve-greends' && !hash ? 'text-[#15803D]' : 'text-slate-700 dark:text-slate-200'}`}>{pathname === '/ve-greends' && !hash && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />}{lang === 'vi' ? 'Câu chuyện & Sứ mệnh GreenDS' : 'Our Story & Mission'}</Link>
              <Link to="/ve-greends#doi-ngu" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-sm font-semibold ${pathname === '/ve-greends' && hash === '#doi-ngu' ? 'text-[#15803D]' : 'text-slate-700 dark:text-slate-200'}`}>{pathname === '/ve-greends' && hash === '#doi-ngu' && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />}{lang === 'vi' ? 'Đội ngũ Chuyên gia' : 'Our Team & Specialists'}</Link>
              <Link to="/ve-greends#doi-tac" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-sm font-semibold ${pathname === '/ve-greends' && hash === '#doi-tac' ? 'text-[#15803D]' : 'text-slate-700 dark:text-slate-200'}`}>{pathname === '/ve-greends' && hash === '#doi-tac' && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />}{lang === 'vi' ? 'Đối tác & Khách hàng' : 'Partners & Clients'}</Link>
              <Link to="/cuoc-thi-bim" onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 py-1.5 text-sm font-semibold ${pathname.startsWith('/cuoc-thi-bim') || pathname.startsWith('/archicad-bim-competition') ? 'text-[#15803D]' : 'text-slate-700 dark:text-slate-200'}`}>{(pathname.startsWith('/cuoc-thi-bim') || pathname.startsWith('/archicad-bim-competition')) && <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />}{lang === 'vi' ? 'Cuộc thi Archicad BIM Competition' : 'Archicad BIM Competition'}</Link>
            </div>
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
    <GlobalSearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} lang={lang} />
    </>
  );
}
