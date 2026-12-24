import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import wpNewsIndex from '../data/wpNewsIndex.json';
import { useCms, cmsPostsToNews } from '../data/cmsStore';
import { formatNewsTitle } from '../utils/formatText';

export default function NewsDetailPage({ lang }) {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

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
    setLoading(true);
    const targetLang = meta?.lang || lang;
    const primaryFile = targetLang === 'en' ? '/data/posts_en.json' : '/data/posts_vi.json';
    const fallbackFile = targetLang === 'en' ? '/data/posts_vi.json' : '/data/posts_en.json';

    fetch(primaryFile)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data[slug]) {
          setArticle(data[slug]);
          setLoading(false);
        } else {
          return fetch(fallbackFile)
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
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, lang, meta?.lang, cmsPost?.id, cmsPost?.title]);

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
            <span key={c} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 text-[#14532D] font-bold">
              <Tag className="w-3 h-3" /> {c}
            </span>
          ))}
          <span className="inline-flex items-center gap-1 font-mono">
            <Calendar className="w-3.5 h-3.5" /> {String(article.date || '').replace(/^(\d{4})-(\d{2})-(\d{2}).*/, '$3/$2/$1')}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#14532D] leading-tight mb-6">
          {formatNewsTitle(article.title)}
        </h1>

        {(article.image || meta?.image) && (
          <div className="rounded-2xl overflow-hidden border border-slate-200 mb-8 bg-slate-50">
            <img
              src={article.image || meta?.image}
              alt={article.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/wp/news_7667.jpg';
              }}
              className="w-full max-h-[460px] object-cover"
            />
          </div>
        )}

        <div
          className="text-slate-700 leading-relaxed space-y-4 [&_p]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#14532D] [&_h2]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#14532D] [&_h3]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-[#16A34A] [&_a]:underline [&_img]:rounded-xl [&_img]:my-4 [&_img]:max-w-full"
          dangerouslySetInnerHTML={{ __html: article.html }}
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
