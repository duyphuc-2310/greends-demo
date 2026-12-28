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
import RevealOnScroll from '../components/ui/RevealOnScroll';
import SoftwareCard from '../components/SoftwareCard';
import BrandLogo from '../components/BrandLogo';
import { PRODUCT_GROUPS, PRODUCTS } from '../data/products';
import { useCms, getMergedProducts, cmsPostsToNews, getPartnerLogos } from '../data/cmsStore';
import { UI_TEXT, COMPANY_INFO } from '../data/translations';
import wpNews from '../data/wpNews.json';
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
    logoClass: 'h-9 sm:h-10 max-w-[175px]',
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
    logo: '/images/wp/hero-logos/archicad.svg',
    logoClass: 'h-9 sm:h-10 max-w-[180px]',
    badge: 'Archicad · AI-enabled BIM',
    titleVi: 'BEST DESIGN EXPERIENCE',
    titleEn: 'BEST DESIGN EXPERIENCE',
    descVi: 'Giải phóng sáng tạo với Archicad — phần mềm BIM kiến trúc hàng đầu thế giới từ ý tưởng thiết kế đến hồ sơ thi công và BIMx.',
    descEn: 'Unleash your creativity with Archicad — trusted OpenBIM tools from concept to delivery.',
    primaryTo: '/san-pham/archicad',
    primaryLabelVi: 'KHÁM PHÁ ARCHICAD',
    primaryLabelEn: 'EXPLORE ARCHICAD',
    trialUrl: 'https://graphisoft.com/try-archicad',
    credit: 'Graphisoft Archicad · Official Partner Vietnam',
  },
  {
    src: '/images/wp/revslides/products-2.svg',
    logo: '/images/wp/hero-logos/chaos-enscape.svg',
    logoClass: 'h-9 sm:h-10 max-w-[185px]',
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
    logo: '/images/wp/hero-logos/catenda.svg',
    logoClass: 'h-8 sm:h-9 max-w-[180px]',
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
    logoClass: 'h-7 sm:h-8 max-w-[165px]',
    badge: 'ZWCAD · 100% DWG',
    titleVi: 'ZWCAD — NHANH & TIẾT KIỆM',
    titleEn: 'ZWCAD — FAST & DWG NATIVE',
    descVi: 'Giải pháp CAD 2D/3D tương thích hoàn toàn file DWG, giao diện quen thuộc và hỗ trợ bản quyền vĩnh viễn tối ưu chi phí cho doanh nghiệp.',
    descEn: '100% DWG-compatible 2D/3D CAD with familiar UI and cost-effective perpetual licensing.',
    primaryTo: '/san-pham/zwcad',
    primaryLabelVi: 'CHI TIẾT ZWCAD',
    primaryLabelEn: 'EXPLORE ZWCAD',
    trialUrl: 'https://www.zwsoft.com/product/zwcad/download',
    credit: 'ZWSOFT ZWCAD · Authorized Partner',
  },
  {
    src: '/images/wp/revslides/greends-main.svg',
    logo: '/images/wp/hero-logos/bluebeam.png',
    logoClass: 'h-7 sm:h-8 max-w-[180px]',
    badge: 'Bluebeam Revu · PDF Markup',
    titleVi: 'BLUEBEAM REVU — CỘNG TÁC HỒ SƠ PDF',
    titleEn: 'BLUEBEAM REVU — PDF COLLABORATION',
    descVi: 'Tiêu chuẩn toàn cầu cho kiểm tra bản vẽ, bóc tách khối lượng, đánh dấu phản hồi và làm việc nhóm thời gian thực qua Studio.',
    descEn: 'Global standard for drawing review, quantity takeoffs, markups and real-time Studio collaboration.',
    primaryTo: '/san-pham/bluebeam',
    primaryLabelVi: 'KHÁM PHÁ BLUEBEAM',
    primaryLabelEn: 'EXPLORE BLUEBEAM',
    trialUrl: 'https://www.bluebeam.com/trials/',
    credit: 'Bluebeam Revu · Nemetschek Group',
  },
  {
    src: '/images/wp/revslides/solibri.png',
    logo: '/images/wp/hero-logos/solibri.svg',
    logoClass: 'h-9 sm:h-10 max-w-[180px]',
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
    logo: '/images/wp/hero-logos/geo5.svg',
    logoClass: 'h-6 sm:h-7 max-w-[135px]',
    badge: 'GEO5 · 30+ Modules',
    titleVi: 'ĐỊA KỸ THUẬT & NỀN MÓNG GEO5',
    titleEn: 'GEO5 GEOTECHNICAL SUITE',
    descVi: 'Bộ phần mềm phân tích địa kỹ thuật chuẩn Châu Âu: tường chắn, ổn định mái dốc, móng cọc, hố đào sâu và mô hình địa tầng 3D.',
    descEn: 'European geotechnical suite for retaining walls, slope stability, pile foundations, and 3D stratigraphy.',
    primaryTo: '/san-pham/geo5',
    primaryLabelVi: 'KHÁM PHÁ GEO5',
    primaryLabelEn: 'EXPLORE GEO5',
    trialUrl: 'https://www.finesoftware.vn/geotechnical-software/trial-version/',
    credit: 'Fine Software GEO5 · Authorized Partner',
  },
  {
    src: '/images/wp/revslides/shop-drawing.jpg',
    logo: '/images/wp/greends-logo-main.png',
    logoClass: 'h-9 sm:h-10 max-w-[175px]',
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
  { src: '/images/wp/hero-logos/archicad.svg', alt: 'Graphisoft Archicad' },
  { src: '/images/wp/hero-logos/bimcloud.svg', alt: 'Graphisoft BIMcloud' },
  { src: '/images/wp/hero-logos/bimx.svg', alt: 'Graphisoft BIMx' },
  { src: '/images/wp/hero-logos/catenda.svg', alt: 'Catenda' },
  { src: '/images/wp/hero-logos/solibri.svg', alt: 'Solibri' },
  { src: '/images/wp/hero-logos/geo5.svg', alt: 'GEO5' },
  { src: '/images/wp/hero-logos/chaos-enscape.svg', alt: 'Chaos Enscape' },
  { src: '/images/wp/hero-logos/chaos-vray.svg', alt: 'Chaos V-Ray' },
  { src: '/images/wp/prod_zwcad.png', alt: 'ZWCAD' },
  { src: '/images/wp/prod_allplan.png', alt: 'Allplan' },
  { src: '/images/wp/hero-logos/bluebeam.png', alt: 'Bluebeam' },
  { src: '/images/wp/hero-logos/eptar.svg', alt: 'EPTAR' },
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

  const vendorLogos = getPartnerLogos(cms, 'software_partner', VENDOR_LOGOS);
  const clientLogos = getPartnerLogos(cms, 'enterprise_client', CLIENT_LOGOS);
  const clientMid = Math.max(1, Math.ceil(clientLogos.length / 2));
  const clientRowA = clientLogos.slice(0, clientMid);
  const clientRowB = clientLogos.slice(clientMid).length > 0 ? clientLogos.slice(clientMid) : clientRowA;
  const homePromo = cms?.homePromo;
  const showHomePromo = homePromo ? homePromo.enabled !== false : true;
  const promoTag = (lang === 'vi' ? homePromo?.tagVi : homePromo?.tagEn) || 'EVENTS & COMMUNITY';
  const promoTitle = (lang === 'vi' ? homePromo?.titleVi : homePromo?.titleEn) || t.igniteTitle;
  const promoDesc = (lang === 'vi' ? homePromo?.descVi : homePromo?.descEn) || t.igniteDesc;
  const promoCta = (lang === 'vi' ? homePromo?.ctaVi : homePromo?.ctaEn) || t.igniteCta.replace(/\s*↗\s*$/, '');
  const promoLink = homePromo?.link || COMPANY_INFO.igniteUrl;
  const promoIsExternal = /^https?:\/\//i.test(promoLink);

  return (
    <div className="bg-white overflow-x-hidden">
      {/* 1. SPLIT-VIEW ROUNDED HERO BANNER SLIDER (Clean Cool White Surface) */}
      <section className="pt-5 pb-8 px-3 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1440px] mx-auto rounded-3xl overflow-hidden shadow-lg shadow-slate-900/5 border border-slate-200 bg-white grid grid-cols-1 lg:grid-cols-12 lg:h-[510px]">
          {/* Left Column: Compact Cool Frosted Content Panel (4 cols) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#F8FAF9] via-[#FFFFFF] to-[#EDF5F0]/75 dark:from-[#0E2418] dark:via-[#0B1D13] dark:to-[#112C1D] backdrop-blur-xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-emerald-500/20">
            <div className="space-y-3">
              {/* Top Row: Fixed-Height Optically Calibrated Logo Slot + Feature Badge */}
              <div className="flex items-center justify-between gap-3">
                <div className="h-11 sm:h-12 flex items-center justify-start min-w-0">
                  <BrandLogo
                    src={HERO_SLIDES[heroSlide].logo}
                    alt={HERO_SLIDES[heroSlide].titleVi}
                    loading="eager"
                    className={`${HERO_SLIDES[heroSlide].logoClass || 'h-9 sm:h-10 max-w-[175px]'} w-auto object-contain object-left transition-opacity duration-300`}
                  />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E8F5EC] dark:bg-emerald-950/80 border border-[#D1E3D8] dark:border-emerald-500/30 text-[10px] font-bold text-[#166534] dark:text-emerald-200 shrink-0">
                  {HERO_SLIDES[heroSlide].badge}
                </span>
              </div>

              {/* Bold Headline */}
              <h1 className="font-display text-xl sm:text-2xl lg:text-[25px] font-extrabold text-[#0F172A] leading-[1.18] tracking-tight pt-1 text-balance">
                {lang === 'vi' ? HERO_SLIDES[heroSlide].titleVi : HERO_SLIDES[heroSlide].titleEn}
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {lang === 'vi' ? HERO_SLIDES[heroSlide].descVi : HERO_SLIDES[heroSlide].descEn}
              </p>

              {/* 2 Pill CTAs (Solid Emerald #15803D + Outlined) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {HERO_SLIDES[heroSlide].trialUrl ? (
                  <a
                    href={HERO_SLIDES[heroSlide].trialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
                  >
                    {lang === 'vi' ? 'DÙNG THỬ MIỄN PHÍ' : 'TRY FOR FREE'}
                  </a>
                ) : (
                  <Link
                    to="/bao-gia"
                    className="px-4 py-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
                  >
                    {lang === 'vi' ? 'LIÊN HỆ' : 'CONTACT US'}
                  </Link>
                )}
                <Link
                  to={HERO_SLIDES[heroSlide].primaryTo}
                  className="px-4 py-2 rounded-full bg-white dark:bg-white/10 hover:bg-[#F8FAF9] dark:hover:bg-white/20 border border-slate-300 dark:border-emerald-400/30 hover:border-[#15803D] text-[#0F172A] dark:text-white hover:text-[#15803D] text-xs font-bold tracking-wide transition-colors"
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
                      heroSlide === idx ? 'bg-[#15803D] dark:bg-emerald-400 w-5' : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 w-1.5'
                    }`}
                  />
                ))}
                <span className="ml-1.5 text-[11px] font-semibold text-[#64748B]">
                  {heroSlide + 1}/{HERO_SLIDES.length}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setHeroSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Slide trước"
                  className="w-7 h-7 rounded-full border border-slate-300 bg-white hover:border-[#15803D] text-slate-700 hover:text-[#15803D] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setHeroSlide((s) => (s + 1) % HERO_SLIDES.length)}
                  aria-label="Slide sau"
                  className="w-7 h-7 rounded-full border border-slate-300 bg-white hover:border-[#15803D] text-slate-700 hover:text-[#15803D] flex items-center justify-center cursor-pointer transition-colors"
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
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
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

      {/* 2. SOFTWARE VENDOR PARTNERS MARQUEE (#FFFFFF Surface) */}
      <section className="py-7 border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#15803D]">
            {lang === 'vi' ? 'ĐỐI TÁC BẢN QUYỀN PHẦN MỀM CHÍNH HÃNG' : 'AUTHORIZED SOFTWARE VENDOR PARTNERS'}
          </span>
        </div>
        <div className="relative overflow-hidden logo-surface bg-white dark:bg-white/95 py-3 rounded-2xl max-w-7xl mx-auto">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r from-white dark:from-white/95 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l from-white dark:from-white/95 to-transparent z-10" />
          <div className="animate-marquee hover:[animation-play-state:paused] items-center">
            {[...vendorLogos, ...vendorLogos].map((item, i) => {
              const srcLower = String(item.src || '').toLowerCase();
              const isWideWordmark = /allplan|zwcad|geo5/.test(srcLower);
              const isSquareIcon = /eptar/.test(srcLower);
              const imgCls = isWideWordmark
                ? 'h-6 sm:h-7 max-w-[140px]'
                : isSquareIcon
                  ? 'h-8 sm:h-9 max-w-[72px]'
                  : 'h-9 sm:h-10 max-w-[165px]';
              return (
                <div key={i} className="h-16 sm:h-20 px-7 sm:px-9 border-r border-slate-200/80 flex items-center justify-center shrink-0 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${imgCls} w-auto object-contain`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 4 ĐIỂM NỔI BẬT GREENDS (#F4F7F5 Soft Cool Slate Surface) */}
      <section className="py-16 lg:py-20 bg-[#F4F7F5] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D] mb-2">
                {lang === 'vi' ? 'GIÁ TRỊ CỐT LÕI' : 'WHY GREENDS'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                <span className="font-light text-[#0F172A]">{lang === 'vi' ? '4 Điểm Nổi bật ' : '4 Key '}</span>
                <span className="font-bold text-[#15803D]">{lang === 'vi' ? 'tại GreenDS' : 'Advantages'}</span>
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              {lang === 'vi'
                ? 'Thành lập từ 2015 — đồng hành cùng doanh nghiệp Kiến trúc & Xây dựng với bản quyền chính hãng và hỗ trợ kỹ thuật chuyên sâu.'
                : 'Founded in 2015 — empowering AEC firms with genuine software licenses and certified technical support.'}
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {(lang === 'vi' ? COMPANY_INFO.highlightsVi : COMPANY_INFO.highlightsEn).map((h, i) => {
              const Icon = HIGHLIGHT_ICONS[i] || BadgeCheck;
              return (
                <RevealOnScroll key={h.title} delay={i * 90}>
                  <div className="pt-6 border-t-2 border-slate-200 hover:border-[#15803D] transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#E8F5EC] text-[#15803D] dark:text-emerald-400 flex items-center justify-center">
                        <Icon className="w-6 h-6" strokeWidth={1.75} />
                      </div>
                      <span className="font-display text-2xl font-bold text-[#CBD5E1] dark:text-slate-600">0{i + 1}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                      {h.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {h.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DOANH NGHIỆP TIN DÙNG & GIẢI THƯỞNG (#FFFFFF Primary Surface + #F8FAF9 Cards) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header Row */}
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight">
              <span className="font-light text-[#0F172A]">
                {lang === 'vi' ? 'Được tin dùng bởi ' : 'Trusted by '}
              </span>
              <span className="font-bold text-[#15803D]">
                {lang === 'vi' ? 'Các Doanh nghiệp Kiến trúc Hàng đầu' : "Vietnam's Leading AEC Firms"}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#475569] shrink-0">
              {lang === 'vi'
                ? 'Đồng hành chuyển đổi số BIM từ năm 2015.'
                : 'Empowering BIM transformation since 2015.'}
            </p>
          </RevealOnScroll>

          {/* 2 Spacious Feature Cards (#F8FAF9 Subtle Card Surface) */}
          <div className="grid lg:grid-cols-12 gap-7 items-stretch">
            {/* Quote Card */}
            <RevealOnScroll className="lg:col-span-5">
              <div className="h-full bg-[#F8FAF9] rounded-2xl lg:rounded-3xl border border-slate-200 ring-1 ring-slate-900/5 shadow-lg shadow-emerald-950/5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <Quote className="w-10 h-10 text-[#15803D]/30" />
                <p className="text-lg sm:text-xl font-medium text-[#0F172A] leading-relaxed border-l-4 border-[#15803D] pl-5">
                  {lang === 'vi'
                    ? '“Suốt những năm qua GreenDS là địa chỉ uy tín được các tập đoàn lớn như FPT, AWAY GROUP, VACS, VMTs, TODA… tin tưởng lựa chọn trong chuyển đổi số BIM & Archicad.”'
                    : '“GreenDS has been the trusted BIM & Archicad partner for leading enterprises including FPT, AWAY GROUP, VACS, VMTs, and TODA.”'}
                </p>
                <div className="pt-3 border-t border-slate-200 text-sm font-bold text-[#15803D]">
                  — {lang === 'vi' ? 'Hồ sơ Năng lực GreenDS (từ 2015)' : 'GreenDS Track Record (since 2015)'}
                </div>
              </div>
            </RevealOnScroll>

            {/* Award & Certificate Card */}
            <RevealOnScroll delay={100} className="lg:col-span-7">
              <div className="h-full bg-[#F8FAF9] rounded-2xl lg:rounded-3xl border border-slate-200 ring-1 ring-slate-900/5 shadow-lg shadow-emerald-950/5 p-8 sm:p-10 grid sm:grid-cols-12 gap-7 items-center">
                <div className="sm:col-span-5 logo-surface bg-white border border-slate-200 rounded-xl p-2 aspect-[4/3] flex items-center justify-center shadow-sm">
                  <img
                    src="/images/wp/banners/Chung-nhang-best-seller-2018.jpg"
                    alt="Chứng nhận Best Seller Châu Á 2018 - Graphisoft"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="sm:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8F5EC] border border-[#D1E3D8] text-xs sm:text-sm font-bold text-[#166534]">
                    🏆 GRAPHISOFT Asia Best Seller 2018
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug">
                    {lang === 'vi'
                      ? 'Vinh danh Best Seller khu vực Châu Á'
                      : 'Honored as Asia Best Seller'}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {lang === 'vi'
                      ? 'Năm 2018, GreenDS tự hào được hãng GRAPHISOFT trao tặng danh hiệu Best Seller khu vực Châu Á — khẳng định uy tín và năng lực kỹ thuật hàng đầu.'
                      : 'In 2018, GreenDS was honored by GRAPHISOFT as Best Seller in Asia — affirming our technical excellence.'}
                  </p>
                  <div className="text-sm font-semibold text-[#15803D]">
                    {lang === 'vi' ? '✓ Official Partner cao nhất tại Việt Nam' : '✓ Highest-tier Official Partner in Vietnam'}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4B. LOGO KHÁCH HÀNG + VIDEO GIỚI THIỆU HTV9 (#F4F7F5 Unified Trust Section) */}
      <section className="py-16 sm:py-20 bg-[#F4F7F5] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Enterprise Clients Marquee */}
          <RevealOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
                {lang === 'vi' ? 'DOANH NGHIỆP TIN TƯỞNG LỰA CHỌN GREENDS' : 'TRUSTED BY LEADING ENTERPRISES'}
              </div>
              <h3 className="font-display text-3xl sm:text-4xl text-[#0F172A]">
                <span className="font-light">{lang === 'vi' ? 'Khách hàng & ' : 'Enterprise '}</span>
                <span className="font-bold text-[#15803D]">{lang === 'vi' ? 'Đối tác Doanh nghiệp' : 'Clients'}</span>
              </h3>
              <p className="text-sm sm:text-base text-[#475569]">
                {lang === 'vi'
                  ? 'Từ phần mềm bản quyền chính hãng đến hỗ trợ kỹ thuật chuyên sâu, GreenDS đồng hành cùng doanh nghiệp trong quá trình triển khai và sử dụng.'
                  : 'From genuine software licensing to dedicated technical support, GreenDS partners with firms across every stage of deployment.'}
              </p>
            </div>

            <div className="relative overflow-hidden logo-surface bg-white dark:bg-white/95 border border-slate-200/80 py-6 rounded-2xl space-y-6 shadow-xs">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-white/95 to-transparent z-10" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-white/95 to-transparent z-10" />

              {/* Row A -> Left */}
              <div className="animate-marquee hover:[animation-play-state:paused] items-center">
                {[...clientRowA, ...clientRowA].map((c, i) => {
                  const isBannerSvg = /\/images\/wp\/(banners|partners)\/.+\.svg$/i.test(c.src || '');
                  return (
                    <div key={i} className="h-20 px-8 sm:px-10 border-r border-slate-200/80 flex items-center justify-center shrink-0">
                      <img
                        src={c.src}
                        alt={c.alt}
                        loading="lazy"
                        decoding="async"
                        className={`${isBannerSvg ? 'h-16 sm:h-20 max-w-[200px]' : 'max-h-12 sm:max-h-14 max-w-[165px]'} w-auto object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300`}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Row B -> Right */}
              <div className="animate-marquee-reverse hover:[animation-play-state:paused] items-center">
                {[...clientRowB, ...clientRowB].map((c, i) => {
                  const isBannerSvg = /\/images\/wp\/(banners|partners)\/.+\.svg$/i.test(c.src || '');
                  return (
                    <div key={i} className="h-20 px-8 sm:px-10 border-r border-slate-200/80 flex items-center justify-center shrink-0">
                      <img
                        src={c.src}
                        alt={c.alt}
                        loading="lazy"
                        decoding="async"
                        className={`${isBannerSvg ? 'h-16 sm:h-20 max-w-[200px]' : 'max-h-12 sm:max-h-14 max-w-[165px]'} w-auto object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          {/* 2-Column Editorial HTV9 Video Feature */}
          <RevealOnScroll className="pt-12 border-t border-slate-200 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
                {lang === 'vi' ? 'PHÓNG SỰ TRUYỀN HÌNH HTV9 HD' : 'HTV9 TELEVISION FEATURE'}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight text-balance">
                {lang === 'vi'
                  ? 'Ứng dụng BIM thực tiễn cùng GreenDS & Archicad'
                  : 'Practical BIM Implementation with GreenDS & Archicad'}
              </h3>
              <ul className="space-y-2 text-sm text-[#475569] leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{lang === 'vi' ? 'Chuyển giao công nghệ BIM & OpenBIM thực chiến cho doanh nghiệp Việt.' : 'Hands-on BIM & OpenBIM technology transfer for Vietnamese AEC firms.'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{lang === 'vi' ? 'Đào tạo nhân lực Kiến trúc & Kết cấu chuẩn Graphisoft.' : 'Graphisoft-certified training for architects and engineers.'}</span>
                </li>
              </ul>
              <div className="pt-1">
                <Link
                  to="/ve-greends"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-[#15803D] hover:text-[#166534] transition-colors"
                >
                  <span>{lang === 'vi' ? 'Tìm hiểu thêm về GreenDS' : 'Learn more about GreenDS'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 max-w-4xl w-full">
              <div className="aspect-video w-full rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl shadow-emerald-950/10 ring-1 ring-slate-900/5 bg-slate-900">
                <iframe
                  src="https://www.youtube.com/embed/G-A79KKpSss"
                  title="Phóng sự HTV9 GreenDS Archicad BIM"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. FLAGSHIP SOFTWARE CATALOG GRID (Airy Light Gradient #EDF5F0 -> #F8FAF9) */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-[#EDF5F0] to-[#F8FAF9] border-t border-emerald-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D] mb-2">
                {lang === 'vi' ? 'DANH MỤC GIẢI PHÁP' : 'SOFTWARE PORTFOLIO'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                <span className="font-light text-[#0F172A]">{lang === 'vi' ? 'Phần mềm ' : 'Flagship '}</span>
                <span className="font-bold text-[#15803D]">{lang === 'vi' ? 'Bản quyền Chính hãng' : 'Licensed Software'}</span>
              </h2>
            </div>
            <Link
              to="/san-pham"
              className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#0F172A] border border-[#CBD5E1] hover:border-[#15803D] hover:text-[#15803D] text-sm font-semibold transition-colors shadow-2xs"
            >
              <span>{t.solutionsViewAll.replace(/\s*→\s*$/, '')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flagshipProducts.map((p, idx) => (
              <RevealOnScroll key={p.slug} delay={idx * 80} className="h-full">
                <SoftwareCard product={p} lang={lang} />
              </RevealOnScroll>
            ))}
          </div>

          {/* 4 Solution Suites Row (Crisp White Cards + #E8F5EC Icon Box) */}
          <div className="mt-10 pt-8 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCT_GROUPS.map((grp, idx) => {
              const Icon = GROUP_ICONS[grp.icon];
              const count = PRODUCTS.filter((p) => p.group === grp.id).length;
              return (
                <RevealOnScroll key={grp.id} delay={idx * 80}>
                  <Link
                    to={`/san-pham?group=${grp.id}`}
                    className="group flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#D1E3D8] hover:shadow-md hover:shadow-emerald-950/5 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#E8F5EC] text-[#15803D] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="font-display font-bold text-[#0F172A] text-sm group-hover:text-[#15803D] transition-colors">
                        {lang === 'vi' ? grp.nameVi : grp.nameEn}
                      </div>
                      <div className="text-xs text-[#64748B] mt-0.5">{count} {lang === 'vi' ? 'sản phẩm' : 'products'}</div>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BEFORE / AFTER SLIDER (#FFFFFF Primary Surface so 3D Renders Pop) */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
              <span className="font-light text-[#0F172A]">{lang === 'vi' ? 'So sánh Trực quan ' : 'Interactive '}</span>
              <span className="font-bold text-[#15803D]">Before / After</span>
            </h2>
            <p className="text-[#475569] text-sm sm:text-base mt-1.5">{t.compareDesc}</p>
          </div>

          <BeforeAfterSlider
            beforeImg="/images/before_bim.jpg"
            afterImg="/images/after_render.jpg"
            beforeLabel={lang === 'vi' ? 'BEFORE · Mô hình BIM / CAD' : 'BEFORE · BIM / CAD Model'}
            afterLabel={lang === 'vi' ? 'AFTER · Render Thực tế 3D' : 'AFTER · Photorealistic 3D Render'}
          />
        </RevealOnScroll>
      </section>

      {/* 7. PINNED HOME PROMO / IGNITE BANNER (Dynamic from Admin CMS, Locked Layout) */}
      {showHomePromo && (
        <section className="pb-16 pt-2 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#0E3B26] p-7 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl shadow-emerald-950/15">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-teal-400/15 blur-3xl"
                />

                <div className="relative flex-1 min-w-0">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#D1E7DA] mb-1.5">
                    {promoTag}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">{promoTitle}</h3>
                  <p className="text-[#D1E7DA] text-sm sm:text-base mt-1.5 max-w-2xl leading-relaxed">{promoDesc}</p>
                </div>

                {homePromo?.image && (
                  <div className="relative w-full md:w-56 aspect-[16/10] rounded-xl overflow-hidden border border-white/20 shrink-0 shadow-lg">
                    <img
                      src={homePromo.image}
                      alt={promoTitle}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="relative flex flex-wrap gap-3 shrink-0">
                  <Link
                    to="/cuoc-thi-bim"
                    className="px-5 py-2.5 rounded-full bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
                  >
                    {lang === 'vi' ? 'Cuộc thi Archicad BIM' : 'BIM Competition'}
                  </Link>
                  {promoIsExternal ? (
                    <a
                      href={promoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="group logo-surface logo-text-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0E3B26] font-bold text-sm hover:bg-[#E8F5EC] transition-colors"
                    >
                      <span>{promoCta}</span>
                      <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link
                      to={promoLink}
                      className="group logo-surface logo-text-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0E3B26] font-bold text-sm hover:bg-[#E8F5EC] transition-colors"
                    >
                      <span>{promoCta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* 8. TIN TỨC & SỰ KIỆN (#F4F7F5 Soft Surface + #FFFFFF Cards) */}
      <section className="py-16 bg-[#F4F7F5] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex items-end justify-between mb-8">
            <h2 className="font-display text-3xl tracking-tight">
              <span className="font-light text-[#0F172A]">{lang === 'vi' ? 'Tin tức ' : 'Latest '}</span>
              <span className="font-bold text-[#15803D]">{lang === 'vi' ? '& Sự kiện' : '& Events'}</span>
            </h2>
            <Link to="/tin-tuc" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition-colors">
              <span>{t.newsAll.replace(/\s*→\s*$/, '')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsList.map((post, idx) => (
              <RevealOnScroll key={post.id} delay={idx * 90} className="h-full">
                <Link
                  to={`/tin-tuc/${post.slug}`}
                  className="group h-full bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] ring-1 ring-slate-900/5 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-950/5 transition-all flex flex-col justify-between"
                >
                  <div>
                    {post.image && (
                      <div className="h-44 w-full overflow-hidden bg-slate-100">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-5 pb-4">
                      <div className="flex items-center justify-between text-xs text-[#64748B] mb-2.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5EC] text-[#166534] font-semibold">
                          {post.categories[0] || 'GreenDS'}
                        </span>
                        <span className="flex items-center gap-1 font-mono">
                          <Calendar className="w-3.5 h-3.5" /> {String(post.date || '').replace(/^(\d{4})-(\d{2})-(\d{2}).*/, '$3/$2/$1')}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-[#0F172A] text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#15803D] transition-colors">
                        {cleanHomeTitle(post.title)}
                      </h3>
                      <p className="text-sm text-[#475569] line-clamp-2">{cleanPostExcerpt(post.excerpt)}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-4 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                    <span>{lang === 'vi' ? 'Đọc tiếp' : 'Read more'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ (#FFFFFF Primary Surface + #F4F9F6 Active Card) */}
      <section id="faq" className="py-16 bg-white">
        <RevealOnScroll className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-center mb-8 tracking-tight">
            <span className="font-light text-[#0F172A]">{lang === 'vi' ? 'Câu hỏi ' : 'Frequently Asked '}</span>
            <span className="font-bold text-[#15803D]">{lang === 'vi' ? 'Thường gặp' : 'Questions'}</span>
          </h2>
          <div className="space-y-3">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#F4F9F6] border-[#D1E3D8] dark:border-emerald-500/35'
                      : 'bg-white border-[#E2E8F0] hover:border-[#D1E3D8]'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className={`w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base transition-colors cursor-pointer ${
                      isOpen ? 'text-[#15803D] dark:text-emerald-400' : 'text-[#0F172A] hover:text-[#15803D]'
                    }`}
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#15803D]' : 'text-[#64748B]'}`} />
                  </button>
                  {isOpen && <div className="px-6 pb-5 text-sm text-[#475569] leading-relaxed">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </section>

      {/* 10. FINAL CTA (Mesh Glow Dark Green Card above #0D1512 Footer) */}
      <section className="py-14 sm:py-16 bg-[#F4F7F5] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#0E3B26] px-6 py-12 sm:px-12 sm:py-14 text-white text-center space-y-4 shadow-xl shadow-emerald-950/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-emerald-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-teal-400/15 blur-3xl"
              />

              <div className="relative max-w-3xl mx-auto space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">{t.ctaBannerTitle}</h2>
                <p className="text-[#D1E7DA] text-sm sm:text-base max-w-2xl mx-auto text-balance">{t.ctaBannerDesc}</p>
                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <Link
                    to="/lien-he"
                    className="group logo-surface logo-text-dark inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0E3B26] font-display font-bold text-sm sm:text-base shadow-lg hover:bg-[#E8F5EC] transition"
                  >
                    <span>{t.btnQuote}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={`tel:${COMPANY_INFO.hotlineRaw}`}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/35 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
                  >
                    <Phone className="w-4 h-4" /> {COMPANY_INFO.hotline}
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
