import { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Play,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Download,
  ShieldCheck,
  Headphones,
  Award,
  Minus,
  Plus,
  Phone,
  Monitor,
  Layers,
  Sparkles,
  Cpu,
  Users,
  FileCheck2,
  X,
} from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import BrandLogo from '../components/BrandLogo';
import ScrollReveal from '../components/ScrollReveal';
import { getProductBySlug, PRODUCTS, PRODUCT_GROUPS } from '../data/products';
import {
  PRODUCT_MEDIA_MAP,
  getDomainCapabilities,
  getDomainWorkflowTabs,
} from '../data/productVisualsMap';
import { useCms, applyProductOverride } from '../data/cmsStore';
import wpProductImages from '../data/wpProductImages.json';
import wpCompleteContent from '../data/wpCompleteContent.json';
import wpNewsIndex from '../data/wpNewsIndex.json';
import { formatNewsTitle, cleanPostExcerpt } from '../utils/formatText';

const SECTION_IDS = ['key-benefits', 'top-features', 'workflows', 'specs', 'resources', 'faqs'];
const FEATURE_ICONS = [Layers, Cpu, Users, FileCheck2, Sparkles, ShieldCheck];

export default function ProductDetailPage({ lang }) {
  const { slug } = useParams();
  const cms = useCms();
  const baseProduct = (cms?.customProducts || []).find((p) => p.slug === slug) || getProductBySlug(slug);
  // Apply version / video / tagline / heroImg edits made by Marketing in Admin
  const product = useMemo(() => applyProductOverride(baseProduct, cms), [baseProduct, cms]);
  const group = PRODUCT_GROUPS.find((g) => g.id === product.group);
  const related = PRODUCTS.filter((p) => p.group === product.group && p.slug !== product.slug).slice(0, 4);

  const licenseOptions = product.licenseOptions || ['Standard', 'Enterprise'];
  const [licenseType, setLicenseType] = useState(licenseOptions[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeWorkflowTab, setActiveWorkflowTab] = useState(0);
  const [faqTab, setFaqTab] = useState('faq');
  const [openFaq, setOpenFaq] = useState(0);
  const [showMoreFaqs, setShowMoreFaqs] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeNav, setActiveNav] = useState('key-benefits');
  const [railOpen, setRailOpen] = useState(true);

  useEffect(() => {
    setLicenseType((product.licenseOptions && product.licenseOptions[0]) || 'Standard');
    setQuantity(1);
    setActiveWorkflowTab(0);
    setFaqTab('faq');
    setOpenFaq(0);
    setShowMoreFaqs(false);
    setShowVideo(false);
    setLightboxIdx(null);
    setActiveNav('key-benefits');
    document.title = `${product.name}${product.version ? ` ${product.version}` : ''} — ${product.vendor} | GreenDS`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        lang === 'vi'
          ? `${product.name}: ${product.taglineVi}. ${product.summaryVi}`
          : `${product.name}: ${product.taglineEn}. ${product.summaryEn}`
      );
    }
  }, [slug, product, lang]);

  // Real-time scroll spy for Floating Left Rail
  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveNav(id);
        },
        { rootMargin: '-20% 0px -65% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [slug]);

  const benefits =
    (lang === 'vi' ? product.benefitsVi : product.benefitsEn) || [
      { title: lang === 'vi' ? 'Bản quyền chính hãng' : 'Genuine License', desc: lang === 'vi' ? 'Cấp phép trực tiếp từ hãng với đầy đủ chứng nhận & hóa đơn VAT.' : 'Official vendor licensing with full certification.' },
      { title: lang === 'vi' ? 'Hỗ trợ kỹ thuật tại VN' : 'Local Technical Support', desc: lang === 'vi' ? 'Đội ngũ kỹ sư GreenDS hỗ trợ cài đặt & xử lý sự cố nhanh chóng.' : 'Fast installation and engineering support in Vietnam.' },
      { title: lang === 'vi' ? 'Tối ưu quy trình AEC' : 'Optimized AEC Workflow', desc: lang === 'vi' ? 'Tăng tốc triển khai thiết kế, phối hợp liên bộ môn chuẩn quốc tế.' : 'Accelerate design delivery and cross-discipline coordination.' },
      { title: lang === 'vi' ? 'Đào tạo chuyển giao' : 'Certified Training', desc: lang === 'vi' ? 'Hướng dẫn thực hành trên dự án thực tế cho cá nhân & doanh nghiệp.' : 'Practical project onboarding and corporate training.' },
    ];

  const mediaInfo = PRODUCT_MEDIA_MAP[product.slug];
  const featureTabs =
    lang === 'en'
      ? product.featureTabsEn || getDomainWorkflowTabs(product, 'en', benefits)
      : product.featureTabsVi || getDomainWorkflowTabs(product, 'vi', benefits);

  const completeProd = wpCompleteContent.productsFull?.[product.slug];
  const wpLines = (completeProd?.lines || []).filter(
    (l) =>
      l &&
      l.length >= 25 &&
      !/^(id=|Giới Thiệu|Tiếng Việt|Cuộc Thi BIM|D5 RENDER|ARCHICAD|BIMCLOUD|ZWCAD|Tổng quan về )/i.test(l.trim()) &&
      !/[<>]|class=|style=|id=|data-vc|vc_tta|\[vc_/i.test(l)
  );

  // Strictly use visuals belonging to THIS specific software (never mix Archicad/BIMcloud into other tools)
  const galleryImages = Array.from(
    new Set(
      (mediaInfo?.gallery && mediaInfo.gallery.length > 0
        ? [product.heroImg, ...(product.gallery || []), ...mediaInfo.gallery]
        : [product.heroImg, ...(product.gallery || []), wpProductImages[product.slug] || '/images/after_render.jpg']
      ).filter(Boolean)
    )
  ).slice(0, 9);

  const supportsMac = Array.isArray(product.platforms)
    ? product.platforms.includes('macos')
    : ['archicad', 'bimcloud', 'bimx', 'enscape', 'v-ray', 'corona', 'solibri', 'catenda'].includes(product.slug);
  const supportsWeb = Array.isArray(product.platforms)
    ? product.platforms.includes('web')
    : ['bimcloud', 'catenda', 'bimx'].includes(product.slug);
  const supportsMobile = Array.isArray(product.platforms)
    ? product.platforms.includes('mobile')
    : ['bimx'].includes(product.slug);
  const formatsList = (Array.isArray(product.formats) && product.formats.length > 0)
    ? product.formats
    : mediaInfo?.formats || ['IFC', 'BCF', 'DWG', 'PDF'];

  const heroCardImg = product.heroImg || mediaInfo?.heroImg || wpProductImages[product.slug] || '/images/after_render.jpg';
  const heroBackdropImg = product.heroImg || mediaInfo?.backdropImg || heroCardImg;
  const productLogo = product.logo || mediaInfo?.logo || null;
  const secondaryVisual =
    galleryImages.find((img) => img !== heroCardImg) || heroCardImg;
  const videoEmbedUrl = `https://www.youtube.com/embed/${product.videoId || 'jZWYhCUy5-I'}`;
  const quoteUrl = `/bao-gia?type=quote&product=${product.slug}&license=${encodeURIComponent(licenseType)}&qty=${quantity}`;
  const trialFormUrl = `/bao-gia?type=trial&product=${product.slug}`;

  const relatedNews = wpNewsIndex
    .filter(
      (n) =>
        n.lang === lang &&
        (n.title.toLowerCase().includes(product.name.toLowerCase()) ||
          (n.categories || []).some((c) => c.toLowerCase().includes(product.name.toLowerCase())))
    )
    .slice(0, 3);

  // 6 domain-accurate capability cards per software
  const extraCapabilities = getDomainCapabilities(product, lang);
  const featureCards = [...benefits, ...extraCapabilities].slice(0, 6);

  const customFaqs = Array.isArray(product.faqs)
    ? product.faqs
        .map((f) => ({
          q: (lang === 'en' ? f.qEn || f.qVi : f.qVi || f.qEn) || '',
          a: (lang === 'en' ? f.aEn || f.aVi : f.aVi || f.aEn) || '',
        }))
        .filter((f) => f.q && f.a)
    : [];

  const defaultFaqs = [
    {
      q: lang === 'vi' ? `${product.name} được sử dụng để làm gì?` : `What is ${product.name} used for?`,
      a: lang === 'vi' ? `${product.taglineVi}. ${product.summaryVi}` : `${product.taglineEn}. ${product.summaryEn}`,
    },
    {
      q: lang === 'vi' ? `Ai nên sử dụng ${product.name} ${product.version || ''}?` : `Who should use ${product.name}?`,
      a:
        lang === 'vi'
          ? `Phù hợp cho các công ty tư vấn thiết kế kiến trúc, kết cấu, MEP, tổng thầu xây dựng, chủ đầu tư và kỹ sư chuyên ngành cần bản quyền ${product.vendor} chính hãng và quy trình chuẩn quốc tế.`
          : `Ideal for architecture, engineering, construction firms, and BIM professionals requiring genuine ${product.vendor} software.`,
    },
    {
      q:
        lang === 'vi'
          ? `Các gói bản quyền ${product.name} (${licenseOptions.join(' / ')}) khác nhau thế nào?`
          : `How do ${product.name} license options differ?`,
      a:
        lang === 'vi'
          ? `GreenDS cung cấp đầy đủ các tùy chọn cấp phép chính hãng gồm: ${licenseOptions.join(', ')}. Đội ngũ tư vấn sẽ giúp doanh nghiệp chọn gói phù hợp quy mô số máy và nhu cầu cộng tác.`
          : `Available options include ${licenseOptions.join(', ')}. Our specialists will help tailor the best plan for your team size.`,
    },
    {
      q: lang === 'vi' ? `${product.name} có chạy trên macOS và Windows không?` : `Does ${product.name} run on Windows and macOS?`,
      a: supportsMac
        ? lang === 'vi'
          ? `Có. ${product.name} hỗ trợ đầy đủ cả hệ điều hành Windows 64-bit và macOS (bao gồm chip Apple Silicon).`
          : `Yes, ${product.name} runs natively on both Windows 64-bit and macOS (including Apple Silicon).`
        : lang === 'vi'
        ? `${product.name} được tối ưu chuyên sâu cho hệ điều hành Windows 10/11 64-bit để đạt hiệu năng cao nhất.`
        : `${product.name} is natively optimized for 64-bit Windows 10/11 workstations.`,
    },
    {
      q:
        lang === 'vi'
          ? `GreenDS hỗ trợ cài đặt, hóa đơn VAT và đào tạo ra sao?`
          : `What deployment, VAT & training support does GreenDS provide?`,
      a:
        lang === 'vi'
          ? 'Khi mua bản quyền tại GreenDS, khách hàng được hỗ trợ cài đặt miễn phí từ xa hoặc trực tiếp, xuất đầy đủ hóa đơn VAT, chứng nhận bản quyền từ hãng và đào tạo sử dụng thực tế.'
          : 'Every license includes free setup support, official vendor certification, VAT invoicing, and onboarding training.',
    },
  ];
  const allFaqs = customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const scrollTo = (id) => {
    setActiveNav(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white pb-12">
      {/* 1. GREENDS SIGNATURE HERO WITH CLEAN DARK GRADIENT & ARCHITECTURAL GRID */}
      <section className="relative bg-gradient-to-br from-[#F4FAF6] via-[#EDF8F1] to-[#E2F3E8] dark:from-[#071a12] dark:via-[#06130d] dark:to-[#040c08] text-slate-900 dark:text-white overflow-hidden border-b border-emerald-200/70 dark:border-emerald-400/20">
        {/* Subtle Architectural Grid Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #14532D 1px, transparent 1px), linear-gradient(to bottom, #14532D 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-14">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-emerald-200/80 mb-7">
            <Link to="/" className="hover:text-[#14532D] dark:hover:text-white">{lang === 'vi' ? 'Trang chủ' : 'Home'}</Link>
            <span>/</span>
            <Link to="/san-pham" className="hover:text-[#14532D] dark:hover:text-white">{lang === 'vi' ? 'Sản phẩm' : 'Products'}</Link>
            <span>/</span>
            <span className="font-bold text-slate-900 dark:text-white">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              {/* Official Software Logo (Unboxed to preserve original vendor brand structure) + Vendor Badge */}
              <div className="inline-flex flex-wrap items-center gap-4">
                {productLogo && (
                  <BrandLogo
                    src={productLogo}
                    alt={`${product.name} logo`}
                    loading="eager"
                    className="h-10 sm:h-12 w-auto max-w-[190px] object-contain object-left"
                  />
                )}
                <span className="text-xs sm:text-sm font-bold tracking-wider text-[#14532D] dark:text-emerald-300 uppercase">
                  {product.vendor} · Official Partner Vietnam
                </span>
              </div>

              {/* Hero Display Headline */}
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                {product.name}: {lang === 'vi' ? product.taglineVi : product.taglineEn}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 dark:text-emerald-100/85 leading-relaxed max-w-2xl">
                {lang === 'vi' ? product.summaryVi : product.summaryEn}
              </p>

              {/* OS Logos & Platform Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-white/10 backdrop-blur-sm border border-slate-200/90 dark:border-white/15 text-xs font-bold text-slate-800 dark:text-white shadow-2xs">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#0078D4] dark:fill-[#38BDF8]" aria-hidden="true">
                    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
                  </svg>
                  <span>Windows</span>
                </span>
                {supportsMac && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-white/10 backdrop-blur-sm border border-slate-200/90 dark:border-white/15 text-xs font-bold text-slate-800 dark:text-white shadow-2xs">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-slate-900 dark:fill-white" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.96 1.08.08 2.16-.52 2.83-1.33" />
                    </svg>
                    <span>macOS</span>
                  </span>
                )}
                {supportsWeb && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-400/20 border border-emerald-200 dark:border-emerald-300/30 text-xs font-bold text-[#14532D] dark:text-emerald-200">
                    <span>☁ Web Cloud</span>
                  </span>
                )}
                {supportsMobile && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-white/10 border border-slate-200/90 dark:border-white/15 text-xs font-bold text-slate-800 dark:text-white">
                    <span>📱 iOS · Android</span>
                  </span>
                )}
              </div>
            </div>

            {/* Right 5 Columns: Tight 16:9 Product Banner Card (Zero Empty White Bars) */}
            <div className="lg:col-span-5">
              <div className="logo-surface relative aspect-[16/9] rounded-2xl overflow-hidden bg-white shadow-xl border border-emerald-200/70 dark:border-white/20 group">
                <img
                  src={heroCardImg}
                  alt={product.name}
                  className={`w-full h-full ${heroCardImg.endsWith('.svg') || /prod_catenda|bimcloud_2/i.test(heroCardImg) ? 'object-contain p-2' : 'object-cover'} group-hover:scale-[1.03] transition-transform duration-500`}
                />
                <button
                  onClick={() => setShowVideo(true)}
                  className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/85 hover:bg-[#16A34A] text-white text-xs font-bold shadow-lg transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{lang === 'vi' ? 'Xem Video Giới thiệu' : 'Play Video'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CLEAN HERO ACTION BAR (Bright Frosted in Light Mode · Deep Forest in Dark Mode) */}
        <div className="relative z-20 bg-white/90 dark:bg-[#07180F]/95 backdrop-blur-md border-t border-emerald-200/70 dark:border-emerald-400/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollTo('key-benefits')}
                className="text-xs sm:text-sm font-bold text-[#14532D] dark:text-emerald-200 hover:text-[#16A34A] dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>↓ {lang === 'vi' ? `Khám phá ${product.name}` : `Explore ${product.name}`}</span>
              </button>
              <a
                href="tel:0903877966"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-[#14532D] dark:hover:text-white border-l border-slate-300 dark:border-white/15 pl-4"
              >
                <Phone className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
                <span>Hotline: 0903 877 966</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={quoteUrl}
                className="cta-contact-btn px-6 py-2.5 rounded-full bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] dark:from-[#4ADE80] dark:to-[#22C55E] text-white dark:text-slate-950 font-display font-extrabold text-sm sm:text-base tracking-wide shadow-md shadow-emerald-600/25 hover:shadow-emerald-500/40"
              >
                {lang === 'vi' ? 'Liên hệ' : 'Contact Us'}
              </Link>
              <Link
                to={trialFormUrl}
                className="px-5 py-2.5 rounded-full border border-[#14532D]/60 dark:border-white/60 hover:bg-[#14532D] dark:hover:bg-white hover:text-white dark:hover:text-slate-950 text-[#14532D] dark:text-white font-bold text-xs sm:text-sm transition-colors"
              >
                {lang === 'vi' ? 'Dùng thử miễn phí' : 'Try for free'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN BODY WITH SCROLL-SPY FLOATING LEFT RAIL (No Overlap with Floating Navbar) */}
      <div className="bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
          {/* GreenDS Deep-Forest Floating Left Rail (Sticky at top-36 so Navbar pill never overlaps) */}
          <aside className="hidden xl:block xl:col-span-3 sticky top-36 z-20">
            <div className="rounded-2xl bg-[#112A1C] border border-emerald-700/40 text-white p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  {product.name}
                </span>
                <button
                  onClick={() => setRailOpen((o) => !o)}
                  aria-label="Toggle menu"
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <ChevronLeft className={`w-4 h-4 transition-transform ${railOpen ? '' : 'rotate-180'}`} />
                </button>
              </div>

              {railOpen && (
                <>
                  <nav className="space-y-1.5">
                    {[
                      { id: 'key-benefits', labelVi: 'Lợi ích cốt lõi', labelEn: 'Key benefits' },
                      { id: 'top-features', labelVi: 'Tính năng nổi bật', labelEn: 'Features' },
                      { id: 'workflows', labelVi: 'Quy trình & Bao gồm', labelEn: "What's included" },
                      { id: 'specs', labelVi: 'Thông số & Hình ảnh', labelEn: 'Specs & Gallery' },
                      { id: 'resources', labelVi: 'Tài nguyên & Tin tức', labelEn: 'Resources' },
                      { id: 'faqs', labelVi: 'Câu hỏi thường gặp', labelEn: 'FAQs' },
                    ].map((nav) => {
                      const active = activeNav === nav.id;
                      return (
                        <button
                          key={nav.id}
                          onClick={() => scrollTo(nav.id)}
                          className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                            active ? 'text-[#4ADE80] font-bold bg-white/5' : 'text-slate-200 hover:text-white'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] shrink-0" />}
                          <span>{lang === 'vi' ? nav.labelVi : nav.labelEn}</span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="pt-3 border-t border-white/15 space-y-2.5">
                    <button
                      onClick={() => scrollTo('specs')}
                      className="flex items-center gap-2 text-xs text-slate-300 hover:text-white cursor-pointer"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>{lang === 'vi' ? 'Yêu cầu hệ thống' : 'System requirements'}</span>
                    </button>
                    <Link
                      to={quoteUrl}
                      className="cta-contact-btn group w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-[#4ADE80] to-[#22C55E] text-slate-950 font-display font-extrabold text-sm tracking-wide shadow-md shadow-emerald-500/20"
                    >
                      <span>{lang === 'vi' ? 'Liên hệ' : 'Contact Us'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </aside>

          {/* Right 9 Columns */}
          <div className="xl:col-span-9 space-y-16">
            {/* SECTION A: KEY BENEFITS */}
            <section id="key-benefits" className="scroll-mt-28 space-y-12">
              <ScrollReveal className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                    {lang === 'vi'
                      ? `Thiết kế thông minh, tối ưu quy trình với ${product.name}`
                      : `Design smarter and deliver faster with ${product.name}`}
                  </h2>
                  <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                    {benefits.slice(0, 3).map((b) => (
                      <li key={b.title} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                        <span>
                          <strong className="text-slate-900">{b.title}:</strong> {b.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-7">
                  <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900">
                    <iframe
                      src={videoEmbedUrl}
                      title={`${product.name} Overview`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Alternating Benefit Block 2 (Strictly Bilingual: Never Leak Vietnamese wpLines into EN mode) */}
              {(lang === 'vi' ? wpLines.length > 0 : benefits.length >= 2) && (
                <ScrollReveal className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 lg:order-2 space-y-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                      {lang === 'vi'
                        ? `Hiện thực hóa ý tưởng & tối ưu hiệu suất`
                        : `Create and develop your design intent`}
                    </h2>
                    {lang === 'vi' ? (
                      <>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{wpLines[0]}</p>
                        {wpLines[1] && <p className="text-sm text-slate-600 leading-relaxed">{wpLines[1]}</p>}
                      </>
                    ) : (
                      <>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {product.summaryEn}
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {benefits[0]?.desc} {benefits[1]?.desc}
                        </p>
                      </>
                    )}
                    <button
                      onClick={() => scrollTo('top-features')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#14532D] text-[#14532D] hover:bg-[#14532D] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>{lang === 'vi' ? `Xem tính năng ${product.name}` : `See ${product.name}'s features`}</span>
                    </button>
                  </div>
                  <div className="lg:col-span-6 lg:order-1">
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-md bg-white border border-slate-100">
                      <img
                        src={secondaryVisual}
                        alt={product.name}
                        className={`w-full h-full ${/\.svg(\?|$)/i.test(secondaryVisual) ? 'object-contain p-5' : 'object-cover'}`}
                      />
                    </div>
                  </div>
                </ScrollReveal>
              )}

              {/* Before / After Interactive Block (Distinct Architectural Pair for Archicad) */}
              {product.hasBeforeAfter && (
                <ScrollReveal className="space-y-4 pt-2">
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    {lang === 'vi' ? `Trải nghiệm trực quan với ${product.name}` : `Visual Comparison with ${product.name}`}
                  </h3>
                  <BeforeAfterSlider
                    beforeImg={
                      product.beforeImage ||
                      (product.slug === 'archicad' ? '/images/archicad_before.jpg' : '/images/before_bim.jpg')
                    }
                    afterImg={
                      product.afterImage ||
                      (product.slug === 'archicad' ? '/images/archicad_after.jpg' : '/images/after_render.jpg')
                    }
                    beforeLabel={lang === 'vi' ? 'BEFORE · Mô hình BIM / CAD' : 'BEFORE · BIM / CAD Model'}
                    afterLabel={
                      product.slug === 'archicad'
                        ? lang === 'vi'
                          ? 'AFTER · Archicad + Render 3D'
                          : 'AFTER · Archicad + 3D Render'
                        : `AFTER · ${product.name}`
                    }
                    heightClass="h-[280px] sm:h-[380px]"
                  />
                </ScrollReveal>
              )}
            </section>

            {/* SECTION B: FEATURES GRID (Distinct Icons & Real Titles) */}
            <section id="top-features" className="scroll-mt-28 pt-10 border-t border-slate-200/80 space-y-8">
              <ScrollReveal>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mb-7">
                  {lang === 'vi' ? `Tính năng hỗ trợ vận hành dự án` : `Features to support your operations`}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {featureCards.map((fc, idx) => {
                    const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                    return (
                      <div
                        key={fc.title + idx}
                        className="rounded-2xl bg-white border border-slate-200/80 hover:border-[#16A34A] p-6 space-y-3 hover:shadow-md transition-all"
                      >
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-[#14532D] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-slate-900">{fc.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{fc.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            </section>

            {/* SECTION C: INCLUDED & WORKFLOWS (Vertical Tabs + Distinct Visuals) */}
            <section id="workflows" className="scroll-mt-28 pt-10 border-t border-slate-200/80 space-y-7">
              <ScrollReveal>
                <div className="mb-6">
                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
                    {lang === 'vi' ? `Quy trình & Chức năng trong ${product.name}` : `Included with ${product.name}`}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {lang === 'vi'
                      ? 'Chọn từng phân hệ bên trái để xem chi tiết tính năng và hình ảnh minh họa.'
                      : 'Select a capability tab to inspect workflow details and visuals.'}
                  </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 space-y-1.5">
                    {featureTabs.map((tab, idx) => {
                      const active = activeWorkflowTab === idx;
                      return (
                        <button
                          key={tab.label}
                          onClick={() => setActiveWorkflowTab(idx)}
                          className={`w-full text-left px-4 py-3.5 text-sm font-bold transition-all cursor-pointer border-l-4 ${
                            active
                              ? 'bg-white border-[#16A34A] text-slate-900 shadow-xs'
                              : 'bg-slate-200/60 border-transparent text-slate-600 hover:bg-slate-200/90'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-xs space-y-5">
                    <div className="aspect-[16/9] rounded-xl overflow-hidden bg-white border border-slate-100">
                      {(() => {
                        const wfImg = featureTabs[activeWorkflowTab]?.image || galleryImages[activeWorkflowTab % galleryImages.length] || secondaryVisual;
                        return (
                          <img
                            src={wfImg}
                            alt={featureTabs[activeWorkflowTab]?.label}
                            className={`w-full h-full ${/\.svg(\?|$)/i.test(wfImg) ? 'object-contain p-5' : 'object-cover'}`}
                          />
                        );
                      })()}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {featureTabs[activeWorkflowTab]?.label}
                    </h3>
                    <div className="space-y-2.5">
                      {featureTabs[activeWorkflowTab]?.items.map((item) => (
                        <div key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                          <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </section>

            {/* SECTION D: SPECIFICATIONS, OS LOGOS & CLEAN LIGHTBOX GALLERY */}
            <section id="specs" className="scroll-mt-28 pt-10 border-t border-slate-200/80 space-y-10">
              <div className="max-w-3xl rounded-2xl bg-white dark:bg-[#0D2116] border border-slate-200/80 dark:border-emerald-500/20 overflow-hidden shadow-2xs">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-emerald-500/15 bg-slate-50/70 dark:bg-emerald-950/40">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {lang === 'vi' ? 'Thông số & Thiết bị tương thích' : 'Specifications & System Requirements'}
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#16A34A] dark:text-emerald-400">Official Specs</span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-emerald-500/15 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-2 sm:gap-6 px-6 py-3.5 items-center even:bg-slate-50/60 dark:even:bg-emerald-950/25">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">{lang === 'vi' ? 'Hãng phát triển' : 'Vendor'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{product.vendor}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-2 sm:gap-6 px-6 py-3.5 items-center even:bg-slate-50/60 dark:even:bg-emerald-950/25">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">{lang === 'vi' ? 'Hệ điều hành' : 'OS & Devices'}</span>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-emerald-950/70 border border-slate-200 dark:border-emerald-500/25 text-xs font-bold text-slate-800 dark:text-slate-100">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#0078D4] dark:fill-[#38BDF8]" aria-hidden="true">
                          <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
                        </svg>
                        <span>Windows</span>
                      </span>
                      {supportsMac && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-emerald-950/70 border border-slate-200 dark:border-emerald-500/25 text-xs font-bold text-slate-800 dark:text-slate-100">
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-slate-900 dark:fill-white" aria-hidden="true">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.96 1.08.08 2.16-.52 2.83-1.33" />
                          </svg>
                          <span>macOS</span>
                        </span>
                      )}
                      {supportsWeb && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-bold text-[#14532D] dark:text-emerald-300">
                          <span>☁ Web</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-2 sm:gap-6 px-6 py-3.5 items-center even:bg-slate-50/60 dark:even:bg-emerald-950/25">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">{lang === 'vi' ? 'Định dạng file' : 'Formats'}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {formatsList.map((fmt) => (
                        <span key={fmt} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-emerald-950/80 border border-slate-200/80 dark:border-emerald-500/20 font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
                          {fmt}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-2 sm:gap-6 px-6 py-3.5 items-center even:bg-slate-50/60 dark:even:bg-emerald-950/25">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">{lang === 'vi' ? 'Gói / Phiên bản cấp phép' : 'License Editions'}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {licenseOptions.map((lt) => (
                        <span
                          key={lt}
                          className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[11px] font-bold text-[#14532D] dark:text-emerald-300"
                        >
                          {lt}
                        </span>
                      ))}
                    </div>
                  </div>
                  {product.systemRequirements && [
                    { key: 'windows', labelVi: 'Yêu cầu Windows', labelEn: 'Windows OS' },
                    { key: 'macos', labelVi: 'Yêu cầu macOS', labelEn: 'macOS' },
                    { key: 'cpu', labelVi: 'Vi xử lý (CPU)', labelEn: 'Processor (CPU)' },
                    { key: 'ram', labelVi: 'Bộ nhớ RAM', labelEn: 'Memory (RAM)' },
                    { key: 'gpu', labelVi: 'Card đồ họa (GPU)', labelEn: 'Graphics (GPU)' },
                    { key: 'storage', labelVi: 'Ổ cứng trống', labelEn: 'Storage' },
                  ].filter((row) => String(product.systemRequirements[row.key] || '').trim()).map((row) => (
                    <div key={row.key} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-2 sm:gap-6 px-6 py-3.5 items-center even:bg-slate-50/60 dark:even:bg-emerald-950/25">
                      <span className="font-semibold text-slate-500 dark:text-slate-400">{lang === 'vi' ? row.labelVi : row.labelEn}</span>
                      <span className="font-medium text-slate-800 dark:text-slate-100">{product.systemRequirements[row.key]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curated High-Res Visual Showcase (Zero Tiny Icons) */}
              {galleryImages.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-end justify-between">
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      {lang === 'vi' ? `Hình ảnh Giao diện & Ứng dụng` : `Interface & Showcase`}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {lang === 'vi' ? 'Bấm ảnh để phóng to' : 'Click to enlarge'}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {galleryImages.map((img, i) => {
                      const isSvg = img.endsWith('.svg');
                      return (
                        <button
                          type="button"
                          key={img + i}
                          onClick={() => setLightboxIdx(i)}
                          className="group aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-2xs hover:shadow-lg hover:border-[#16A34A] transition-all cursor-pointer"
                        >
                          <img
                            src={img}
                            alt={`${product.name} ${i + 1}`}
                            loading="lazy"
                            className={`w-full h-full ${isSvg ? 'object-contain p-2' : 'object-cover'} group-hover:scale-105 transition-transform duration-500 ease-out`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* SECTION E: DEEP-FOREST RESOURCES SECTION */}
      <section id="resources" className="scroll-mt-28 py-16 bg-[#0B1E14] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-4xl font-bold">
              {lang === 'vi' ? `Tài nguyên & Tin tức ${product.name}` : `${product.name} resources`}
            </h2>
            <Link to="/tin-tuc" className="text-xs sm:text-sm font-bold text-[#4ADE80] hover:underline inline-flex items-center gap-1">
              <span>{lang === 'vi' ? 'Xem tất cả bài viết' : 'View all articles'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {(relatedNews.length > 0
              ? relatedNews.map((n) => ({
                  to: `/tin-tuc/${n.slug}`,
                  img: n.image || secondaryVisual,
                  eyebrow: n.categories?.[0] || 'PRODUCT NEWS',
                  title: formatNewsTitle(n.title),
                  desc: cleanPostExcerpt(n.excerpt),
                  cta: lang === 'vi' ? 'Đọc bài viết' : 'Read article',
                }))
              : [
                  {
                    to: '/dich-vu/dao-tao',
                    img: '/images/wp/services/train-vgu-1.jpg',
                    eyebrow: 'TRAINING',
                    title: lang === 'vi' ? `Đào tạo ${product.name} chuẩn hãng` : `${product.name} Certified Training`,
                    desc: lang === 'vi' ? 'Lộ trình từ cơ bản đến nâng cao cùng kỹ sư BIM GreenDS.' : 'Hands-on training led by GreenDS BIM engineers.',
                    cta: lang === 'vi' ? 'Xem khóa học' : 'Explore training',
                  },
                  {
                    to: '/dich-vu/tu-van-trien-khai',
                    img: '/images/wp/services/consult-ecosystem.jpg',
                    eyebrow: 'BIM CONSULTING',
                    title: lang === 'vi' ? 'Tư vấn triển khai quy trình OpenBIM' : 'Enterprise OpenBIM Consulting',
                    desc: lang === 'vi' ? 'Chuẩn hóa Template công ty, BIMcloud và dự án thí điểm.' : 'Standardize templates, BIMcloud, and pilot projects.',
                    cta: lang === 'vi' ? 'Tìm hiểu ngay' : 'Learn more',
                  },
                  {
                    to: quoteUrl,
                    img: secondaryVisual,
                    eyebrow: 'LICENSING',
                    title: lang === 'vi' ? `Liên hệ tư vấn bản quyền ${product.name}` : `Contact for ${product.name} Licensing`,
                    desc: lang === 'vi' ? 'Tư vấn chọn gói phù hợp, xuất hóa đơn VAT & hỗ trợ cài đặt.' : 'Tailored licensing, VAT invoice, and setup support.',
                    cta: lang === 'vi' ? 'Liên hệ ngay' : 'Contact Us',
                  },
                ]
            ).map((card, i) => (
              <Link
                key={i}
                to={card.to}
                className="group rounded-2xl bg-[#10281B] border border-emerald-400/15 hover:border-[#4ADE80]/60 overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[16/9] w-full bg-white overflow-hidden">
                    <img
                      src={card.img}
                      alt={card.title}
                      className={`w-full h-full ${/\.svg(\?|$)/i.test(card.img) ? 'object-contain p-3' : 'object-cover'} group-hover:scale-105 transition-transform duration-500`}
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-300/75">
                      {card.eyebrow}
                    </div>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#4ADE80] line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300/80 line-clamp-2 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-white">
                  <span className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#4ADE80] group-hover:text-slate-950 group-hover:border-[#4ADE80] transition-colors">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  <span>{card.cta}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F: DEEP-FOREST FAQS & PURCHASE OPTIONS TABS */}
      <section id="faqs" className="scroll-mt-28 py-16 bg-[#08150E] text-white border-t border-emerald-400/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold">
            {lang === 'vi' ? 'Giải đáp thắc mắc & Tùy chọn mua bản quyền' : 'Questions? We have answers.'}
          </h2>

          <div className="flex items-center gap-8 border-b border-white/15">
            <button
              onClick={() => setFaqTab('faq')}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                faqTab === 'faq' ? 'border-[#4ADE80] text-white' : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'vi' ? 'Câu hỏi thường gặp (FAQs)' : 'FAQs'}
            </button>
            <button
              onClick={() => setFaqTab('purchase')}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                faqTab === 'purchase' ? 'border-[#4ADE80] text-white' : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'vi' ? 'Tùy chọn bản quyền' : 'Purchase options'}
            </button>
          </div>

          {faqTab === 'faq' ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#10281B] border border-emerald-400/15 divide-y divide-emerald-400/15 overflow-hidden">
                {allFaqs.slice(0, showMoreFaqs ? allFaqs.length : 3).map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-[#4ADE80] cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-[#4ADE80] shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {allFaqs.length > 3 && (
                <button
                  onClick={() => setShowMoreFaqs((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4ADE80] hover:underline cursor-pointer"
                >
                  <span>{showMoreFaqs ? (lang === 'vi' ? 'Thu gọn câu hỏi' : 'Show fewer FAQs') : (lang === 'vi' ? 'Xem thêm câu hỏi' : 'View more FAQs')}</span>
                  {showMoreFaqs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              )}
            </div>
          ) : (
            <div className="grid sm:grid-cols-3 gap-5">
              {licenseOptions.map((lt) => (
                <div
                  key={lt}
                  className="rounded-2xl bg-[#10281B] border border-emerald-400/20 p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <ShieldCheck className="w-6 h-6 text-[#4ADE80]" />
                    <h3 className="font-display text-lg font-bold text-white">{lt}</h3>
                    <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed">
                      {lang === 'vi'
                        ? `Bản quyền ${product.name} chính hãng từ ${product.vendor}, hỗ trợ cài đặt miễn phí & xuất hóa đơn VAT.`
                        : `Genuine ${product.name} ${lt} license with setup support & VAT invoicing.`}
                    </p>
                  </div>
                  <Link
                    to={`/bao-gia?type=quote&product=${product.slug}&license=${encodeURIComponent(lt)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4ADE80] hover:underline"
                  >
                    <span>{lang === 'vi' ? 'Liên hệ gói này' : 'Contact for this plan'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION G: TRUST CARDS + RELATED PRODUCTS */}
      <section className="py-14 bg-[#FAF9F6] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-7 flex items-start gap-5 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#14532D] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {lang === 'vi' ? 'Cam kết Bản quyền Chính hãng 100%' : '100% Genuine Vendor Licensing'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'vi'
                    ? `GreenDS cấp phép trực tiếp từ ${product.vendor}, đầy đủ chứng nhận xuất xứ phần mềm, hợp đồng doanh nghiệp và hóa đơn VAT hợp lệ.`
                    : `Direct licensing from ${product.vendor} with official certification and enterprise compliance.`}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-7 flex items-start gap-5 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#14532D] flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {lang === 'vi' ? 'Hỗ trợ Kỹ thuật & Đào tạo GreenDS' : 'GreenDS Technical Support & Training'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'vi'
                    ? 'Đội ngũ kỹ sư BIM tại TP.HCM & Đà Nẵng hỗ trợ cài đặt từ xa/trực tiếp, xử lý sự cố và đào tạo chuyển giao bài bản.'
                    : 'Local BIM engineers providing remote/on-site setup, troubleshooting, and project onboarding.'}
                </p>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                {lang === 'vi' ? 'Sản phẩm liên quan' : 'Related Products'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((r) => {
                  const rImg = PRODUCT_MEDIA_MAP[r.slug]?.heroImg || wpProductImages[r.slug] || '/images/after_render.jpg';
                  return (
                    <div
                      key={r.slug}
                      className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs hover:shadow-md hover:border-[#16A34A] transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="logo-surface relative aspect-[16/9] bg-white border-b border-slate-100 flex items-center justify-center overflow-hidden">
                          <img src={rImg} alt={r.name} className={`w-full h-full ${rImg.endsWith('.svg') || /prod_catenda|bimcloud_2/i.test(rImg) ? 'object-contain p-2' : 'object-cover'}`} />
                          <span className="logo-text-dark absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/95 border border-green-200 text-[10px] font-bold text-[#14532D]">
                            {r.vendor}
                          </span>
                        </div>
                        <div className="p-4 space-y-1">
                          <h3 className="font-display text-base font-bold text-slate-900">
                            {r.name}
                          </h3>
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {lang === 'vi' ? r.summaryVi : r.summaryEn}
                          </p>
                        </div>
                      </div>
                      <div className="px-4 pb-4 pt-1 grid grid-cols-2 gap-2">
                        <a
                          href={r.trialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-[#14532D] hover:bg-[#16A34A] text-white text-xs font-bold transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{lang === 'vi' ? 'Tải Trial' : 'Trial'}</span>
                        </a>
                        <Link
                          to={`/san-pham/${r.slug}`}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#14532D] text-slate-800 text-xs font-bold transition-colors"
                        >
                          <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* VIDEO MODAL */}
      {showVideo && (
        <div onClick={() => setShowVideo(false)} className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl">
            <div className="px-5 py-3 bg-[#14532D] text-white flex items-center justify-between">
              <span className="font-bold text-sm">Video Demo — {product.name}</span>
              <button onClick={() => setShowVideo(false)} className="text-sm font-bold hover:underline cursor-pointer">
                Đóng ✕
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={videoEmbedUrl}
                title={`Video Demo — ${product.name}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* FEATURE GALLERY LIGHTBOX */}
      {lightboxIdx !== null && galleryImages[lightboxIdx] && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxIdx(null)}
            aria-label="Đóng"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i - 1 + galleryImages.length) % galleryImages.length);
            }}
            aria-label="Ảnh trước"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <img
            src={galleryImages[lightboxIdx]}
            alt={`${product.name} ${lightboxIdx + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[85vh] w-auto rounded-2xl shadow-2xl bg-white p-2 object-contain"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i + 1) % galleryImages.length);
            }}
            aria-label="Ảnh sau"
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
