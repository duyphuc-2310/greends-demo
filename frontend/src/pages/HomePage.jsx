import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Sparkles,
  Globe,
  Zap,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Phone,
  ExternalLink,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Quote,
  BadgeCheck,
  Timer,
  Headphones,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import ScrollReveal from '../components/ScrollReveal';
import { PRODUCT_GROUPS, PRODUCTS } from '../data/products';
import { useCms, getMergedProducts, cmsPostsToNews } from '../data/cmsStore';
import { UI_TEXT, COMPANY_INFO } from '../data/translations';
import wpNews from '../data/wpNews.json';
import wpProductImages from '../data/wpProductImages.json';
import wpHeroSlides from '../data/wpHeroSlides.json';
import { formatNewsTitle, cleanPostExcerpt } from '../utils/formatText';

const GROUP_ICONS = {
  building: Building2,
  sparkles: Sparkles,
  globe: Globe,
  zap: Zap,
};

const HIGHLIGHT_ICONS = [BadgeCheck, Timer, Headphones, UserCheck];

function cleanHomeTitle(raw) {
  return formatNewsTitle(raw);
}

const HERO_SLIDES = [
  {
    src: '/images/wp/revslides/products-5.svg',
    logo: '/images/wp/greends-logo-main.png',
    badge: 'Since 2018 · Official Partner',
    titleVi: 'GIẢI PHÁP PHẦN MỀM BIM & CAD CHÍNH HÃNG',
    titleEn: 'OFFICIAL BIM & CAD SOFTWARE SOLUTIONS',
    descVi: 'GreenDS là đối tác ủy quyền chính thức tại Việt Nam của Graphisoft Archicad, Chaos Enscape & V-Ray, ZWCAD, Solibri, Catenda, Bluebeam và GEO5.',
    descEn: 'Official Vietnam partner for Graphisoft Archicad, Chaos Enscape & V-Ray, ZWCAD, Solibri, Catenda, Bluebeam & GEO5.',
    primaryTo: '/san-pham',
    primaryLabelVi: 'XEM TẤT CẢ PHẦN MỀM',
    primaryLabelEn: 'EXPLORE ALL SOFTWARE',
    trialUrl: null,
    credit: 'Green Dragon Solution · Official BIM & CAD Partner',
  },
  {
    src: '/images/wp/revslides/archicad.svg',
    logo: '/images/wp/banners/1.svg',
    badge: 'Archicad 29 · AI-enabled BIM',
    titleVi: 'BEST DESIGN EXPERIENCE',
    titleEn: 'BEST DESIGN EXPERIENCE',
    descVi: 'Giải phóng sáng tạo với Archicad 29 — phần mềm BIM kiến trúc hàng đầu thế giới từ ý tưởng thiết kế đến hồ sơ thi công và BIMx.',
    descEn: 'Unleash your creativity with Archicad 29 — trusted OpenBIM tools from concept to delivery.',
    primaryTo: '/san-pham/archicad',
    primaryLabelVi: 'KHÁM PHÁ ARCHICAD 29',
    primaryLabelEn: 'EXPLORE ARCHICAD 29',
    trialUrl: 'https://graphisoft.com/try-archicad',
    credit: 'Graphisoft Archicad 29 · Official Partner Vietnam',
  },
  {
    src: '/images/wp/revslides/products-2.svg',
    logo: '/images/wp/banners/12.svg',
    badge: 'Chaos Enscape & V-Ray',
    titleVi: 'DIỄN HỌA TỨC THÌ & RAY-TRACING 4K',
    titleEn: 'REAL-TIME RENDERING & RAY-TRACING',
    descVi: 'Biến mô hình Archicad, Revit, SketchUp thành ảnh phối cảnh chân thực và VR 360° trong tích tắc với Chaos Enscape & V-Ray.',
    descEn: 'Transform Archicad, Revit & SketchUp models into photorealistic renders and VR walkthroughs with Chaos Enscape & V-Ray.',
    primaryTo: '/san-pham/enscape',
    primaryLabelVi: 'KHÁM PHÁ CHAOS',
    primaryLabelEn: 'EXPLORE CHAOS',
    trialUrl: 'https://enscape3d.com/trial-14/',
    credit: 'Chaos Enscape & V-Ray · Official Partner Vietnam',
  },
  {
    src: '/images/wp/revslides/catenda.svg',
    logo: '/images/wp/banners/4.svg',
    badge: 'OpenBIM CDE · ISO 19650',
    titleVi: 'NỀN TẢNG QUẢN LÝ DỮ LIỆU CHUNG CATENDA',
    titleEn: 'CATENDA OPENBIM CDE PLATFORM',
    descVi: 'Kết nối đội ngũ thiết kế, nhà thầu và chủ đầu tư trên môi trường OpenBIM chuẩn IFC/BCF theo tiêu chuẩn ISO 19650.',
    descEn: 'Connect design teams, contractors and owners in an open IFC/BCF Common Data Environment compliant with ISO 19650.',
    primaryTo: '/san-pham/catenda',
    primaryLabelVi: 'KHÁM PHÁ CATENDA',
    primaryLabelEn: 'EXPLORE CATENDA',
    trialUrl: 'https://catenda.com/contact/book-a-demo/',
    credit: 'Catenda Hub (Bimsync) · OpenBIM CDE',
  },
  {
    src: '/images/wp/revslides/zwcad.svg',
    logo: '/images/wp/prod_zwcad.png',
    badge: 'ZWCAD 2026 · 100% DWG',
    titleVi: 'ZWCAD 2026 — NHANH & TIẾT KIỆM',
    titleEn: 'ZWCAD 2026 — FAST & DWG NATIVE',
    descVi: 'Giải pháp CAD 2D/3D tương thích hoàn toàn file DWG, giao diện quen thuộc và hỗ trợ bản quyền vĩnh viễn tối ưu chi phí cho doanh nghiệp.',
    descEn: '100% DWG-compatible 2D/3D CAD with familiar UI and cost-effective perpetual licensing.',
    primaryTo: '/san-pham/zwcad',
    primaryLabelVi: 'CHI TIẾT ZWCAD 2026',
    primaryLabelEn: 'EXPLORE ZWCAD 2026',
    trialUrl: 'https://www.zwsoft.com/product/zwcad/download',
    credit: 'ZWSOFT ZWCAD 2026 · Authorized Partner',
  },
  {
    src: '/images/wp/revslides/greends-main.svg',
    logo: '/images/wp/prod_bluebeam.jpg',
    badge: 'Bluebeam Revu 21 · PDF Markup',
    titleVi: 'BLUEBEAM REVU — CỘNG TÁC HỒ SƠ PDF',
    titleEn: 'BLUEBEAM REVU — PDF COLLABORATION',
    descVi: 'Tiêu chuẩn toàn cầu cho kiểm tra bản vẽ, bóc tách khối lượng, đánh dấu phản hồi và làm việc nhóm thời gian thực qua Studio.',
    descEn: 'Global standard for drawing review, quantity takeoffs, markups and real-time Studio collaboration.',
    primaryTo: '/san-pham/bluebeam',
    primaryLabelVi: 'KHÁM PHÁ BLUEBEAM',
    primaryLabelEn: 'EXPLORE BLUEBEAM',
    trialUrl: 'https://www.bluebeam.com/trials/',
    credit: 'Bluebeam Revu 21 · Nemetschek Group',
  },
  {
    src: '/images/wp/revslides/solibri.png',
    logo: '/images/wp/banners/9.svg',
    badge: 'Solibri Office · BIM QA/QC',
    titleVi: 'KIỂM TRA XUNG ĐỘT & CHẤT LƯỢNG MÔ HÌNH BIM',
    titleEn: 'AUTOMATED BIM QUALITY ASSURANCE',
    descVi: 'Phát hiện xung đột (clash detection), kiểm tra tuân thủ quy chuẩn tự động và bóc tách thông tin mô hình IFC chính xác tuyệt đối.',
    descEn: 'Automated clash detection, rule-based model checking and accurate IFC data extraction.',
    primaryTo: '/san-pham/solibri',
    primaryLabelVi: 'KHÁM PHÁ SOLIBRI',
    primaryLabelEn: 'EXPLORE SOLIBRI',
    trialUrl: 'https://www.solibri.com/download-solibri-trial?step=2',
    credit: 'Solibri Office · Nemetschek Group',
  },
  {
    src: '/images/wp/revslides/geo5.svg',
    logo: '/images/wp/banners/10.svg',
    badge: 'GEO5 2026 · 30+ Modules',
    titleVi: 'ĐỊA KỸ THUẬT & NỀN MÓNG GEO5',
    titleEn: 'GEO5 GEOTECHNICAL SUITE',
    descVi: 'Bộ phần mềm phân tích địa kỹ thuật chuẩn Châu Âu: tường chắn, ổn định mái dốc, móng cọc, hố đào sâu và mô hình địa tầng 3D.',
    descEn: 'European geotechnical suite for retaining walls, slope stability, pile foundations, and 3D stratigraphy.',
    primaryTo: '/san-pham/geo5',
    primaryLabelVi: 'KHÁM PHÁ GEO5 2026',
    primaryLabelEn: 'EXPLORE GEO5 2026',
    trialUrl: 'https://www.finesoftware.vn/geotechnical-software/trial-version/',
    credit: 'Fine Software GEO5 2026 · Authorized Partner',
  },
  {
    src: '/images/wp/revslides/shop-drawing.jpg',
    logo: '/images/wp/greends-logo-main.png',
    badge: 'LOD 200–450 · JP / EU',
    titleVi: 'GIA CÔNG BẢN VẼ CHUẨN NHẬT / ÂU',
    titleEn: 'JAPAN & EU SHOP DRAWING',
    descVi: 'Đội ngũ kỹ sư BIM giàu kinh nghiệm triển khai hồ sơ kiến trúc, kết cấu & MEP bằng Archicad và CADEWA cho đối tác trong nước & Nhật Bản.',
    descEn: 'Experienced BIM engineering team delivering LOD 200–450 drawings for domestic and Japanese partners.',
    primaryTo: '/dich-vu/gia-cong-ban-ve',
    primaryLabelVi: 'XEM NĂNG LỰC TRIỂN KHAI',
    primaryLabelEn: 'VIEW CAPABILITIES',
    trialUrl: null,
    credit: 'GreenDS BIM Office · Shop Drawing Outsourcing',
  },
];

const VENDOR_LOGOS = [
  { src: '/images/wp/banners/1.svg', alt: 'Graphisoft Archicad', cls: 'h-20 sm:h-24 max-w-[210px]' },
  { src: '/images/wp/banners/2.svg', alt: 'Graphisoft BIMcloud', cls: 'h-20 sm:h-24 max-w-[210px]' },
  { src: '/images/wp/banners/3.svg', alt: 'Graphisoft BIMx', cls: 'h-20 sm:h-24 max-w-[210px]' },
  { src: '/images/wp/banners/4.svg', alt: 'Catenda', cls: 'h-20 sm:h-24 max-w-[210px]' },
  { src: '/images/wp/banners/9.svg', alt: 'Solibri', cls: 'h-20 sm:h-24 max-w-[210px]' },
  { src: '/images/wp/banners/10.svg', alt: 'GEO5', cls: 'h-16 sm:h-[72px] max-w-[175px]' },
  { src: '/images/wp/banners/12.svg', alt: 'Chaos Enscape', cls: 'h-20 sm:h-24 max-w-[210px]' },
  { src: '/images/wp/banners/13.svg', alt: 'Chaos V-Ray', cls: 'h-20 sm:h-24 max-w-[210px]' },
  { src: '/images/wp/prod_zwcad.png', alt: 'ZWCAD', cls: 'h-7 sm:h-8 max-w-[140px]' },
  { src: '/images/wp/prod_allplan.png', alt: 'Allplan', cls: 'h-7 sm:h-8 max-w-[140px]' },
  { src: '/images/wp/banners/7-1.svg', alt: 'EPTAR', cls: 'h-16 sm:h-[72px] max-w-[175px]' },
];

const CLIENT_LOGOS = [
  { src: '/images/wp/banners/14-1.svg', alt: 'FPT Software' },
  { src: '/images/wp/banners/16-1.svg', alt: 'Kume Design Asia' },
  { src: '/images/wp/banners/22.svg', alt: 'VACS' },
  { src: '/images/wp/banners/12-1.svg', alt: 'NSN' },
  { src: '/images/wp/banners/18-1.svg', alt: 'MiTek' },
  { src: '/images/wp/banners/23.svg', alt: 'SUGIKO' },
  { src: '/images/wp/banners/24.svg', alt: 'EVNPECC4' },
  { src: '/images/wp/banners/25.svg', alt: 'TECCO 2' },
  { src: '/images/wp/banners/15.svg', alt: 'Hoàng Tấn' },
  { src: '/images/wp/banners/19.svg', alt: 'APC' },
  { src: '/images/wp/banners/20.svg', alt: 'STRUCterre' },
  { src: '/images/wp/banners/21.svg', alt: 'BAY Studio' },
  { src: '/images/wp/partners/Khach-hang-GreenDS.svg', alt: 'Sơn Thành' },
  { src: '/images/wp/partners/AHH_Khach-hang-GreenDS.svg', alt: 'AHH' },
  { src: '/images/wp/partners/LaPerle_Logo-1.svg', alt: 'LaPerle' },
  { src: '/images/wp/banners/10-1.svg', alt: 'plan|B' },
  { src: '/images/wp/banners/11-1.svg', alt: 'AAR' },
  { src: '/images/wp/banners/9-1.svg', alt: 'BODC' },
];

export default function HomePage({ lang }) {
  const t = UI_TEXT[lang];
  const cms = useCms();
  const [openFaq, setOpenFaq] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeStep, setActiveStep] = useState(1);
  const newsList = [...cmsPostsToNews(cms, lang), ...(lang === 'vi' ? wpNews.vi : wpNews.en)].slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const mergedProducts = getMergedProducts(PRODUCTS, cms);
  const flagshipProducts = ['archicad', 'enscape', 'zwcad', 'bimcloud', 'geo5', 'v-ray']
    .map((s) => mergedProducts.find((p) => p.slug === s))
    .filter(Boolean);

  return (
    <div className="bg-[#FAF9F6] overflow-x-hidden">
      {/* 1. SPLIT-VIEW ROUNDED HERO BANNER SLIDER (Compact Left · Large Unobstructed Banner Right) */}
      <section className="pt-4 pb-8 px-3 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-white grid grid-cols-1 lg:grid-cols-12 lg:h-[510px]">
          {/* Left Column: Compact Frosted Content Panel (4 cols) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#FAF9F6] via-[#FAF9F6]/92 to-[#ECFDF5]/65 dark:from-[#0E2418] dark:via-[#0B1D13] dark:to-[#112C1D] backdrop-blur-xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200/70 dark:border-emerald-500/20">
            <div className="space-y-3">
              {/* Top Row: Product Logo + Feature Badge */}
              <div className="flex items-center justify-between gap-2">
                <div className="h-12 sm:h-14 flex items-center overflow-visible dark:bg-white dark:px-3 dark:py-1.5 dark:rounded-xl">
                  <img
                    src={HERO_SLIDES[heroSlide].logo}
                    alt={HERO_SLIDES[heroSlide].titleVi}
                    className={`h-full w-auto max-w-[200px] object-contain ${
                      HERO_SLIDES[heroSlide].logo.endsWith('.svg') ? 'scale-110 origin-left' : ''
                    }`}
                  />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/80 dark:bg-emerald-950/80 backdrop-blur-sm border border-slate-200/80 dark:border-emerald-500/30 text-[10px] font-bold text-slate-700 dark:text-emerald-200 shadow-2xs shrink-0">
                  {HERO_SLIDES[heroSlide].badge}
                </span>
              </div>

              {/* Bold Headline */}
              <h1 className="font-display text-xl sm:text-2xl lg:text-[25px] font-extrabold text-slate-900 leading-[1.18] tracking-tight pt-1 text-balance">
                {lang === 'vi' ? HERO_SLIDES[heroSlide].titleVi : HERO_SLIDES[heroSlide].titleEn}
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {lang === 'vi' ? HERO_SLIDES[heroSlide].descVi : HERO_SLIDES[heroSlide].descEn}
              </p>

              {/* 2 Pill CTAs (Solid GreenDS + Outlined) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {HERO_SLIDES[heroSlide].trialUrl ? (
                  <a
                    href={HERO_SLIDES[heroSlide].trialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
                  >
                    {lang === 'vi' ? 'DÙNG THỬ MIỄN PHÍ' : 'TRY FOR FREE'}
                  </a>
                ) : (
                  <Link
                    to="/bao-gia"
                    className="px-4 py-2 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
                  >
                    {lang === 'vi' ? 'LIÊN HỆ' : 'CONTACT US'}
                  </Link>
                )}
                <Link
                  to={HERO_SLIDES[heroSlide].primaryTo}
                  className="px-4 py-2 rounded-full bg-white/75 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-slate-300 dark:border-emerald-400/30 hover:border-[#14532D] text-slate-800 dark:text-white hover:text-[#14532D] text-xs font-bold tracking-wide transition-colors"
                >
                  {lang === 'vi' ? HERO_SLIDES[heroSlide].primaryLabelVi : HERO_SLIDES[heroSlide].primaryLabelEn}
                </Link>
              </div>
            </div>

            {/* Compact Slide Navigation */}
            <div className="pt-4 mt-4 flex items-center justify-between border-t border-slate-200/80">
              <div className="flex items-center gap-1">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setHeroSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full cursor-pointer transition-all ${
                      heroSlide === idx ? 'bg-[#14532D] dark:bg-[#4ADE80] w-5' : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 w-1.5'
                    }`}
                  />
                ))}
                <span className="ml-1.5 text-[11px] font-semibold text-slate-500">
                  {heroSlide + 1}/{HERO_SLIDES.length}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setHeroSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Slide trước"
                  className="w-7 h-7 rounded-full border border-slate-300 bg-white/80 hover:border-[#14532D] text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setHeroSlide((s) => (s + 1) % HERO_SLIDES.length)}
                  aria-label="Slide sau"
                  className="w-7 h-7 rounded-full border border-slate-300 bg-white/80 hover:border-[#14532D] text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Large 100% Unobstructed WordPress Slider Banner (8 cols) */}
          <div className="lg:col-span-8 relative h-[220px] sm:h-[360px] lg:h-full bg-white overflow-hidden">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = heroSlide === idx;
              const isPhoto = slide.src.endsWith('.jpg');
              return (
                <div
                  key={slide.src + idx}
                  className={`absolute inset-0 transition-all duration-700 ease-out flex items-center justify-center bg-white ${
                    isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={slide.titleVi}
                    className={`w-full h-full ${isPhoto ? 'object-cover' : 'object-contain'}`}
                  />
                </div>
              );
            })}

            {/* Bottom-Right Credit Badge */}
            <div className="hidden sm:block absolute bottom-3 right-3 z-20 rounded-lg bg-slate-950/60 backdrop-blur-md text-white px-3 py-1 text-[11px]">
              <div className="font-semibold">{HERO_SLIDES[heroSlide].credit}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOFTWARE VENDOR PARTNERS MARQUEE (Đối tác Bản quyền Chính hãng) */}
      <section className="py-7 border-y border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#14532D]">
            {lang === 'vi' ? 'ĐỐI TÁC BẢN QUYỀN PHẦN MỀM CHÍNH HÃNG' : 'AUTHORIZED SOFTWARE VENDOR PARTNERS'}
          </span>
        </div>
        <div className="relative overflow-hidden logo-surface bg-white dark:bg-white/95 py-3 rounded-2xl max-w-7xl mx-auto">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r from-white dark:from-white/95 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l from-white dark:from-white/95 to-transparent z-10" />
          <div className="animate-marquee items-center gap-10 sm:gap-12">
            {[...VENDOR_LOGOS, ...VENDOR_LOGOS].map((item, i) => (
              <div key={i} className="h-20 sm:h-24 px-3 flex items-center justify-center shrink-0 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300">
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`${item.cls} w-auto object-contain`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 4 ĐIỂM NỔI BẬT GREENDS (Open Editorial Layout — No Box Borders) */}
      <section className="py-16 lg:py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-2">
                {lang === 'vi' ? 'GIÁ TRỊ CỐT LÕI' : 'WHY GREENDS'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                <span className="text-slate-900">{lang === 'vi' ? '4 Điểm Nổi bật ' : '4 Key '}</span>
                <span className="text-slate-400">{lang === 'vi' ? 'tại GreenDS' : 'Advantages'}</span>
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              {lang === 'vi'
                ? 'Thành lập từ 2015 — đồng hành cùng doanh nghiệp Kiến trúc & Xây dựng với bản quyền chính hãng và hỗ trợ kỹ thuật chuyên sâu.'
                : 'Founded in 2015 — empowering AEC firms with genuine software licenses and certified technical support.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {(lang === 'vi' ? COMPANY_INFO.highlightsVi : COMPANY_INFO.highlightsEn).map((h, i) => {
              const Icon = HIGHLIGHT_ICONS[i] || BadgeCheck;
              return (
                <div key={h.title} className="pt-6 border-t-2 border-slate-200 hover:border-[#16A34A] transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Icon className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <span className="font-display text-2xl font-bold text-slate-300 dark:text-slate-600">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                    {h.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </section>

      {/* 4. TWO-TONE EDITORIAL SECTION — GIẢI THƯỞNG & NIỀM TIN */}
      <section className="py-18 sm:py-20 border-t border-slate-200/70">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight">
              <span className="text-slate-900">
                {lang === 'vi' ? 'Được tin dùng bởi ' : 'Trusted by '}
              </span>
              <span className="text-slate-400">
                {lang === 'vi' ? 'Các Doanh nghiệp Kiến trúc Hàng đầu' : "Vietnam's Leading AEC Firms"}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 shrink-0">
              {lang === 'vi'
                ? 'Đồng hành chuyển đổi số BIM từ năm 2015.'
                : 'Empowering BIM transformation since 2015.'}
            </p>
          </div>

          {/* 2 Spacious Feature Cards (Full 12-Col Width) */}
          <div className="grid lg:grid-cols-12 gap-7 items-stretch">
            {/* Quote Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <Quote className="w-10 h-10 text-[#16A34A]/35" />
              <p className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed">
                {lang === 'vi'
                  ? '“Suốt những năm qua GreenDS là địa chỉ uy tín được các tập đoàn lớn như FPT, AWAY GROUP, VACS, VMTs, TODA… tin tưởng lựa chọn trong chuyển đổi số BIM & Archicad.”'
                  : '“GreenDS has been the trusted BIM & Archicad partner for leading enterprises including FPT, AWAY GROUP, VACS, VMTs, and TODA.”'}
              </p>
              <div className="pt-3 border-t border-slate-100 text-sm font-bold text-[#14532D]">
                — {lang === 'vi' ? 'Hồ sơ Năng lực GreenDS (từ 2015)' : 'GreenDS Track Record (since 2015)'}
              </div>
            </div>

            {/* Award & Certificate Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 sm:p-10 grid sm:grid-cols-12 gap-7 items-center">
              <div className="sm:col-span-5">
                <img
                  src="/images/wp/banners/Chung-nhang-best-seller-2018.jpg"
                  alt="Chứng nhận Best Seller Châu Á 2018 - Graphisoft"
                  className="w-full aspect-[4/3] object-cover rounded-2xl border border-slate-200 shadow-md"
                />
              </div>
              <div className="sm:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-[#14532D]">
                  🏆 GRAPHISOFT Asia Best Seller 2018
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  {lang === 'vi'
                    ? 'Vinh danh Best Seller khu vực Châu Á'
                    : 'Honored as Asia Best Seller'}
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  {lang === 'vi'
                    ? 'Năm 2018, GreenDS tự hào được hãng GRAPHISOFT trao tặng danh hiệu Best Seller khu vực Châu Á — khẳng định uy tín và năng lực kỹ thuật hàng đầu.'
                    : 'In 2018, GreenDS was honored by GRAPHISOFT as Best Seller in Asia — affirming our technical excellence.'}
                </p>
                <div className="text-sm font-semibold text-[#16A34A]">
                  {lang === 'vi' ? '✓ Official Partner cao nhất tại Việt Nam' : '✓ Highest-tier Official Partner in Vietnam'}
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: 2-Row Opposing Marquee Enterprise Clients */}
          <div className="pt-12 border-t border-slate-200/80">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A]">
                {lang === 'vi' ? 'DOANH NGHIỆP TIN TƯỞNG LỰA CHỌN GREENDS' : 'TRUSTED BY LEADING ENTERPRISES'}
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                {lang === 'vi' ? 'Khách hàng & Đối tác Doanh nghiệp' : 'Enterprise Clients'}
              </h3>
              <p className="text-sm sm:text-base text-slate-600">
                {lang === 'vi'
                  ? 'Từ phần mềm bản quyền chính hãng đến hỗ trợ kỹ thuật chuyên sâu, GreenDS đồng hành cùng doanh nghiệp trong quá trình triển khai và sử dụng.'
                  : 'From genuine software licensing to dedicated technical support, GreenDS partners with firms across every stage of deployment.'}
              </p>
            </div>

            <div className="relative overflow-hidden logo-surface bg-white dark:bg-white/95 py-6 rounded-2xl space-y-7">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white dark:from-white/95 to-transparent z-10" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white dark:from-white/95 to-transparent z-10" />

              {/* Row A -> Left */}
              <div className="animate-marquee items-center gap-12 sm:gap-14">
                {[...CLIENT_LOGOS.slice(0, 9), ...CLIENT_LOGOS.slice(0, 9)].map((c, i) => (
                  <div key={i} className="h-24 px-3 flex items-center justify-center shrink-0">
                    <img
                      src={c.src}
                      alt={c.alt}
                      className="h-20 sm:h-24 max-w-[220px] w-auto object-contain opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>

              {/* Row B -> Right */}
              <div className="animate-marquee-reverse items-center gap-12 sm:gap-14">
                {[...CLIENT_LOGOS.slice(9), ...CLIENT_LOGOS.slice(9)].map((c, i) => (
                  <div key={i} className="h-24 px-3 flex items-center justify-center shrink-0">
                    <img
                      src={c.src}
                      alt={c.alt}
                      className="h-20 sm:h-24 max-w-[220px] w-auto object-contain opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: 2-Column Editorial HTV9 Video Feature (Compact & Balanced) */}
          <div className="pt-12 border-t border-slate-200/80 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A]">
                {lang === 'vi' ? 'PHÓNG SỰ TRUYỀN HÌNH HTV9 HD' : 'HTV9 TELEVISION FEATURE'}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight text-balance">
                {lang === 'vi'
                  ? 'Ứng dụng BIM thực tiễn cùng GreenDS & Archicad'
                  : 'Practical BIM Implementation with GreenDS & Archicad'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{lang === 'vi' ? 'Chuyển giao công nghệ BIM & OpenBIM thực chiến cho doanh nghiệp Việt.' : 'Hands-on BIM & OpenBIM technology transfer for Vietnamese AEC firms.'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{lang === 'vi' ? 'Đào tạo nhân lực Kiến trúc & Kết cấu chuẩn Graphisoft.' : 'Graphisoft-certified training for architects and engineers.'}</span>
                </li>
              </ul>
              <div className="pt-1">
                <Link
                  to="/ve-greends"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:text-[#16A34A] transition-colors"
                >
                  {lang === 'vi' ? 'Tìm hiểu thêm về GreenDS' : 'Learn more about GreenDS'} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 max-w-4xl w-full">
              <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
                <iframe
                  src="https://www.youtube.com/embed/G-A79KKpSss"
                  title="Phóng sự HTV9 GreenDS Archicad BIM"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. FLAGSHIP SOFTWARE CATALOG GRID */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              <span className="text-slate-900">{lang === 'vi' ? 'Phần mềm ' : 'Flagship '}</span>
              <span className="text-slate-400">{lang === 'vi' ? 'Bản quyền Chính hãng' : 'Licensed Software'}</span>
            </h2>
            <Link to="/san-pham" className="text-sm font-semibold text-[#14532D] hover:text-[#16A34A] flex items-center gap-1">
              {t.solutionsViewAll}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flagshipProducts.map((p) => {
              const imgSrc = wpProductImages[p.slug] || '/images/after_render.jpg';
              const isPhoto = imgSrc.endsWith('.jpg');
              return (
                <div
                  key={p.slug}
                  className="group bg-[#FAF9F6] rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#16A34A] hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/9] w-full bg-white border-b border-slate-100 overflow-hidden flex items-center justify-center">
                      <img
                        src={imgSrc}
                        alt={`${p.name} ${p.version || ''}`}
                        className={`w-full h-full ${isPhoto ? 'object-cover' : 'object-contain'} group-hover:scale-[1.03] transition-transform duration-300`}
                      />
                    </div>
                    <div className="p-5 pb-3">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#14532D]/80">
                          {p.vendor}
                        </span>
                        {(p.badgeVi || p.badgeEn) ? (
                          <span className="px-2 py-0.5 rounded-md bg-green-100 text-[#14532D] text-[11px] font-bold">
                            {lang === 'vi' ? p.badgeVi : p.badgeEn}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                            {lang === 'vi' ? 'Chính hãng' : 'Official'}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 mb-1.5">
                        {p.name} {p.version || ''}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {lang === 'vi' ? p.summaryVi : p.summaryEn}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-slate-200/60 flex items-center justify-between">
                    <Link to={`/san-pham/${p.slug}`} className="text-xs font-semibold text-slate-700 hover:text-[#14532D] flex items-center gap-1">
                      {lang === 'vi' ? 'Xem chi tiết' : 'Details'} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link to={`/bao-gia?type=quote&product=${p.slug}`} className="text-xs font-bold text-[#16A34A] hover:underline">
                      {lang === 'vi' ? 'Liên hệ →' : 'Contact →'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Solution Suites Row */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCT_GROUPS.map((grp) => {
              const Icon = GROUP_ICONS[grp.icon];
              const count = PRODUCTS.filter((p) => p.group === grp.id).length;
              return (
                <Link
                  key={grp.id}
                  to={`/san-pham?group=${grp.id}`}
                  className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#FAF9F6] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-green-100 text-[#14532D] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-slate-900 text-sm group-hover:text-[#16A34A]">
                      {lang === 'vi' ? grp.nameVi : grp.nameEn}
                    </div>
                    <div className="text-xs text-slate-500">{count} {lang === 'vi' ? 'sản phẩm' : 'products'}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>
      </section>

      {/* 6. BEFORE / AFTER SLIDER */}
      <section className="py-16">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              <span className="text-slate-900">{lang === 'vi' ? 'So sánh Trực quan ' : 'Interactive '}</span>
              <span className="text-slate-400">Before / After</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1.5">{t.compareDesc}</p>
          </div>

          <BeforeAfterSlider
            beforeImg="/images/before_bim.jpg"
            afterImg="/images/after_render.jpg"
            beforeLabel={lang === 'vi' ? 'BEFORE · Mô hình BIM / CAD' : 'BEFORE · BIM / CAD Model'}
            afterLabel={lang === 'vi' ? 'AFTER · Render Thực tế 3D' : 'AFTER · Photorealistic 3D Render'}
          />
        </ScrollReveal>
      </section>

      {/* 7. SERVICES & NEWS */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* IGNITE + Competition Banner */}
          <div className="rounded-2xl bg-[#14532D] p-7 sm:p-9 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-green-300 mb-1">
                EVENTS &amp; COMMUNITY
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">{t.igniteTitle}</h3>
              <p className="text-green-100 text-sm mt-1.5 max-w-2xl">{t.igniteDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/cuoc-thi-bim"
                className="px-5 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white font-semibold text-sm hover:bg-white/25"
              >
                {lang === 'vi' ? 'Cuộc thi Archicad BIM' : 'BIM Competition'}
              </Link>
              <a
                href={COMPANY_INFO.igniteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#14532D] font-bold text-sm hover:bg-green-50"
              >
                {t.igniteCta} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* News */}
          <div>
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-display text-3xl font-bold tracking-tight">
                <span className="text-slate-900">{lang === 'vi' ? 'Tin tức ' : 'Latest '}</span>
                <span className="text-slate-400">{lang === 'vi' ? '& Sự kiện' : '& Events'}</span>
              </h2>
              <Link to="/tin-tuc" className="text-sm font-semibold text-[#14532D] hover:text-[#16A34A]">
                {t.newsAll}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {newsList.map((post) => (
                <Link
                  key={post.id}
                  to={`/tin-tuc/${post.slug}`}
                  className="group bg-[#FAF9F6] rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#16A34A] transition-all flex flex-col justify-between"
                >
                  <div>
                    {post.image && (
                      <div className="h-44 w-full overflow-hidden bg-slate-100">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-5 pb-4">
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
                        <span className="font-semibold text-[#16A34A]">{post.categories[0] || 'GreenDS'}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                      </div>
                      <h3 className="font-display font-bold text-slate-900 text-base leading-snug mb-2 line-clamp-2">
                        {cleanHomeTitle(post.title)}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2">{cleanPostExcerpt(post.excerpt)}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-4 text-xs font-semibold text-[#14532D]">
                    {lang === 'vi' ? 'Đọc tiếp →' : 'Read more →'}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-center mb-8 tracking-tight">
            <span className="text-slate-900">{lang === 'vi' ? 'Câu hỏi ' : 'Frequently Asked '}</span>
            <span className="text-slate-400">{lang === 'vi' ? 'Thường gặp' : 'Questions'}</span>
          </h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-2xl px-6">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-slate-900 text-sm sm:text-base hover:text-[#16A34A] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-5 h-5 text-[#16A34A] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <div className="pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-14 bg-[#14532D] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-display text-3xl font-bold text-balance">{t.ctaBannerTitle}</h2>
          <p className="text-green-100 text-sm sm:text-base max-w-2xl mx-auto text-balance">{t.ctaBannerDesc}</p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link to="/bao-gia" className="cta-contact-btn logo-surface logo-text-dark px-8 py-4 rounded-2xl bg-white text-[#14532D] font-display font-extrabold text-base tracking-wide shadow-lg hover:bg-green-50">
              {t.btnQuote}
            </Link>
            <a href={`tel:${COMPANY_INFO.hotlineRaw}`} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/35 text-white font-semibold text-sm hover:bg-white/10">
              <Phone className="w-4 h-4" /> {COMPANY_INFO.hotline}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
