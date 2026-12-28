import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useCms } from './data/cmsStore';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsListPage from './pages/ProductsListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LeadFormPage from './pages/LeadFormPage';
import ServicePage from './pages/ServicePage';
import AboutPage from './pages/AboutPage';
import CompetitionPage from './pages/CompetitionPage';

const loadSimplePages = () => import('./pages/SimplePages');
const loadNewsDetail = () => import('./pages/NewsDetailPage');

const NewsPage = lazy(() => loadSimplePages().then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(loadNewsDetail);

const ROUTE_TITLES = {
  '/': 'GreenDS — Giải pháp BIM & Phần mềm Bản quyền AEC',
  '/san-pham': 'Danh mục 15+ Phần mềm Bản quyền AEC | GreenDS',
  '/dich-vu': 'Dịch vụ Tư vấn BIM, Đào tạo & Gia công Bản vẽ | GreenDS',
  '/dich-vu/dao-tao': 'Đào tạo BIM & Archicad Chuẩn Graphisoft | GreenDS',
  '/dich-vu/gia-cong-ban-ve': 'Gia công Bản vẽ BIM Tiêu chuẩn Nhật & Âu | GreenDS',
  '/dich-vu/tu-van-trien-khai': 'Tư vấn Triển khai OpenBIM Doanh nghiệp | GreenDS',
  '/tin-tuc': 'Tin tức, Sự kiện & Kiến thức BIM | GreenDS',
  '/cuoc-thi-bim': 'Cuộc thi Archicad BIM Việt Nam | GreenDS',
  '/archicad-bim-competition': 'Cuộc thi Archicad BIM Competition | GreenDS',
  '/ve-greends': 'Về GreenDS — Đối tác Chính thức Graphisoft tại Việt Nam',
  '/bao-gia': 'Liên hệ & Tư vấn Giải pháp GreenDS',
};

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
    if (ROUTE_TITLES[pathname]) {
      document.title = ROUTE_TITLES[pathname];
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
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#07120C]">
      <div className="h-1 w-full bg-emerald-100 dark:bg-emerald-950 overflow-hidden">
        <div className="h-full w-1/3 bg-[#16A34A] animate-pulse rounded-full" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 animate-pulse">
        <div className="h-10 w-2/3 rounded-2xl bg-slate-200/70 dark:bg-emerald-950/60" />
        <div className="h-6 w-1/2 rounded-xl bg-slate-200/50 dark:bg-emerald-950/40" />
        <div className="grid md:grid-cols-3 gap-6 pt-4">
          <div className="h-52 rounded-2xl bg-slate-200/50 dark:bg-emerald-950/40" />
          <div className="h-52 rounded-2xl bg-slate-200/50 dark:bg-emerald-950/40" />
          <div className="h-52 rounded-2xl bg-slate-200/50 dark:bg-emerald-950/40" />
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
          <Route path="/dung-thu" element={<LeadFormPage lang={lang} mode="trial" />} />
          <Route path="*" element={<HomePage lang={lang} />} />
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

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProductsList();
      loadProductDetail();
      loadService();
      loadAbout();
      loadCompetition();
      loadSimplePages();
      loadNewsDetail();
      loadLeadForm();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <CmsRedirects />
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#07120C] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <Navbar lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
        <main className="flex-1">
          <AnimatedRoutes lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </BrowserRouter>
  );
}
