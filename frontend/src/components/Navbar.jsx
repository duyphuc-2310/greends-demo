import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Building2, Sparkles, Globe, Zap, ArrowRight, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { PRODUCTS, PRODUCT_GROUPS } from '../data/products';
import { UI_TEXT } from '../data/translations';
import { useCms } from '../data/cmsStore';

const GROUP_ICONS = {
  building: Building2,
  sparkles: Sparkles,
  globe: Globe,
  zap: Zap,
};

export default function Navbar({ lang, setLang, theme = 'light', toggleTheme }) {
  const [showPromo, setShowPromo] = useState(true);
  const cms = useCms();
  const promoCms = cms?.promoBanner || null;
  const [megaOpen, setMegaOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const suppressHoverUntilRef = useRef(0);
  const { pathname, hash } = useLocation();
  const t = UI_TEXT[lang];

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

        {/* Graphisoft-Style 4-Column Mega Menu Dropdown */}
        {megaOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-xl border-t border-slate-100 border-b border-slate-200/80 rounded-b-3xl shadow-2xl shadow-slate-900/10 z-40">
            <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              {/* Col 1: Featured Products & Extend Capabilities */}
              <div className="col-span-3 space-y-6">
                <div className="space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {lang === 'vi' ? 'SẢN PHẨM CHỦ LỰC' : 'FEATURED PRODUCTS'}
                  </div>
                  <div className="space-y-2">
                    {[
                      { slug: 'archicad', name: 'Archicad 29', logo: '/images/wp/banners/1.svg', tag: lang === 'vi' ? 'Chủ lực' : 'Flagship' },
                      { slug: 'enscape', name: 'Enscape 4', logo: '/images/wp/banners/12.svg', tag: lang === 'vi' ? 'Phổ biến' : 'Popular' },
                      { slug: 'zwcad', name: 'ZWCAD 2026', logo: '/images/wp/prod_zwcad.png', tag: null },
                      { slug: 'solibri', name: 'Solibri', logo: '/images/wp/banners/9.svg', tag: null },
                      { slug: 'geo5', name: 'GEO5 2026', logo: '/images/wp/banners/10.svg', tag: null },
                    ].map((item) => (
                      <Link
                        key={item.slug}
                        to={`/san-pham/${item.slug}`}
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-center gap-3 py-1.5 rounded-xl hover:bg-emerald-50/60 px-2 -mx-2 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-slate-200/70 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                          <img src={item.logo} alt={item.name} className="w-full h-full object-contain" />
                        </div>
                        <span className="font-display font-bold text-sm text-slate-900 group-hover:text-[#14532D]">
                          {item.name}
                        </span>
                        {item.tag && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                            {item.tag}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {lang === 'vi' ? 'NHÓM GIẢI PHÁP' : 'EXTEND CAPABILITIES'}
                  </div>
                  <div className="space-y-1.5">
                    <Link
                      to="/san-pham?group=bim-cad-cde"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'BIM, CAD & OpenBIM CDE' : 'BIM, CAD & OpenBIM CDE'}
                    </Link>
                    <Link
                      to="/san-pham?group=render-ai"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Diễn họa 3D & AI Solutions' : '3D Rendering & AI Solutions'}
                    </Link>
                    <Link
                      to="/san-pham?group=geotech"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Địa kỹ thuật & Hạ tầng' : 'Geotech & Infrastructure'}
                    </Link>
                    <Link
                      to="/san-pham?group=electrical"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Điện & Mở rộng BIM' : 'Electrical & BIM Add-ons'}
                    </Link>
                  </div>
                </div>

                <Link
                  to="/san-pham"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-slate-400 hover:border-[#14532D] text-[11px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#14532D] transition-colors"
                >
                  <span>{lang === 'vi' ? 'TẤT CẢ 15 SẢN PHẨM' : 'ALL PLANS & PRODUCTS'}</span>
                </Link>
              </div>

              {/* Col 2: Subscription Plans */}
              <div className="col-span-3 space-y-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  {lang === 'vi' ? 'GÓI THUÊ BAO & CẤP PHÉP' : 'SUBSCRIPTION PLANS'}
                </div>
                <div className="space-y-4">
                  <Link
                    to="/san-pham/archicad"
                    onClick={() => setMegaOpen(false)}
                    className="block group"
                  >
                    <div className="font-display font-bold text-sm text-slate-900 group-hover:text-[#16A34A]">
                      Archicad Studio
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {lang === 'vi' ? 'Cho kiến trúc sư & nhóm thiết kế nội bộ' : 'For solo architects and local teams'}
                    </div>
                  </Link>

                  <Link
                    to="/san-pham/archicad"
                    onClick={() => setMegaOpen(false)}
                    className="block group"
                  >
                    <div className="font-display font-bold text-sm text-slate-900 group-hover:text-[#16A34A]">
                      Archicad Collaborate
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {lang === 'vi' ? 'Cộng tác đám mây BIMcloud đa bộ môn' : 'For multidisciplinary cloud teamwork'}
                    </div>
                  </Link>

                  <Link
                    to="/san-pham/zwcad"
                    onClick={() => setMegaOpen(false)}
                    className="block group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-slate-900 group-hover:text-[#16A34A]">
                        ZWCAD Perpetual
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#14532D] text-[10px] font-bold">
                        {lang === 'vi' ? 'Vĩnh viễn' : 'Perpetual'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {lang === 'vi' ? 'Tương thích 100% DWG, tối ưu chi phí dài hạn' : '100% DWG compatible with perpetual license'}
                    </div>
                  </Link>
                </div>

                <div className="pt-2">
                  <Link
                    to="/bao-gia"
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-slate-400 hover:border-[#14532D] text-[11px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#14532D] transition-colors"
                  >
                    <span>{lang === 'vi' ? 'XEM BÁO GIÁ' : 'SEE PRICING'}</span>
                  </Link>
                </div>
              </div>

              {/* Col 3: Special Offers & Useful Links */}
              <div className="col-span-2 space-y-6">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {lang === 'vi' ? 'ƯU ĐÃI & DÙNG THỬ' : 'SPECIAL OFFERS'}
                  </div>
                  <div className="space-y-2">
                    <Link
                      to="/tin-tuc/chuyen-doi-ban-quyen-bien-thach-thuc-thanh-co-hoi"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Chuyển đổi bản quyền' : 'Convert to Subscription'}
                    </Link>
                    <Link
                      to="/dung-thu"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Dùng thử chính hãng' : 'Official Free Trial'}
                    </Link>
                    <Link
                      to="/bao-gia"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Ưu đãi Doanh nghiệp' : 'Enterprise Licensing'}
                    </Link>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {lang === 'vi' ? 'LIÊN KẾT HỮU ÍCH' : 'USEFUL LINKS'}
                  </div>
                  <div className="space-y-2">
                    <Link
                      to="/ve-greends"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Đối tác ủy quyền' : 'Where to buy?'}
                    </Link>
                    <Link
                      to="/dich-vu/dao-tao"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Đào tạo chuẩn hãng' : 'Certified Training'}
                    </Link>
                    <Link
                      to="/dich-vu/tu-van-trien-khai"
                      onClick={() => setMegaOpen(false)}
                      className="block text-sm font-bold text-slate-800 hover:text-[#16A34A]"
                    >
                      {lang === 'vi' ? 'Tư vấn triển khai BIM' : 'BIM Consulting'}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Col 4: What's New (Visual Editorial Cards) */}
              <div className="col-span-4 space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  {lang === 'vi' ? 'TIN MỚI & NỔI BẬT' : "WHAT'S NEW"}
                </div>
                <div className="space-y-3">
                  {[
                    {
                      to: '/tin-tuc/ignite-discover-whats-new-in-bim-archicad-30',
                      img: '/images/wp/news_7679.png',
                      titleVi: 'IGNITE — Khám phá BIM Archicad 30',
                      titleEn: 'IGNITE — What’s New in Archicad 30',
                      descVi: 'Cập nhật ứng dụng AI và quy trình OpenBIM thế hệ mới từ Graphisoft.',
                      descEn: 'Explore AI workflows and next-gen OpenBIM collaboration from Graphisoft.',
                    },
                    {
                      to: '/tin-tuc/archicad-30-kham-pha-nhung-tinh-nang-moi',
                      img: '/images/wp/news_7667.jpg',
                      titleVi: 'Archicad 30: Những tính năng mới',
                      titleEn: 'Archicad 30: Key New Features',
                      descVi: 'Tổng hợp cải tiến hiệu năng, mô hình hóa và cộng tác cho Kiến trúc sư.',
                      descEn: 'Performance, modeling, and collaboration upgrades for architects.',
                    },
                    {
                      to: '/tin-tuc/geo5-tai-geotec-hanoi-2026-ket-noi-cong-nghe-kien-tao-ha-tang-ben-vung',
                      img: '/images/wp/news_7659.jpg',
                      titleVi: 'GEO5 tại GEOTEC HANOI 2026',
                      titleEn: 'GEO5 at GEOTEC HANOI 2026',
                      descVi: 'Giải pháp địa kỹ thuật & hạ tầng bền vững chuẩn Châu Âu tại Việt Nam.',
                      descEn: 'European geotechnical & sustainable infrastructure solutions in Vietnam.',
                    },
                  ].map((news) => (
                    <Link
                      key={news.to}
                      to={news.to}
                      onClick={() => setMegaOpen(false)}
                      className="group flex items-start gap-3 p-1.5 -mx-1.5 rounded-xl hover:bg-[#FAF9F6] transition-colors"
                    >
                      <div className="w-24 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                        <img
                          src={news.img}
                          alt={news.titleVi}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#14532D] line-clamp-1">
                          {lang === 'vi' ? news.titleVi : news.titleEn}
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                          {lang === 'vi' ? news.descVi : news.descEn}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white dark:bg-[#0A1F14] border-t border-slate-200 dark:border-emerald-500/20 px-4 py-4 space-y-2 max-h-[calc(100vh-74px)] overflow-y-auto">
            <Link to="/san-pham" onClick={() => setMobileOpen(false)} className="block py-2 font-bold text-slate-800 dark:text-slate-100">{t.navProducts} (15+)</Link>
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
