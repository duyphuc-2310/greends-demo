import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Compass,
  Expand,
  GraduationCap,
  Headphones,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/translations';
import { useCms, getPartnerLogos } from '../data/cmsStore';
import HeroArcFrame from '../components/ui/HeroArcFrame';
import RevealOnScroll from '../components/ui/RevealOnScroll';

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

/**
 * Optical height calibration:
 * - Tight PNG wordmarks (ALLPLAN, ZWCAD) use max-h-5 / sm:max-h-6 (~20-24px visual height).
 * - Square-viewBox SVGs (where artwork spans ~30% of vertical viewBox) use h-[68px] / sm:h-[78px]
 *   inside an h-12 overflow-hidden frame so every logo renders at ~22-26px visual height.
 */
const VENDOR_PARTNERS = [
  { src: '/images/wp/hero-logos/archicad.svg', alt: 'Graphisoft Archicad', to: '/san-pham/archicad' },
  { src: '/images/wp/hero-logos/chaos-enscape.svg', alt: 'Chaos Enscape', to: '/san-pham/enscape' },
  { src: '/images/wp/hero-logos/chaos-vray.svg', alt: 'Chaos V-Ray', to: '/san-pham/v-ray' },
  { src: '/images/wp/hero-logos/solibri.svg', alt: 'Solibri (Nemetschek)', to: '/san-pham/solibri' },
  { src: '/images/wp/prod_allplan.png', alt: 'Allplan (Nemetschek)', to: '/san-pham/allplan' },
  { src: '/images/wp/prod_zwcad.png', alt: 'ZWCAD (ZWSOFT)', to: '/san-pham/zwcad' },
  { src: '/images/wp/hero-logos/geo5.svg', alt: 'GEO5 (FINE Software)', to: '/san-pham/geo5' },
  { src: '/images/wp/hero-logos/catenda.svg', alt: 'Catenda (OpenBIM CDE)', to: '/san-pham/catenda' },
];

const GRAPHISOFT_AWARD = {
  src: '/images/wp/banners/Chung-nhang-best-seller-2018.jpg',
  titleVi: 'GRAPHISOFT Asia Best Seller & Deal of the Year Award',
  titleEn: 'GRAPHISOFT Asia Best Seller & Deal of the Year Award',
  subtitleVi:
    'Chứng nhận danh hiệu APPC2018 Deal of the Year khu vực Châu Á do hãng GRAPHISOFT trao tặng Công ty TNHH Giải Pháp Rồng Xanh (08/10/2018).',
  subtitleEn:
    'Official APPC2018 Deal of the Year Award for Asia Region presented by GRAPHISOFT to Green Dragon Solution (Oct 8, 2018).',
};

/**
 * 4 completely unique real photos (zero overlap with Hero, Story, or Meaning section).
 * Landscape 16:10 framing with object-[50%_20%] preserves heads and full group width.
 */
const TEAM_PROFILES = [
  {
    id: 'leadership',
    photo: '/images/team/greends-team-workshop-2026.jpg',
    nameVi: 'Ban Lãnh đạo GreenDS',
    nameEn: 'GreenDS Leadership',
    roleVi: 'Chiến lược & Phát triển Đối tác Hãng',
    roleEn: 'Strategy & Global Vendor Alliances',
    specialtyVi: 'Kết nối hệ sinh thái Graphisoft, Chaos, Nemetschek & ZWSOFT tại Việt Nam từ 2015.',
    specialtyEn: 'Leading Graphisoft, Chaos, Nemetschek & ZWSOFT partnerships in Vietnam since 2015.',
  },
  {
    id: 'bim-advisory',
    photo: '/images/wp/sections/train_5.jpg',
    nameVi: 'Khối Tư vấn OpenBIM',
    nameEn: 'OpenBIM Consulting Team',
    roleVi: 'Chuyên gia Triển khai & ISO 19650',
    roleEn: 'Implementation & ISO 19650 Leads',
    specialtyVi: 'Thiết kế BEP, chuẩn hóa Template doanh nghiệp, triển khai BIMcloud & dự án thí điểm.',
    specialtyEn: 'BEP design, firm templates, BIMcloud Teamwork deployment & live pilot coaching.',
  },
  {
    id: 'training',
    photo: '/images/wp/services/train-vgu-3.jpg',
    nameVi: 'Khối Đào tạo Graphisoft Learn',
    nameEn: 'Graphisoft Learn Trainers',
    roleVi: 'Giảng viên BIM & Archicad Chuẩn Hãng',
    roleEn: 'Certified BIM & Archicad Instructors',
    specialtyVi: 'Đào tạo In-house doanh nghiệp, lớp học thực chiến & đồng hành khối đại học toàn quốc.',
    specialtyEn: 'Corporate in-house training, hands-on cohorts & nationwide university BIM workshops.',
  },
  {
    id: 'production',
    photo: '/images/wp/services/train-vgu-4.jpg',
    nameVi: 'Khối Gia công & Hỗ trợ Kỹ thuật',
    nameEn: 'BIM Production & Tech Support',
    roleVi: 'Kỹ sư Shop Drawing & Hỗ trợ Khách hàng',
    roleEn: 'Shop Drawing Engineers & Support',
    specialtyVi: 'Triển khai mô hình BIM LOD 300–400 chuẩn Nhật/Âu và hỗ trợ kỹ thuật dài hạn.',
    specialtyEn: 'Japan & EU-grade LOD 300–400 shop drawings and responsive ongoing technical support.',
  },
];

export default function AboutPage({ lang }) {
  const isVi = lang === 'vi';
  const cms = useCms();
  const [certLightboxOpen, setCertLightboxOpen] = useState(false);
  const clientLogos = getPartnerLogos(cms, 'enterprise_client', CLIENT_LOGOS);
  const vendorPartners = getPartnerLogos(cms, 'software_partner', VENDOR_PARTNERS);

  useEffect(() => {
    if (!certLightboxOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCertLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certLightboxOpen]);

  const metrics = isVi
    ? [
        { value: '15+', label: 'Đối tác phần mềm chính hãng (Graphisoft, Chaos, ZWSOFT, Nemetschek, Fine...)' },
        { value: '50+', label: 'Doanh nghiệp & Tổ chức AEC tin dùng' },
        { value: '1.000+', label: 'Kỹ sư & Kiến trúc sư đã đào tạo' },
        { value: '10+ năm', label: 'Đồng hành cùng cộng đồng BIM Việt Nam' },
      ]
    : [
        { value: '15+', label: 'Official software vendors (Graphisoft, Chaos, ZWSOFT, Nemetschek, Fine...)' },
        { value: '50+', label: 'AEC enterprises & organizations served' },
        { value: '1,000+', label: 'Architects & engineers trained' },
        { value: '10+ yrs', label: 'Empowering Vietnam’s BIM community' },
      ];

  const commitments = isVi
    ? [
        {
          title: 'Tư vấn đúng nhu cầu, tối ưu ngân sách',
          desc: 'Đề xuất đúng cấu hình bản quyền và lộ trình ứng dụng phù hợp quy mô dự án, tránh đầu tư dàn trải.',
        },
        {
          title: 'Chuyển giao quy trình thực chiến 1-1',
          desc: 'Đào tạo và xây dựng bộ Template bám sát hồ sơ thực tế để đội ngũ áp dụng ngay sau bàn giao.',
        },
        {
          title: 'Bản quyền minh bạch & chứng nhận trực tiếp',
          desc: '100% phần mềm chính hãng có chứng nhận ủy quyền, hợp đồng pháp nhân và hóa đơn VAT đầy đủ.',
        },
        {
          title: 'Hỗ trợ kỹ thuật bền bỉ suốt vòng đời',
          desc: 'Đội ngũ kỹ sư tại TP.HCM & Đà Nẵng luôn sẵn sàng xử lý vướng mắc và cập nhật phiên bản mới.',
        },
      ]
    : [
        {
          title: 'Right-Sized Licensing & Roadmap Advice',
          desc: 'Recommend the exact software mix and adoption sequence aligned with your budget and project scope.',
        },
        {
          title: 'Hands-On 1-on-1 Workflow Transfer',
          desc: 'Deliver training and company templates grounded in live project files for immediate team productivity.',
        },
        {
          title: '100% Authentic Licensing & Compliance',
          desc: 'Direct vendor certificates, transparent corporate contracts, and compliant VAT documentation.',
        },
        {
          title: 'Responsive Long-Term Technical Backing',
          desc: 'Dedicated engineering teams in Ho Chi Minh City & Da Nang supporting every upgrade and milestone.',
        },
      ];

  const pillars = isVi
    ? [
        {
          icon: ShieldCheck,
          title: 'Đối tác Chính hãng',
          desc: 'Official Partner cao nhất của Graphisoft tại Việt Nam cùng mạng lưới hãng AEC hàng đầu thế giới.',
        },
        {
          icon: Compass,
          title: 'Tư duy OpenBIM',
          desc: 'Đề cao chuẩn mở IFC/BCF và ISO 19650 giúp kết nối linh hoạt mọi bộ môn và nền tảng phần mềm.',
        },
        {
          icon: GraduationCap,
          title: 'Đào tạo Chuẩn mực',
          desc: 'Giáo trình đồng bộ Graphisoft Learn kết hợp kinh nghiệm thực tế từ hàng trăm dự án trong và ngoài nước.',
        },
        {
          icon: Layers,
          title: 'Năng lực Triển khai',
          desc: 'Sở hữu đội ngũ kỹ sư trực tiếp gia công mô hình BIM và Shop Drawing đạt chuẩn Nhật Bản, Châu Âu.',
        },
        {
          icon: Headphones,
          title: 'Đồng hành Tận tâm',
          desc: 'Lấy hiệu quả vận hành thực tế của khách hàng làm thước đo thành công cho mọi giải pháp bàn giao.',
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: 'Authorized Partner',
          desc: 'Graphisoft’s top Official Partner in Vietnam alongside leading global AEC software vendors.',
        },
        {
          icon: Compass,
          title: 'OpenBIM Mindset',
          desc: 'Championing open IFC/BCF and ISO 19650 interoperability across disciplines and platforms.',
        },
        {
          icon: GraduationCap,
          title: 'Certified Training',
          desc: 'Graphisoft Learn curricula enriched with real lessons from domestic and international deliveries.',
        },
        {
          icon: Layers,
          title: 'Production Depth',
          desc: 'In-house BIM engineers delivering Japan and EU-grade Shop Drawings and LOD 300–400 models.',
        },
        {
          icon: Headphones,
          title: 'Dedicated Partnership',
          desc: 'Measuring our success by your team’s real-world productivity long after deployment.',
        },
      ];

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* 1. HERO SECTION — Dark Emerald Gradient (HeroArcFrame, overflow-x-clip, Zero Text Overlay) */}
      <section className="relative overflow-x-clip overflow-y-hidden bg-gradient-to-br from-[#0E3B26] to-[#14532D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-teal-400/15 blur-3xl"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="about-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#about-hero-grid)" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#D1E7DA]/80 mb-8"
          >
            <Link to="/" className="hover:text-white transition">
              {isVi ? 'Trang chủ' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-white font-medium">{isVi ? 'Về GreenDS' : 'About GreenDS'}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 cols */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-[#D1E7DA] mb-5">
                <Award className="w-3.5 h-3.5 text-emerald-300" />
                <span>
                  {isVi
                    ? 'Thành lập từ 2015 · Official Partner Graphisoft'
                    : 'Since 2015 · Graphisoft Official Partner'}
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] leading-[1.12] tracking-[-0.02em] text-white">
                <span className="font-light">{isVi ? 'Về ' : 'About '}</span>
                <span className="font-bold">GreenDS</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#D1E7DA] leading-[1.65] max-w-2xl">
                {isVi
                  ? 'Đối tác công nghệ đồng hành cùng doanh nghiệp Kiến trúc – Kỹ thuật – Xây dựng Việt Nam chuẩn hóa quy trình BIM, làm chủ phần mềm bản quyền và nâng tầm chất lượng công trình.'
                  : 'Your trusted technology partner empowering Vietnam’s Architecture, Engineering & Construction enterprises with licensed BIM software, certified training, and digital workflows.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/dich-vu"
                  className="group logo-surface logo-text-dark inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-lg transition"
                >
                  <span>{isVi ? 'Khám phá dịch vụ' : 'Explore Services'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/lien-he"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  {isVi ? 'Liên hệ hợp tác' : 'Partner With Us'}
                </Link>
              </div>
            </div>

            {/* Right 5 cols — ARKANCE-Inspired Circular HeroArcFrame with Dual Rotating SVG Arcs */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end py-4">
              <HeroArcFrame
                src="/images/team/greends-team-ignite-full.jpg"
                alt={isVi ? 'Tập thể đội ngũ GreenDS tại sự kiện IGNITE Graphisoft Vietnam' : 'GreenDS team at IGNITE Graphisoft Vietnam'}
                objectPosition="object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TUYÊN NGÔN SỨ MỆNH & CÂU CHUYỆN GREENDS — White */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <RevealOnScroll>
            <div className="max-w-5xl border-l-4 border-[#15803D] pl-5 sm:pl-7">
              <p className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-light leading-[1.3] tracking-[-0.02em] text-[#0F172A]">
                {isVi ? (
                  <>
                    Chúng tôi tin rằng chuyển đổi số bền vững bắt đầu từ{' '}
                    <span className="font-bold text-[#15803D]">công nghệ chuẩn mực</span> và{' '}
                    <span className="font-bold text-[#15803D]">đội ngũ làm chủ quy trình BIM</span>{' '}
                    — kiến tạo giá trị thiết thực cho từng công trình Việt.
                  </>
                ) : (
                  <>
                    We believe lasting digital transformation unites{' '}
                    <span className="font-bold text-[#15803D]">authentic BIM technology</span> with{' '}
                    <span className="font-bold text-[#15803D]">empowered engineering teams</span>{' '}
                    — building smarter projects across Vietnam.
                  </>
                )}
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <RevealOnScroll>
              <div className="group overflow-hidden rounded-2xl lg:rounded-3xl ring-1 ring-slate-900/5 bg-[#F8FAF9] shadow-xl shadow-emerald-950/5 aspect-[16/10]">
                <img
                  src="/images/wp/services/train-vgu-1.jpg"
                  alt={isVi ? 'Hoạt động đào tạo và chuyển giao BIM của GreenDS' : 'GreenDS BIM training & workshop'}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={100} className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D]">
                {isVi ? 'CÂU CHUYỆN CỦA GREENDS' : 'WHO WE ARE'}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
                {isVi ? (
                  <>
                    <span className="font-light">Đối tác chuyển đổi số </span>
                    <span className="font-bold text-[#15803D]">BIM/CAD toàn diện</span>
                    <span className="font-light"> cho doanh nghiệp AEC Việt Nam</span>
                  </>
                ) : (
                  <>
                    <span className="font-light">Comprehensive </span>
                    <span className="font-bold text-[#15803D]">BIM &amp; CAD partner</span>
                    <span className="font-light"> for Vietnam’s AEC industry</span>
                  </>
                )}
              </h2>
              <p className="text-[15px] sm:text-base text-[#475569] leading-[1.65]">
                {isVi
                  ? `${COMPANY_INFO.nameVi} (GreenDS) hoạt động từ năm 2015, là Official Partner cấp cao nhất của GRAPHISOFT tại Việt Nam và đối tác ủy quyền của Chaos, Nemetschek (Solibri, Allplan, Bluebeam), ZWSOFT, FINE Software (GEO5) và Catenda.`
                  : `${COMPANY_INFO.nameEn} (GreenDS) has operated since 2015 as Graphisoft’s highest-tier Official Partner in Vietnam, alongside authorized partnerships with Chaos, Nemetschek (Solibri, Allplan, Bluebeam), ZWSOFT, FINE Software (GEO5), and Catenda.`}
              </p>
              <p className="text-[15px] sm:text-base text-[#475569] leading-[1.65]">
                {isVi
                  ? 'Với văn phòng tại TP. Hồ Chí Minh và Đà Nẵng, chúng tôi kết hợp trọn bộ phân phối bản quyền, tư vấn triển khai OpenBIM, đào tạo chuẩn hãng và gia công bản vẽ tiêu chuẩn Nhật/Âu — giúp các văn phòng kiến trúc, tư vấn kết cấu và tổng thầu tăng tốc hiệu quả dự án.'
                  : 'With offices in Ho Chi Minh City and Da Nang, we combine official software licensing, OpenBIM consulting, vendor-aligned training, and Japan/EU-grade shop drawing services to help architecture firms, engineering consultancies, and contractors deliver faster.'}
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 3. CHỈ SỐ NỔI BẬT & KHÁCH HÀNG / ĐỐI TÁC (#doi-tac) — Soft #F4F7F5 */}
      <section
        id="doi-tac"
        className="bg-[#F4F7F5] py-16 lg:py-20 border-y border-[#E2E8F0] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 4 Clean Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="font-heading font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#15803D]">
                  {m.value}
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Clients & Optically Balanced Vendor Partners */}
          <div className="space-y-7 pt-10 border-t border-[#E2E8F0]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-1.5">
                  {isVi ? 'KHÁCH HÀNG & ĐỐI TÁC' : 'CLIENTS & PARTNERS'}
                </p>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {isVi
                    ? 'Được tin tưởng bởi các doanh nghiệp & tổ chức hàng đầu'
                    : 'Trusted by leading AEC enterprises & organizations'}
                </h2>
              </div>
              <Link
                to="/san-pham"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] shrink-0 transition"
              >
                {isVi ? 'Xem hệ sinh thái phần mềm' : 'View software ecosystem'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Client logos marquee with fine vertical dividers & pause-on-hover */}
            <div className="relative overflow-hidden logo-surface bg-white border border-[#E2E8F0] rounded-2xl py-5 shadow-xs">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10" />
              <div className="animate-marquee hover:[animation-play-state:paused] items-center">
                {[...clientLogos, ...clientLogos].map((logo, idx) => (
                  <div
                    key={`${logo.alt}-${idx}`}
                    title={logo.alt}
                    className="h-12 px-7 sm:px-9 border-r border-slate-200/80 flex items-center justify-center shrink-0 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-9 sm:max-h-10 w-auto max-w-[135px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Official Software Vendor Partners — Optically Equalized Row */}
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B] mb-3">
                {isVi ? 'Đối tác Phần mềm Chính thức' : 'Official Software Vendor Partners'}
              </p>
              <div className="logo-surface bg-white border border-[#E2E8F0] rounded-2xl px-4 py-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 items-center">
                {vendorPartners.map((vendor) => {
                  const srcLower = String(vendor.src || '').toLowerCase();
                  const isWideWordmark = /allplan|zwcad|geo5/.test(srcLower);
                  const isSquareIcon = /eptar/.test(srcLower);
                  const imgCls = isWideWordmark
                    ? 'h-5 sm:h-6 max-w-[120px]'
                    : isSquareIcon
                      ? 'h-7 sm:h-8 max-w-[64px]'
                      : 'h-8 sm:h-9 max-w-[140px]';
                  const inner = (
                    <img
                      src={vendor.src}
                      alt={vendor.alt}
                      loading="lazy"
                      decoding="async"
                      className={`${imgCls} w-auto object-contain`}
                    />
                  );
                  return vendor.to && !/^https?:\/\//i.test(vendor.to) ? (
                    <Link
                      key={vendor.id || vendor.alt}
                      to={vendor.to}
                      title={vendor.alt}
                      className="h-12 flex items-center justify-center px-3 overflow-hidden opacity-80 hover:opacity-100 transition-opacity duration-300"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <a
                      key={vendor.id || vendor.alt}
                      href={vendor.to || '#'}
                      target={vendor.to ? '_blank' : undefined}
                      rel={vendor.to ? 'noreferrer' : undefined}
                      title={vendor.alt}
                      className="h-12 flex items-center justify-center px-3 overflow-hidden opacity-80 hover:opacity-100 transition-opacity duration-300"
                    >
                      {inner}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHỨNG NHẬN & GIẢI THƯỞNG CHÍNH HÃNG GRAPHISOFT (#chung-nhan) — White, Authentic Single-Award Showcase */}
      <section id="chung-nhan" className="bg-white py-16 lg:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealOnScroll className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-2">
              {isVi ? 'CHỨNG NHẬN CHÍNH HÃNG' : 'OFFICIAL RECOGNITION'}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
              {isVi ? (
                <>
                  <span className="font-light">Chứng nhận &amp; </span>
                  <span className="font-bold text-[#15803D]">Giải thưởng GRAPHISOFT</span>
                </>
              ) : (
                <>
                  <span className="font-light">Official </span>
                  <span className="font-bold text-[#15803D]">GRAPHISOFT Recognition</span>
                </>
              )}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              {isVi
                ? 'Khẳng định 100% phần mềm bản quyền chính hãng, uy tín đối tác ủy quyền và năng lực triển khai BIM chuẩn quốc tế.'
                : 'Affirming 100% genuine licensed software, authorized partner status, and internationally aligned BIM delivery.'}
            </p>
          </RevealOnScroll>

          {/* 2-Column Featured Authentic Certificate Card */}
          <RevealOnScroll>
            <div className="bg-[#F8FAF9] rounded-2xl lg:rounded-3xl border border-[#E2E8F0] ring-1 ring-slate-900/5 shadow-xl shadow-emerald-950/5 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left 6 cols — Real High-Res APPC2018 Certificate Scan (strict object-contain) */}
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setCertLightboxOpen(true)}
                  className="group w-full logo-surface bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 aspect-[4/3] overflow-hidden flex items-center justify-center shadow-sm hover:border-[#15803D]/60 hover:shadow-md transition cursor-pointer relative"
                >
                  <img
                    src={GRAPHISOFT_AWARD.src}
                    alt={isVi ? GRAPHISOFT_AWARD.titleVi : GRAPHISOFT_AWARD.titleEn}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/85 text-white text-xs font-medium px-3 py-1.5 opacity-90 group-hover:opacity-100 transition">
                    <Expand className="w-3.5 h-3.5" />
                    <span>{isVi ? 'Xem rõ chứng nhận' : 'Zoom certificate'}</span>
                  </span>
                </button>
              </div>

              {/* Right 6 cols — Authentic Recognition Story & Partner Credentials */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EC] border border-[#D1E3D8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#166534]">
                  <Award className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>{isVi ? 'Giải thưởng Khu vực Châu Á · APPC 2018' : 'Asia Region Award · APPC 2018'}</span>
                </span>

                <h3 className="font-heading text-2xl sm:text-[26px] font-bold text-[#0F172A] leading-snug">
                  {isVi ? GRAPHISOFT_AWARD.titleVi : GRAPHISOFT_AWARD.titleEn}
                </h3>

                <p className="text-[15px] sm:text-base text-[#475569] leading-[1.65]">
                  {isVi ? GRAPHISOFT_AWARD.subtitleVi : GRAPHISOFT_AWARD.subtitleEn}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {(isVi
                    ? [
                        'Official Partner cấp cao nhất của GRAPHISOFT tại Việt Nam từ năm 2015',
                        '100% bản quyền phần mềm chính hãng kèm chứng nhận ủy quyền & hóa đơn VAT',
                        'Đội ngũ kỹ sư đào tạo & tư vấn triển khai OpenBIM được chứng nhận từ hãng',
                      ]
                    : [
                        'Highest-tier GRAPHISOFT Official Partner in Vietnam since 2015',
                        '100% authentic software licenses with direct vendor certificates & VAT',
                        'Vendor-certified BIM engineering and OpenBIM training specialists',
                      ]
                  ).map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#475569]">
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCertLightboxOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                    <span>{isVi ? 'Xem rõ chứng nhận' : 'View Full Certificate'}</span>
                  </button>
                  <Link
                    to="/lien-he"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white hover:border-[#15803D] hover:text-[#15803D] text-[#0F172A] px-5 py-2.5 text-sm font-semibold transition"
                  >
                    <span>{isVi ? 'Yêu cầu hồ sơ năng lực' : 'Request Company Profile'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. CÁCH GREENDS ĐỒNG HÀNH THÀNH CÔNG + MID-PAGE CTA — Soft #F4F7F5 */}
      <section className="bg-[#F4F7F5] py-16 lg:py-20 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-7 sm:p-10 lg:p-12 shadow-2xs">
            <div className="max-w-2xl mb-8">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
                {isVi ? (
                  <>
                    Cách chúng tôi giúp doanh nghiệp{' '}
                    <span className="text-[#15803D]">bứt phá</span>
                  </>
                ) : (
                  <>
                    How we help AEC teams{' '}
                    <span className="text-[#15803D]">succeed faster</span>
                  </>
                )}
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#475569] leading-[1.65]">
                {isVi
                  ? 'Thay vì chỉ bàn giao mã bản quyền, GreenDS đồng hành xuyên suốt từ tư vấn lựa chọn công cụ đến chuẩn hóa quy trình vận hành thực tế.'
                  : 'Rather than simply delivering license keys, GreenDS partners with you from tool selection to standardized everyday production.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {commitments.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <div>
                    <h3 className="font-heading text-[15px] sm:text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#475569] leading-[1.6]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mid-page Mesh Glow CTA Banner */}
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#0E3B26] p-7 sm:p-9 lg:p-10 text-white shadow-xl shadow-emerald-950/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-teal-400/15 blur-3xl"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <h3 className="font-heading text-xl sm:text-2xl lg:text-[28px] text-white leading-snug">
                    {isVi ? (
                      <>
                        <span className="font-light text-[#D1E7DA]">Khám phá hệ sinh thái </span>
                        <span className="font-bold text-white">dịch vụ BIM &amp; Đào tạo của GreenDS</span>
                      </>
                    ) : (
                      <>
                        <span className="font-light text-[#D1E7DA]">Explore GreenDS’s </span>
                        <span className="font-bold text-white">BIM Consulting &amp; Training Ecosystem</span>
                      </>
                    )}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#D1E7DA]">
                    {isVi
                      ? 'Tư vấn triển khai OpenBIM, đào tạo doanh nghiệp chuẩn Graphisoft Learn và gia công bản vẽ.'
                      : 'OpenBIM consulting, Graphisoft Learn corporate training, and international shop drawing.'}
                  </p>
                </div>
                <Link
                  to="/dich-vu"
                  className="group logo-surface logo-text-dark inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-md shrink-0 transition"
                >
                  <span>{isVi ? 'Xem dịch vụ GreenDS' : 'Explore Services'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. 5 TRỤ CỘT NĂNG LỰC — White, 5 Open Columns (No Card Boxes) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
              {isVi
                ? 'Chuyển đổi số cần một đội ngũ vững mạnh'
                : 'Digital transformation requires a capable team'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569]">
              {isVi
                ? '5 trụ cột năng lực tạo nên sự khác biệt trong cách GreenDS phục vụ ngành xây dựng Việt Nam.'
                : '5 core strengths behind how GreenDS serves Vietnam’s architecture and construction industry.'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-9">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={idx} delay={idx * 80}>
                  <div className="flex flex-col items-start">
                    <Icon className="w-10 h-10 text-[#15803D]" strokeWidth={1.5} />
                    <h3 className="mt-4 font-heading text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-[1.6]">{pillar.desc}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ĐỘI NGŨ NHÂN SỰ & CHUYÊN GIA GREENDS (#doi-ngu) — Soft #F4F7F5, 4 Landscape 16:10 Cards */}
      <section id="doi-ngu" className="bg-[#F4F7F5] py-16 lg:py-20 border-y border-[#E2E8F0] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-2">
              {isVi ? 'CON NGƯỜI GREENDS' : 'OUR PEOPLE'}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
              {isVi ? 'Đội ngũ Nhân sự & Chuyên gia GreenDS' : 'Meet the GreenDS Team & Specialists'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569]">
              {isVi
                ? 'Tập hợp các kỹ sư BIM, giảng viên chuẩn hãng và chuyên viên tư vấn tận tâm đồng hành cùng doanh nghiệp.'
                : 'BIM engineers, certified trainers, and licensing advisors committed to your project success.'}
            </p>
          </div>

          {/* 4-Column Landscape 16:10 Team Cards — Staggered Reveal, Slow Hover Zoom */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_PROFILES.map((member, idx) => (
              <RevealOnScroll key={member.id} delay={idx * 90} className="h-full">
                <div className="group h-full bg-white rounded-2xl border border-[#E2E8F0] ring-1 ring-slate-900/5 overflow-hidden flex flex-col hover:border-[#D1E3D8] hover:shadow-xl hover:shadow-emerald-950/5 transition-all">
                  <div className="aspect-[16/10] overflow-hidden bg-[#EDF5F0]">
                    <img
                      src={member.photo}
                      alt={isVi ? member.nameVi : member.nameEn}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-heading text-base font-bold text-[#0F172A]">
                      {isVi ? member.nameVi : member.nameEn}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-semibold text-[#15803D] mt-0.5">
                      {isVi ? member.roleVi : member.roleEn}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-[1.6]">
                      {isVi ? member.specialtyVi : member.specialtyEn}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Ý NGHĨA TÊN GỌI — GREEN DRAGON SOLUTION — White */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-[#EDF5F0] border border-[#D1E3D8] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569]">
                <Sparkles className="w-4 h-4 text-[#15803D]" />
                <span>{isVi ? 'Ý nghĩa tên gọi —' : 'Behind our name —'}</span>
              </div>
              <div className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#15803D] leading-none">
                GreenDS
              </div>
              <div className="text-sm font-semibold tracking-wide text-[#0F172A] pt-1">
                Green Dragon Solution
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              <p className="text-[15px] sm:text-base text-[#0F172A] font-medium leading-[1.7]">
                {isVi
                  ? 'GreenDS là viết tắt của Green Dragon Solution — Giải pháp Rồng Xanh, gửi gắm tinh thần công nghệ xanh bền vững và khát vọng vươn tầm quốc tế của cộng đồng Kiến trúc – Kỹ thuật – Xây dựng Việt Nam.'
                  : 'GreenDS stands for Green Dragon Solution — embodying sustainable green technology and the soaring ambition of Vietnam’s Architecture, Engineering, and Construction community.'}
              </p>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.7]">
                {isVi
                  ? '“Green” đại diện cho tư duy thiết kế bền vững, tối ưu tài nguyên và giảm lãng phí thi công thông qua BIM. “Dragon” biểu trưng cho bản lĩnh sáng tạo và sức bật mạnh mẽ của kỹ sư Việt. “Solution” là cam kết mang đến giải pháp trọn vẹn, thực tiễn cho mọi doanh nghiệp.'
                  : '“Green” reflects sustainable design and waste reduction powered by BIM. “Dragon” symbolizes creative vitality and resilience. “Solution” captures our commitment to delivering practical, end-to-end answers for every enterprise.'}
              </p>
            </div>
          </div>

          {/* Balanced 16:9 Photo (max-h-[480px], object-[50%_20%], Soft Elevated Shadow) */}
          <RevealOnScroll>
            <div className="group max-w-5xl mx-auto overflow-hidden rounded-2xl lg:rounded-3xl ring-1 ring-slate-900/5 shadow-xl shadow-emerald-950/5 aspect-[16/9] max-h-[480px] bg-[#0E3B26]">
              <img
                src="/images/team/greends-team-booth.jpg"
                alt={isVi ? 'Không gian tư vấn và trình diễn giải pháp BIM thực tế của GreenDS' : 'GreenDS live BIM workspace and demonstration environment'}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 9. CTA BÁO GIÁ / HỢP TÁC CUỐI TRANG — Soft #F4F7F5 with Mesh Glow Card */}
      <section className="bg-[#F4F7F5] py-16 lg:py-20 border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#0E3B26] p-7 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-white shadow-xl shadow-emerald-950/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-emerald-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-teal-400/15 blur-3xl"
              />

              <div className="relative max-w-2xl">
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-[1.2] tracking-[-0.02em]">
                  {isVi ? (
                    <>
                      <span className="font-light text-[#D1E7DA]">Bắt đầu hành trình chuyển đổi số cùng </span>
                      <span className="font-bold text-white">GreenDS</span>
                    </>
                  ) : (
                    <>
                      <span className="font-light text-[#D1E7DA]">Start your digital transformation with </span>
                      <span className="font-bold text-white">GreenDS</span>
                    </>
                  )}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#D1E7DA]">
                  {isVi
                    ? 'Kết nối trực tiếp đội ngũ tư vấn tại TP. Hồ Chí Minh & Đà Nẵng để nhận lộ trình phù hợp nhất.'
                    : 'Connect directly with our Ho Chi Minh City & Da Nang teams for a tailored consultation.'}
                </p>
              </div>

              <Link
                to="/lien-he"
                className="group relative logo-surface logo-text-dark inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-lg shrink-0 transition"
              >
                <span>{isVi ? 'Liên hệ với chúng tôi' : 'Contact Us'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* CERTIFICATE LIGHTBOX MODAL (Rendered via Portal directly to document.body at z-9999) */}
      {certLightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setCertLightboxOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 9999 }}
            className="bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl my-auto flex flex-col items-center gap-3"
            >
              <div className="w-full flex items-center justify-between gap-4 text-white px-1">
                <div className="font-heading font-bold text-sm sm:text-base truncate">
                  {isVi ? GRAPHISOFT_AWARD.titleVi : GRAPHISOFT_AWARD.titleEn}
                </div>
                <button
                  type="button"
                  onClick={() => setCertLightboxOpen(false)}
                  aria-label={isVi ? 'Đóng chứng nhận' : 'Close certificate'}
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center shrink-0 cursor-pointer transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="w-full logo-surface bg-white rounded-2xl p-2.5 sm:p-4 shadow-2xl border border-slate-200">
                <img
                  src={GRAPHISOFT_AWARD.src}
                  alt={isVi ? GRAPHISOFT_AWARD.titleVi : GRAPHISOFT_AWARD.titleEn}
                  style={{ maxHeight: '72vh' }}
                  className="w-full h-auto object-contain rounded-xl mx-auto block"
                />
              </div>

              <p className="text-[#D1E7DA] text-xs sm:text-sm text-center max-w-2xl">
                {isVi ? GRAPHISOFT_AWARD.subtitleVi : GRAPHISOFT_AWARD.subtitleEn}
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
