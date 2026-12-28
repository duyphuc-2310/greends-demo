import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useCms } from './data/cmsStore';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import SeoManager from './components/SeoManager';
import HomePage from './pages/HomePage';

// Route-based code splitting (keeps HomePage fast; splits heavy sub-pages into on-demand chunks)
const ProductsListPage = lazy(() => import('./pages/ProductsListPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const LeadFormPage = lazy(() => import('./pages/LeadFormPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CompetitionPage = lazy(() => import('./pages/CompetitionPage'));
const NewsPage = lazy(() => import('./pages/SimplePages').then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const tryScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!tryScroll()) {
        setTimeout(tryScroll, 120);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

// Apply 301 redirect rules managed in /admin (old WordPress URLs -> new routes)
function CmsRedirects() {
  const cms = useCms();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const norm = (p) => String(p || '').replace(/\/+$/, '') || '/';
    const hit = (cms?.redirects301 || []).find((r) => norm(r.from) === norm(pathname));
    if (hit && norm(hit.to) !== norm(pathname)) {
      navigate(hit.to, { replace: true });
    }
  }, [cms, pathname, navigate]);

  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#F4F7F5] dark:bg-[#07120C]">
      <div className="h-1 w-full bg-[#E8F5EC] dark:bg-emerald-950 overflow-hidden">
        <div className="h-full w-1/3 bg-[#15803D] animate-pulse rounded-full" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 animate-pulse">
        <div className="h-10 w-2/3 rounded-2xl bg-slate-200/80 dark:bg-emerald-950/60" />
        <div className="h-6 w-1/2 rounded-xl bg-slate-200/60 dark:bg-emerald-950/40" />
        <div className="grid md:grid-cols-3 gap-6 pt-4">
          <div className="h-52 rounded-2xl bg-white/80 dark:bg-emerald-950/40 border border-slate-200/60 dark:border-emerald-500/15" />
          <div className="h-52 rounded-2xl bg-white/80 dark:bg-emerald-950/40 border border-slate-200/60 dark:border-emerald-500/15" />
          <div className="h-52 rounded-2xl bg-white/80 dark:bg-emerald-950/40 border border-slate-200/60 dark:border-emerald-500/15" />
        </div>
      </div>
    </div>
  );
}

function AnimatedRoutes({ lang }) {
  const location = useLocation();
  return (
    <main key={location.pathname} className="min-h-screen animate-page-enter">
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage lang={lang} />} />
          <Route path="/san-pham" element={<ProductsListPage lang={lang} />} />
          <Route path="/san-pham/:slug" element={<ProductDetailPage lang={lang} />} />
          <Route path="/dich-vu" element={<ServicePage lang={lang} />} />
          <Route path="/dich-vu/:slug" element={<ServicePage lang={lang} />} />
          <Route path="/tin-tuc" element={<NewsPage lang={lang} />} />
          <Route path="/tin-tuc/:slug" element={<NewsDetailPage lang={lang} />} />
          <Route path="/cuoc-thi-bim" element={<CompetitionPage lang={lang} />} />
          <Route path="/archicad-bim-competition" element={<CompetitionPage lang={lang} />} />
          <Route path="/ve-greends" element={<AboutPage lang={lang} />} />
          <Route path="/bao-gia" element={<LeadFormPage lang={lang} mode="quote" />} />
          <Route path="/lien-he" element={<LeadFormPage lang={lang} mode="quote" />} />
          <Route path="/dung-thu" element={<LeadFormPage lang={lang} mode="trial" />} />
          <Route path="*" element={<NotFoundPage lang={lang} />} />
        </Routes>
      </Suspense>
    </main>
  );
}

export default function App() {
  const [lang, setLang] = useState('vi');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('greends_theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('greends_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <SeoManager lang={lang} />
        <CmsRedirects />
        <div className="min-h-screen flex flex-col bg-white dark:bg-[#07120C] text-[#0F172A] dark:text-slate-100 transition-colors duration-200">
          <Navbar lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
          <div className="flex-1">
            <AnimatedRoutes lang={lang} />
          </div>
          <Footer lang={lang} />
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
