import { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCms, getMergedProducts, cmsPostsToNews } from '../data/cmsStore';
import { formatNewsTitle, cleanPostExcerpt } from '../utils/formatText';

const POPULAR_TAGS = [
  { vi: 'Archicad', en: 'Archicad' },
  { vi: 'Enscape', en: 'Enscape' },
  { vi: 'ZWCAD', en: 'ZWCAD' },
  { vi: 'GEO5', en: 'GEO5' },
  { vi: 'Solibri', en: 'Solibri' },
  { vi: 'Catenda', en: 'Catenda' },
  { vi: 'D5 Render', en: 'D5 Render' },
  { vi: 'Đào tạo BIM', en: 'BIM Training' },
];

const SEARCH_SERVICES = [
  {
    to: '/dich-vu/tu-van-trien-khai',
    titleVi: 'Tư vấn & Triển khai BIM (OpenBIM)',
    titleEn: 'BIM Consulting & OpenBIM Deployment',
    descVi: 'Xây dựng BEP chuẩn ISO 19650, chuẩn hóa Template, triển khai BIMcloud Teamwork và dự án Pilot 1-1.',
    descEn: 'ISO 19650 BEP design, firm templates, BIMcloud Teamwork setup, and 1-on-1 pilot mentoring.',
    keywords: 'tu van bim openbim iso 19650 bimcloud template bep pilot trien khai consulting',
  },
  {
    to: '/dich-vu/dao-tao',
    titleVi: 'Đào tạo BIM & Archicad Chuẩn Graphisoft',
    titleEn: 'Corporate & Individual BIM Training',
    descVi: 'Đào tạo In-house doanh nghiệp, lớp định kỳ/trực tuyến và Workshop thực chiến trên mô hình dự án thật.',
    descEn: 'Graphisoft Learn aligned corporate in-house training, live online cohorts, and hands-on workshops.',
    keywords: 'dao tao bim archicad hoc khoa hoc training graphisoft learn in-house workshop enscape zwcad geo5',
  },
  {
    to: '/dich-vu/gia-cong-ban-ve',
    titleVi: 'Gia công Bản vẽ (Shop Drawing) & Hỗ trợ Kỹ thuật',
    titleEn: 'BIM Shop Drawing & Technical Support',
    descVi: 'Dựng mô hình BIM LOD 300–400, triển khai bản vẽ thi công chuẩn Nhật/Âu bảo mật NDA và hỗ trợ kỹ thuật.',
    descEn: 'LOD 300–400 BIM modeling, Japan/EU-grade shop drawings under NDA, and workflow optimization.',
    keywords: 'gia cong ban ve shop drawing outsourcing lod 300 400 nda ho tro ky thuat cadewa',
  },
  {
    to: '/dich-vu',
    titleVi: 'Tổng quan Dịch vụ BIM & CAD Doanh nghiệp',
    titleEn: 'All GreenDS Enterprise Services',
    descVi: 'Hệ sinh thái đầy đủ các dịch vụ tư vấn, đào tạo và sản xuất bản vẽ BIM tại GreenDS.',
    descEn: 'Complete overview of BIM consulting, training, and shop drawing services at GreenDS.',
    keywords: 'dich vu tong quan services bim cad',
  },
  {
    to: '/cuoc-thi-bim',
    titleVi: 'Cuộc thi Archicad BIM Competition Việt Nam',
    titleEn: 'Archicad BIM Competition Vietnam',
    descVi: 'Sân chơi học thuật thường niên từ 2014 dành cho sinh viên Kiến trúc & Xây dựng toàn quốc.',
    descEn: 'Annual national BIM design competition since 2014 for architecture & construction students.',
    keywords: 'cuoc thi bim competition sinh vien archicad giai thuong',
  },
];

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export default function GlobalSearchOverlay({ open, onClose, lang }) {
  const isVi = lang === 'vi';
  const cms = useCms();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [staticNewsData, setStaticNewsData] = useState(null);

  // Lazy-load WordPress news index only when Search Overlay is opened (keeps Navbar chunk slim)
  useEffect(() => {
    if (!open || staticNewsData) return;
    import('../data/wpNews.json')
      .then((mod) => setStaticNewsData(mod.default || mod))
      .catch(() => {});
  }, [open, staticNewsData]);

  // Lock body scroll & autofocus when opened
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  // Debounce ~250ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const mergedProducts = useMemo(() => getMergedProducts(PRODUCTS, cms), [cms]);
  const allNews = useMemo(() => {
    const cmsNews = cmsPostsToNews(cms, lang);
    const staticNews = staticNewsData ? (lang === 'vi' ? staticNewsData.vi : staticNewsData.en) || [] : [];
    return [...cmsNews, ...staticNews];
  }, [cms, lang, staticNewsData]);

  const results = useMemo(() => {
    const qNorm = normalizeText(debouncedQuery);
    if (!qNorm) {
      return { products: [], services: [], news: [], total: 0 };
    }
    const tokens = qNorm.split(/\s+/).filter(Boolean);
    const matchesAll = (haystack) => {
      const h = normalizeText(haystack);
      return tokens.every((tk) => h.includes(tk));
    };

    const products = mergedProducts
      .filter((p) =>
        matchesAll(
          `${p.name} ${p.vendor} ${p.slug} ${p.taglineVi || ''} ${p.taglineEn || ''} ${p.summaryVi || ''} ${p.summaryEn || ''} ${p.category || ''}`
        )
      )
      .slice(0, 6);

    const services = SEARCH_SERVICES.filter((s) =>
      matchesAll(`${s.titleVi} ${s.titleEn} ${s.descVi} ${s.descEn} ${s.keywords}`)
    ).slice(0, 4);

    const news = allNews
      .filter((n) => matchesAll(`${n.title || ''} ${n.category || ''} ${n.excerpt || ''}`))
      .slice(0, 6);

    return {
      products,
      services,
      news,
      total: products.length + services.length + news.length,
    };
  }, [debouncedQuery, mergedProducts, allNews]);

  const handleTagClick = (tagText) => {
    setQuery(tagText);
    setDebouncedQuery(tagText);
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setDebouncedQuery(trimmed);
    if (!trimmed) return;
    // Jump directly to top exact product/service if user presses Enter with 1 clear result
    if (results.total === 1) {
      if (results.products[0]) {
        onClose();
        navigate(`/san-pham/${results.products[0].slug}`);
      } else if (results.services[0]) {
        onClose();
        navigate(results.services[0].to);
      } else if (results.news[0] && !results.news[0].externalUrl) {
        onClose();
        navigate(`/tin-tuc/${results.news[0].slug || results.news[0].id}`);
      }
    }
  };

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isVi ? 'Tìm kiếm toàn trang GreenDS' : 'Search GreenDS'}
      className="fixed inset-0 z-[70] bg-gradient-to-br from-[#0E3B26] via-[#11422A] to-[#14532D] text-white flex flex-col animate-page-enter"
    >
      {/* Subtle blueprint pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="search-overlay-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#search-overlay-grid)" />
      </svg>

      {/* Top Bar */}
      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex items-center justify-between">
        <Link to="/" onClick={onClose} className="inline-flex items-center">
          <img
            src="/images/wp/greends-logo-main.png"
            alt="GreenDS — Green Dragon Solution"
            className="h-9 sm:h-10 w-auto object-contain brightness-0 invert"
          />
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-md border border-white/20 bg-white/5 font-mono text-[11px] text-[#D1E7DA]">
            ESC
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={isVi ? 'Đóng tìm kiếm' : 'Close search'}
            className="w-10 h-10 rounded-full border border-white/30 text-white hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Centered Container */}
      <div className="relative flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className={`max-w-4xl mx-auto transition-all duration-300 ${debouncedQuery ? 'pt-6 sm:pt-8' : 'pt-12 sm:pt-20'}`}>
          <div className="text-center mb-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
              {isVi ? 'Tìm kiếm giải pháp tại GreenDS' : 'Search GreenDS Solutions'}
            </h2>
            <p className="mt-1.5 text-sm text-[#D1E7DA]">
              {isVi
                ? 'Tra cứu nhanh 15+ phần mềm bản quyền, dịch vụ BIM và bài viết kỹ thuật.'
                : 'Instantly find 15+ licensed software tools, BIM services, and technical guides.'}
            </p>
          </div>

          {/* Rounded-Full White Search Bar */}
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
            <div className="logo-surface bg-white rounded-full h-14 pl-5 sm:pl-6 pr-2 shadow-2xl flex items-center gap-3 border border-white/30 focus-within:ring-4 focus-within:ring-emerald-400/30 transition">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isVi
                    ? 'Bạn đang tìm phần mềm, dịch vụ hay tài liệu gì?'
                    : 'What software, service or guide are you looking for?'
                }
                className="flex-1 bg-transparent text-[#0F172A] placeholder:text-slate-400 text-sm sm:text-base outline-none min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setDebouncedQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label={isVi ? 'Xóa từ khóa' : 'Clear search'}
                  className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="h-10 px-4 sm:px-5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shrink-0 transition cursor-pointer"
              >
                <span>{isVi ? 'Tìm kiếm' : 'Search'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Popular Keywords */}
          <div className="max-w-3xl mx-auto mt-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D1E7DA]/85 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>{isVi ? 'Từ khóa phổ biến' : 'Most popular'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {POPULAR_TAGS.map((tag) => {
                const label = isVi ? tag.vi : tag.en;
                const active = normalizeText(debouncedQuery) === normalizeText(label);
                return (
                  <button
                    key={tag.vi}
                    type="button"
                    onClick={() => handleTagClick(label)}
                    className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition cursor-pointer ${
                      active
                        ? 'logo-surface logo-text-dark bg-white text-[#0E3B26] border-white font-semibold'
                        : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Grouped Results */}
          {debouncedQuery && (
            <div className="max-w-3xl mx-auto mt-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <p className="text-sm text-[#D1E7DA]">
                  {isVi ? (
                    <>
                      Tìm thấy <strong className="text-white font-mono">{results.total}</strong> kết quả cho{' '}
                      <span className="text-white font-semibold">“{debouncedQuery}”</span>
                    </>
                  ) : (
                    <>
                      Found <strong className="text-white font-mono">{results.total}</strong> results for{' '}
                      <span className="text-white font-semibold">“{debouncedQuery}”</span>
                    </>
                  )}
                </p>
              </div>

              {results.total === 0 ? (
                <div className="rounded-2xl bg-white/10 border border-white/15 p-8 text-center space-y-3">
                  <p className="text-base font-semibold text-white">
                    {isVi
                      ? `Chưa tìm thấy nội dung khớp với “${debouncedQuery}”`
                      : `No exact matches for “${debouncedQuery}”`}
                  </p>
                  <p className="text-sm text-[#D1E7DA]">
                    {isVi
                      ? 'Thử từ khóa khác (Archicad, Enscape, ZWCAD, Đào tạo BIM...) hoặc gửi câu hỏi trực tiếp cho chuyên gia.'
                      : 'Try another keyword (Archicad, Enscape, ZWCAD, BIM Training...) or ask our specialists directly.'}
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/lien-he"
                      onClick={onClose}
                      className="logo-surface logo-text-dark inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] transition"
                    >
                      {isVi ? 'Hỏi chuyên gia GreenDS' : 'Ask GreenDS Specialists'}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Group 1: Products */}
                  {results.products.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
                        <Layers className="w-3.5 h-3.5" />
                        <span>
                          {isVi ? `Phần mềm bản quyền (${results.products.length})` : `Licensed Software (${results.products.length})`}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {results.products.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/san-pham/${p.slug}`}
                            onClick={onClose}
                            className="group rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 p-4 flex items-start justify-between gap-3 transition"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-emerald-200 transition">
                                  {p.name}
                                </span>
                                <span className="text-[11px] font-medium text-[#D1E7DA]/80">
                                  · {p.vendor}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-[#D1E7DA] line-clamp-2 leading-relaxed">
                                {isVi ? p.taglineVi || p.summaryVi : p.taglineEn || p.summaryEn}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Group 2: Services */}
                  {results.services.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
                        <Compass className="w-3.5 h-3.5" />
                        <span>
                          {isVi ? `Dịch vụ & Chương trình (${results.services.length})` : `Services & Programs (${results.services.length})`}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {results.services.map((s) => (
                          <Link
                            key={s.to}
                            to={s.to}
                            onClick={onClose}
                            className="group rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 p-4 flex items-start justify-between gap-3 transition"
                          >
                            <div className="min-w-0">
                              <div className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-emerald-200 transition">
                                {isVi ? s.titleVi : s.titleEn}
                              </div>
                              <p className="mt-1 text-xs text-[#D1E7DA] line-clamp-2 leading-relaxed">
                                {isVi ? s.descVi : s.descEn}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Group 3: News & Tech Blog */}
                  {results.news.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {isVi ? `Tin tức & Tech Blog (${results.news.length})` : `News & Tech Blog (${results.news.length})`}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {results.news.map((item) => {
                          const title = formatNewsTitle(item.title || '');
                          const excerpt = cleanPostExcerpt(item.excerpt || '', 120);
                          if (item.externalUrl) {
                            return (
                              <a
                                key={item.id || item.slug || title}
                                href={item.externalUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={onClose}
                                className="group rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-3 flex items-start justify-between gap-3 transition"
                              >
                                <div className="min-w-0">
                                  <div className="font-semibold text-sm text-white group-hover:text-emerald-200 transition line-clamp-1">
                                    {title}
                                  </div>
                                  {excerpt && (
                                    <p className="mt-0.5 text-xs text-[#D1E7DA]/85 line-clamp-1">{excerpt}</p>
                                  )}
                                </div>
                                <ExternalLink className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                              </a>
                            );
                          }
                          return (
                            <Link
                              key={item.id || item.slug || title}
                              to={`/tin-tuc/${item.slug || item.id}`}
                              onClick={onClose}
                              className="group rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-3 flex items-start justify-between gap-3 transition"
                            >
                              <div className="min-w-0">
                                <div className="font-semibold text-sm text-white group-hover:text-emerald-200 transition line-clamp-1">
                                  {title}
                                </div>
                                {excerpt && (
                                  <p className="mt-0.5 text-xs text-[#D1E7DA]/85 line-clamp-1">{excerpt}</p>
                                )}
                              </div>
                              <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
