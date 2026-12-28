import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import wpNewsIndex from '../data/wpNewsIndex.json';
import { useCms, cmsPostsToNews } from '../data/cmsStore';
import { formatNewsTitle } from '../utils/formatText';
import { sanitizeCmsHtml } from '../utils/sanitizeHtml';

export default function NewsDetailPage({ lang }) {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const contentRef = useRef(null);

  const cms = useCms();
  const cmsPost = cmsPostsToNews(cms, lang).find((p) => p.slug === slug);
  const meta = wpNewsIndex.find((p) => p.slug === slug);

  useEffect(() => {
    let cancelled = false;
    // Article published from /admin
    if (cmsPost) {
      setArticle(cmsPost);
      setLoading(false);
      return undefined;
    }
    const controller = new AbortController();
    setLoading(true);
    const targetLang = meta?.lang || lang;
    const primaryFile = targetLang === 'en' ? '/data/posts_en.json' : '/data/posts_vi.json';
    const fallbackFile = targetLang === 'en' ? '/data/posts_vi.json' : '/data/posts_en.json';

    fetch(primaryFile, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data[slug]) {
          setArticle(data[slug]);
          setLoading(false);
        } else {
          return fetch(fallbackFile, { signal: controller.signal })
            .then((r) => r.json())
            .then((fb) => {
              if (!cancelled) {
                setArticle(fb[slug] || null);
                setLoading(false);
              }
            });
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, lang, meta?.lang, cmsPost?.id, cmsPost?.title]);

  const normalizeCategory = (cat) => {
    const raw = String(cat || '').trim();
    if (!raw) return lang === 'vi' ? 'Tin tức' : 'News';
    if (/^archicad$/i.test(raw)) return 'Archicad';
    if (/^solibri(\s+model\s+checker)?$/i.test(raw)) return 'Solibri';
    return raw;
  };

  useEffect(() => {
    if (!article) return undefined;
    const prevTitle = document.title;
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    const ogImageEl = document.querySelector('meta[property="og:image"]');
    const descEl = document.querySelector('meta[name="description"]');

    const prevOgTitle = ogTitleEl?.getAttribute('content') || '';
    const prevOgDesc = ogDescEl?.getAttribute('content') || '';
    const prevOgImage = ogImageEl?.getAttribute('content') || '';
    const prevDesc = descEl?.getAttribute('content') || '';

    const cleanTitle = formatNewsTitle(article.title);
    const rawThumb = article.image || meta?.image || '';
    const ogThumb = rawThumb
      ? rawThumb.startsWith('http')
        ? rawThumb
        : `${window.location.origin}${rawThumb.startsWith('/') ? '' : '/'}${rawThumb}`
      : prevOgImage;
    const plainExcerpt =
      article.excerpt ||
      String(article.html || '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 160);

    document.title = `${cleanTitle} | GreenDS`;
    if (ogTitleEl) ogTitleEl.setAttribute('content', cleanTitle);
    if (ogDescEl && plainExcerpt) ogDescEl.setAttribute('content', plainExcerpt);
    if (descEl && plainExcerpt) descEl.setAttribute('content', plainExcerpt);
    if (ogImageEl && ogThumb) ogImageEl.setAttribute('content', ogThumb);

    // Inject Article JSON-LD structured data
    let ldEl = document.getElementById('greends-article-schema');
    if (!ldEl) {
      ldEl = document.createElement('script');
      ldEl.id = 'greends-article-schema';
      ldEl.type = 'application/ld+json';
      document.head.appendChild(ldEl);
    }
    ldEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: cleanTitle,
      description: plainExcerpt,
      image: ogThumb ? [ogThumb] : undefined,
      datePublished: article.date || undefined,
      author: { '@type': 'Organization', name: 'GreenDS — Green Dragon Solution' },
      publisher: {
        '@type': 'Organization',
        name: 'GreenDS — Green Dragon Solution',
        logo: { '@type': 'ImageObject', url: `${window.location.origin}/images/wp/greends-logo-main.png` },
      },
      mainEntityOfPage: window.location.href,
    });

    return () => {
      document.title = prevTitle;
      if (ogTitleEl) ogTitleEl.setAttribute('content', prevOgTitle);
      if (ogDescEl) ogDescEl.setAttribute('content', prevOgDesc);
      if (descEl) descEl.setAttribute('content', prevDesc);
      if (ogImageEl) ogImageEl.setAttribute('content', prevOgImage);
      const existingLd = document.getElementById('greends-article-schema');
      if (existingLd) existingLd.remove();
    };
  }, [article, meta?.image]);

  const cleanHtml = useMemo(() => sanitizeCmsHtml(article?.html), [article?.html]);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return undefined;
    const imgs = container.querySelectorAll('img');
    const cleanups = [];
    imgs.forEach((img) => {
      const attrW = parseInt(img.getAttribute('width') || '0', 10);
      const attrH = parseInt(img.getAttribute('height') || '0', 10);
      if ((attrW > 0 && attrW <= 32) || (attrH > 0 && attrH <= 32)) {
        img.style.display = 'inline-block';
        img.style.margin = '0 3px';
        img.style.verticalAlign = 'middle';
        img.style.borderRadius = '0';
      }
      const onError = () => {
        img.style.display = 'none';
      };
      img.addEventListener('error', onError);
      cleanups.push(() => img.removeEventListener('error', onError));
      if (img.complete && img.naturalWidth === 0) {
        img.style.display = 'none';
      }
    });
    return () => cleanups.forEach((fn) => fn());
  }, [cleanHtml]);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-500">
        {lang === 'vi' ? 'Đang tải nội dung bài viết...' : 'Loading article...'}
      </div>
    );
  }

  if (!article) {
    return (
      <div className="py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">
          {lang === 'vi' ? 'Không tìm thấy bài viết' : 'Article not found'}
        </h1>
        <Link to="/tin-tuc" className="inline-block px-5 py-2.5 rounded-xl bg-[#14532D] text-white font-bold text-sm">
          {lang === 'vi' ? '← Quay lại danh sách Tin tức' : '← Back to News'}
        </Link>
      </div>
    );
  }

  return (
    <article className="py-12 bg-white min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Link
          to="/tin-tuc"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16A34A] hover:text-[#14532D] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'vi' ? 'Quay lại Tin tức & Sự kiện' : 'Back to News & Events'}
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
          {article.categories?.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium">
              <Tag className="w-3 h-3" /> {normalizeCategory(c)}
            </span>
          ))}
          <span className="inline-flex items-center gap-1 font-mono">
            <Calendar className="w-3.5 h-3.5" /> {String(article.date || '').replace(/^(\d{4})-(\d{2})-(\d{2}).*/, '$3/$2/$1')}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#14532D] leading-tight pb-6 mb-6 border-b border-slate-100">
          {formatNewsTitle(article.title)}
        </h1>

        <div
          ref={contentRef}
          className="text-slate-700 leading-relaxed space-y-4 [&_p]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#14532D] [&_h2]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#14532D] [&_h3]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-[#16A34A] [&_a]:underline [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_img]:my-4 [&_img]:mx-auto [&_img.emoji]:!inline [&_img.emoji]:!w-5 [&_img.emoji]:!h-5 [&_img.emoji]:!my-0 [&_img.emoji]:!rounded-none [&_iframe]:max-w-full [&_iframe]:rounded-xl"
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
        />

        <div className="mt-12 p-6 rounded-2xl bg-green-50 border border-green-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-[#14532D] text-lg">
              {lang === 'vi' ? 'Cần tư vấn hoặc báo giá giải pháp trong bài viết?' : 'Need a quote or consultation?'}
            </h3>
            <p className="text-sm text-slate-600">
              {lang === 'vi' ? 'Liên hệ đội ngũ kỹ thuật & kinh doanh GreenDS để được hỗ trợ nhanh nhất.' : 'Contact GreenDS specialists for immediate support.'}
            </p>
          </div>
          <Link
            to="/bao-gia"
            className="shrink-0 px-5 py-3 rounded-xl bg-[#16A34A] text-white font-bold text-sm hover:bg-[#14532D]"
          >
            {lang === 'vi' ? 'Liên hệ' : 'Contact Us'}
          </Link>
        </div>
      </div>
    </article>
  );
}
