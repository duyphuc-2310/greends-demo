import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ExternalLink,
  Search,
  ChevronRight,
  ArrowUpDown,
  ArrowRight,
} from 'lucide-react';
import wpNewsIndex from '../data/wpNewsIndex.json';
import { useCms, cmsPostsToNews } from '../data/cmsStore';
import { COMPANY_INFO } from '../data/translations';
import { formatNewsTitle, cleanPostExcerpt } from '../utils/formatText';

function cleanPostTitle(raw) {
  return formatNewsTitle(raw);
}

function isPostMatchingLang(p, lang) {
  if (p.lang !== lang) return false;
  if (lang === 'vi') {
    const title = String(p.title || '');
    const hasViDiacritic = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(title);
    const looksEnglishOnly = /^(how to|archicad user|greends supply|why |what |new |introducing )/i.test(title.trim());
    if (!hasViDiacritic && looksEnglishOnly) return false;
  }
  return true;
}

function normalizeCatLabel(c) {
  const s = String(c || '').trim();
  if (/^đào tạo$/i.test(s)) return 'Đào tạo';
  if (/^solibri model checker$/i.test(s)) return 'Solibri';
  if (/^archicad$/i.test(s)) return 'Archicad';
  if (/^tin tức$/i.test(s)) return 'Tin tức';
  return s;
}

function formatDateVN(dateStr) {
  const m = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : String(dateStr || '');
}

function handleNewsImageFallback(e, post) {
  e.currentTarget.onerror = null;
  const txt = `${post.title} ${(post.categories || []).join(' ')}`.toUpperCase();
  if (txt.includes('GEO5')) e.currentTarget.src = '/images/wp/news_7659.jpg';
  else if (txt.includes('ZWCAD')) e.currentTarget.src = '/images/products/zwcad-card.jpg';
  else if (txt.includes('SOLIBRI')) e.currentTarget.src = '/images/wp/revslides/solibri.png';
  else if (txt.includes('SEMINAR') || txt.includes('WEBINAR')) e.currentTarget.src = '/images/wp/news_7679.png';
  else e.currentTarget.src = '/images/wp/news_7667.jpg';
}

export function NewsPage({ lang }) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 9;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const cms = useCms();
  // Posts published from /admin appear first, followed by WordPress archive
  const langPosts = useMemo(
    () => [...cmsPostsToNews(cms, lang), ...wpNewsIndex.filter((p) => isPostMatchingLang(p, lang))],
    [lang, cms]
  );

  const categories = useMemo(() => {
    const counts = {};
    for (const p of langPosts) {
      for (const rawC of p.categories || []) {
        const c = normalizeCatLabel(rawC);
        if (!c) continue;
        counts[c] = (counts[c] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7);
  }, [langPosts]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    const list = langPosts.filter((p) => {
      const normCats = (p.categories || []).map(normalizeCatLabel);
      const matchCat = selectedCat === 'all' || normCats.includes(selectedCat);
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (sortBy === 'oldest') {
      return [...list].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title, 'vi'));
    }
    return [...list].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [langPosts, debouncedQuery, selectedCat, sortBy]);

  const pinnedOrFirst = filtered.find((p) => p.featured) || filtered[0] || null;
  const featuredPost = page === 1 ? pinnedOrFirst : null;
  const remainingAfterFeatured = pinnedOrFirst ? filtered.filter((p) => p !== pinnedOrFirst) : [];
  const totalPages = Math.max(1, Math.ceil(remainingAfterFeatured.length / PAGE_SIZE));
  const currentPosts =
    page === 1
      ? remainingAfterFeatured.slice(0, PAGE_SIZE)
      : remainingAfterFeatured.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const rangeStart = filtered.length === 0 ? 0 : page === 1 ? 1 : (page - 1) * PAGE_SIZE + 2;
  const rangeEnd =
    filtered.length === 0
      ? 0
      : page === 1
      ? Math.min(1 + currentPosts.length, filtered.length)
      : Math.min(1 + page * PAGE_SIZE, filtered.length);

  return (
    <div className="bg-white dark:bg-[#06130D] min-h-[75vh] pb-16">
      {/* 1. COMPACT COOL-SLATE HERO BANNER */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-emerald-500/20 bg-gradient-to-r from-[#F4F7F5] via-[#EDF5F0]/70 to-[#F8FAF9] dark:from-[#071A10] dark:via-[#0B2316] dark:to-[#071A10] py-8 lg:py-10">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-15 text-[#15803D]"
          fill="none"
        >
          <path
            d="M0 160 C 260 60, 520 210, 820 110 C 1080 20, 1280 140, 1440 70"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M0 190 C 300 90, 580 230, 880 130 C 1140 40, 1310 160, 1440 100"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
              <Link to="/" className="hover:text-[#15803D]">{lang === 'vi' ? 'Trang chủ' : 'Home'}</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-[#0F172A] dark:text-slate-200">{lang === 'vi' ? 'Tin tức & Tech Blog' : 'News & Tech Blog'}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              {lang === 'vi' ? 'Tech Blog & Sự kiện' : 'Tech Blog & Events'}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 max-w-2xl">
              {lang === 'vi'
                ? `Cập nhật thông tin mới nhất về sản phẩm BIM, công nghệ thiết kế, sự kiện và ưu đãi từ GreenDS (${langPosts.length} bài viết).`
                : `Latest updates on BIM software, technology insights, events, and offers from GreenDS (${langPosts.length} articles).`}
            </p>
          </div>
          <a
            href={COMPANY_INFO.igniteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#0D2116] border border-[#15803D] text-[#15803D] dark:text-emerald-400 hover:bg-[#E8F5EC] dark:hover:bg-emerald-500/15 text-xs sm:text-sm font-semibold shrink-0 transition-colors"
          >
            <span>IGNITE Graphisoft Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 2. FULL-WIDTH HORIZONTAL TOOLBAR + FEATURED POST + 3-COLUMN GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 space-y-7">
        {/* Horizontal Filter, Search & Sort Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-emerald-500/20">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setSelectedCat('all');
                setPage(1);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                selectedCat === 'all'
                  ? 'bg-[#15803D] border-[#15803D] text-white shadow-xs'
                  : 'bg-white dark:bg-[#0D2116] border-slate-200 dark:border-emerald-500/25 text-[#475569] dark:text-slate-200 hover:border-[#15803D] hover:text-[#15803D]'
              }`}
            >
              {lang === 'vi' ? 'Tất cả' : 'All'}
            </button>
            {categories.map(([cat]) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCat(cat);
                  setPage(1);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#15803D] border-[#15803D] text-white shadow-xs'
                    : 'bg-white dark:bg-[#0D2116] border-slate-200 dark:border-emerald-500/25 text-[#475569] dark:text-slate-200 hover:border-[#15803D] hover:text-[#15803D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input + Sort Dropdown */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={lang === 'vi' ? 'Tìm Archicad, ZWCAD, GEO5...' : 'Search articles...'}
                className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 bg-white dark:bg-[#0D2116] text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#16A34A]"
              />
            </div>

            <div className="relative flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                aria-label={lang === 'vi' ? 'Sắp xếp bài viết' : 'Sort articles'}
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                className="w-full sm:w-auto pl-8 pr-8 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 bg-white dark:bg-[#0D2116] text-sm font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#16A34A] cursor-pointer"
              >
                <option value="newest">{lang === 'vi' ? 'Mới nhất' : 'Newest'}</option>
                <option value="oldest">{lang === 'vi' ? 'Cũ nhất' : 'Oldest'}</option>
                <option value="az">A – Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 -mt-3">
          <span>
            {filtered.length > 0
              ? lang === 'vi'
                ? `Hiển thị ${rangeStart}–${rangeEnd} / ${filtered.length} bài viết`
                : `Showing ${rangeStart}–${rangeEnd} of ${filtered.length} articles`
              : lang === 'vi'
              ? '0 bài viết'
              : '0 articles'}
          </span>
        </div>

        {/* FEATURED POST CARD (Horizontal 2-Column: Fixed 16:9 Image Left 55%, Content Right 45%) */}
        {featuredPost && (() => {
          const featBadge =
            selectedCat !== 'all'
              ? selectedCat
              : normalizeCatLabel(featuredPost.categories?.[0] || 'Tin tức');
          return (
            <Link
              to={`/tin-tuc/${featuredPost.slug}`}
              className="group block bg-white dark:bg-[#0B2015] rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-emerald-500/25 hover:border-emerald-500/40 shadow-xs hover:shadow-lg transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center">
                {/* Left 55%: Fixed 16:9 Aspect Ratio so poster titles never crop */}
                <div className="lg:w-[55%] aspect-[16/9] relative overflow-hidden bg-[#F4F7F5] dark:bg-emerald-950/60 shrink-0">
                  <img
                    src={featuredPost.image || '/images/wp/news_7667.jpg'}
                    alt={cleanPostTitle(featuredPost.title)}
                    onError={(e) => handleNewsImageFallback(e, featuredPost)}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                {/* Right 45%: Meta, Title, Excerpt & CTA */}
                <div className="lg:w-[45%] p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#15803D] text-white text-[11px] font-bold">
                        {lang === 'vi' ? 'Nổi bật' : 'Featured'}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E8F5EC] dark:bg-emerald-500/15 text-[#166534] dark:text-emerald-300 text-xs font-medium">
                        {featBadge}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white leading-tight group-hover:text-[#15803D] dark:group-hover:text-emerald-400 transition-colors">
                      {cleanPostTitle(featuredPost.title)}
                    </h2>

                    <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed line-clamp-3">
                      {cleanPostExcerpt(featuredPost.excerpt)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-emerald-500/15 flex items-center justify-between text-xs sm:text-sm">
                    <span className="inline-flex items-center gap-1.5 text-[#64748B] dark:text-slate-400 font-mono">
                      <Calendar className="w-4 h-4" />
                      {formatDateVN(featuredPost.date)}
                    </span>
                    <span className="font-semibold text-[#15803D] dark:text-emerald-400 inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                      {lang === 'vi' ? 'Đọc bài viết' : 'Read article'} <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })()}

        {/* FULL-WIDTH 3-COLUMN ARTICLES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPosts.map((post) => {
            const badgeText =
              selectedCat !== 'all'
                ? selectedCat
                : normalizeCatLabel(post.categories?.[0] || 'Tin tức');
            return (
              <Link
                key={post.id}
                to={`/tin-tuc/${post.slug}`}
                className="group bg-white dark:bg-[#0B2015] rounded-2xl overflow-hidden border border-slate-200/80 dark:border-emerald-500/20 hover:border-[#16A34A] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Clean Unobstructed Thumbnail (No overlaid badge) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-emerald-950/60">
                    <img
                      src={post.image || '/images/wp/news_7667.jpg'}
                      alt={cleanPostTitle(post.title)}
                      loading="lazy"
                      onError={(e) => handleNewsImageFallback(e, post)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 pb-3 space-y-2.5">
                    {/* Category Pill neatly placed above title */}
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                        {badgeText}
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug line-clamp-2 group-hover:text-[#14532D] dark:group-hover:text-[#4ADE80] transition-colors">
                      {cleanPostTitle(post.title)}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {cleanPostExcerpt(post.excerpt)}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-emerald-500/15">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5" /> {formatDateVN(post.date)}
                  </span>
                  <span className="font-bold text-[#16A34A] dark:text-[#4ADE80] inline-flex items-center gap-1">
                    {lang === 'vi' ? 'Đọc tiếp' : 'Read more'} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            {lang === 'vi' ? 'Không tìm thấy bài viết phù hợp.' : 'No matching articles found.'}
          </div>
        )}

        {/* Numbered Pagination */}
        {totalPages > 1 && (() => {
          const pageNums = [];
          for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) {
              pageNums.push(i);
            } else if (pageNums[pageNums.length - 1] !== '...') {
              pageNums.push('...');
            }
          }
          return (
            <div className="pt-4 flex flex-wrap items-center justify-center gap-1.5">
              <button
                disabled={page <= 1}
                onClick={() => {
                  setPage((p) => p - 1);
                  window.scrollTo(0, 0);
                }}
                className="px-3.5 py-2 rounded-full bg-white dark:bg-[#0D2116] border border-slate-200 dark:border-emerald-500/25 hover:border-[#16A34A] text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                ← {lang === 'vi' ? 'Trước' : 'Prev'}
              </button>
              {pageNums.map((num, idx) =>
                num === '...' ? (
                  <span key={`dots-${idx}`} className="px-2 text-xs text-slate-400">...</span>
                ) : (
                  <button
                    key={num}
                    onClick={() => {
                      setPage(num);
                      window.scrollTo(0, 0);
                    }}
                    className={`w-9 h-9 rounded-full text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                      page === num
                        ? 'bg-[#16A34A] border-[#16A34A] text-white shadow-xs'
                        : 'bg-white dark:bg-[#0D2116] border-slate-200 dark:border-emerald-500/25 text-slate-700 dark:text-slate-300 hover:border-[#16A34A]'
                    }`}
                  >
                    {num}
                  </button>
                )
              )}
              <button
                disabled={page >= totalPages}
                onClick={() => {
                  setPage((p) => p + 1);
                  window.scrollTo(0, 0);
                }}
                className="px-3.5 py-2 rounded-full bg-white dark:bg-[#0D2116] border border-slate-200 dark:border-emerald-500/25 hover:border-[#16A34A] text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                {lang === 'vi' ? 'Sau' : 'Next'} →
              </button>
            </div>
          );
        })()}
      </section>
    </div>
  );
}
