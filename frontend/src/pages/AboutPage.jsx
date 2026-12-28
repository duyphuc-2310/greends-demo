import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  GraduationCap,
  Headphones,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/translations';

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

const VENDOR_PARTNERS = [
  { src: '/images/wp/banners/1.svg', alt: 'Graphisoft Archicad', cls: 'h-16 sm:h-20 max-w-[180px]', to: '/san-pham/archicad' },
  { src: '/images/wp/banners/12.svg', alt: 'Chaos Enscape', cls: 'h-16 sm:h-20 max-w-[180px]', to: '/san-pham/enscape' },
  { src: '/images/wp/banners/13.svg', alt: 'Chaos V-Ray', cls: 'h-16 sm:h-20 max-w-[180px]', to: '/san-pham/v-ray' },
  { src: '/images/wp/banners/9.svg', alt: 'Solibri (Nemetschek)', cls: 'h-16 sm:h-20 max-w-[180px]', to: '/san-pham/solibri' },
  { src: '/images/wp/prod_allplan.png', alt: 'Allplan (Nemetschek)', cls: 'h-6 sm:h-7 max-w-[130px]', to: '/san-pham/allplan' },
  { src: '/images/wp/prod_zwcad.png', alt: 'ZWCAD (ZWSOFT)', cls: 'h-6 sm:h-7 max-w-[130px]', to: '/san-pham/zwcad' },
  { src: '/images/wp/banners/10.svg', alt: 'GEO5 (FINE Software)', cls: 'h-14 sm:h-16 max-w-[160px]', to: '/san-pham/geo5' },
  { src: '/images/wp/banners/4.svg', alt: 'Catenda (OpenBIM CDE)', cls: 'h-16 sm:h-20 max-w-[180px]', to: '/san-pham/catenda' },
];

/**
 * Structured team profiles ready for individual portrait replacement from CMS/assets.
 * If `photo` is empty, a clean monogram placeholder renders automatically.
 */
const TEAM_PROFILES = [
  {
    id: 'leadership',
    initials: 'GD',
    photo: '/images/team/greends-team-workshop-2026.jpg',
    photoPos: 'object-[42%_22%]',
    nameVi: 'Ban Lãnh đạo GreenDS',
    nameEn: 'GreenDS Leadership',
    roleVi: 'Chiến lược & Phát triển Đối tác Hãng',
    roleEn: 'Strategy & Global Vendor Alliances',
    specialtyVi: 'Kết nối hệ sinh thái Graphisoft, Chaos, Nemetschek & ZWSOFT tại Việt Nam từ 2015.',
    specialtyEn: 'Leading Graphisoft, Chaos, Nemetschek & ZWSOFT partnerships in Vietnam since 2015.',
  },
  {
    id: 'bim-advisory',
    initials: 'BM',
    photo: '/images/team/greends-team-booth.jpg',
    photoPos: 'object-[center_30%]',
    nameVi: 'Khối Tư vấn OpenBIM',
    nameEn: 'OpenBIM Consulting Team',
    roleVi: 'Chuyên gia Triển khai & ISO 19650',
    roleEn: 'Implementation & ISO 19650 Leads',
    specialtyVi: 'Thiết kế BEP, chuẩn hóa Template doanh nghiệp, triển khai BIMcloud & dự án thí điểm.',
    specialtyEn: 'BEP design, firm templates, BIMcloud Teamwork deployment & live pilot coaching.',
  },
  {
    id: 'training',
    initials: 'GL',
    photo: '/images/wp/services/train-vgu-3.jpg',
    photoPos: 'object-center',
    nameVi: 'Khối Đào tạo Graphisoft Learn',
    nameEn: 'Graphisoft Learn Trainers',
    roleVi: 'Giảng viên BIM & Archicad Chuẩn Hãng',
    roleEn: 'Certified BIM & Archicad Instructors',
    specialtyVi: 'Đào tạo In-house doanh nghiệp, lớp học thực chiến & đồng hành khối đại học toàn quốc.',
    specialtyEn: 'Corporate in-house training, hands-on cohorts & nationwide university BIM workshops.',
  },
  {
    id: 'production',
    initials: 'SD',
    photo: '/images/wp/services/train-vgu-4.jpg',
    photoPos: 'object-center',
    nameVi: 'Khối Gia công & Hỗ trợ Kỹ thuật',
    nameEn: 'BIM Production & Tech Support',
    roleVi: 'Kỹ sư Shop Drawing & Hỗ trợ Khách hàng',
    roleEn: 'Shop Drawing Engineers & Support',
    specialtyVi: 'Triển khai mô hình BIM LOD 300–400 chuẩn Nhật/Âu và hỗ trợ kỹ thuật dài hạn.',
    specialtyEn: 'Japan & EU-grade LOD 300–400 shop drawings and responsive ongoing technical support.',
  },
];

const TEAM_GALLERY = [
  {
    src: '/images/team/greends-team-ignite-full.jpg',
    pos: 'object-[center_58%]',
    tagVi: 'Sự kiện IGNITE',
    tagEn: 'IGNITE Event',
    captionVi: 'Đội ngũ GreenDS tại sự kiện IGNITE — Graphisoft Archicad Vietnam',
    captionEn: 'GreenDS Team at IGNITE — Graphisoft Archicad Vietnam',
  },
  {
    src: '/images/team/greends-team-workshop-2026.jpg',
    pos: 'object-center',
    tagVi: 'Workshop 2026',
    tagEn: 'Workshop 2026',
    captionVi: 'Workshop Archicad Offline 2026 — Design Intelligence: Kiến tạo tương lai thiết kế',
    captionEn: 'Archicad Offline Workshop 2026 — Design Intelligence',
  },
  {
    src: '/images/team/greends-team-booth.jpg',
    pos: 'object-center',
    tagVi: 'Trải nghiệm BIM',
    tagEn: 'Live BIM Demo',
    captionVi: 'Đội ngũ kỹ thuật & tư vấn GreenDS hỗ trợ trải nghiệm giải pháp BIM trực tiếp',
    captionEn: 'GreenDS specialists hosting live BIM demonstrations for AEC guests',
  },
  {
    src: '/images/wp/services/train-vgu-1.jpg',
    pos: 'object-center',
    tagVi: 'Đào tạo Đại học',
    tagEn: 'University Training',
    captionVi: 'Chuyên gia GreenDS giảng dạy chương trình Archicad BIM tại Đại học Việt Đức (VGU)',
    captionEn: 'GreenDS trainers leading Archicad BIM classes at Vietnamese-German University (VGU)',
  },
  {
    src: '/images/wp/news_7639.png',
    pos: 'object-center',
    tagVi: 'Hội Kiến trúc sư',
    tagEn: 'Architects Congress',
    captionVi: 'GreenDS triển lãm giải pháp công nghệ tại Đại hội Hội Kiến trúc sư TP. Hồ Chí Minh',
    captionEn: 'GreenDS showcasing BIM solutions at Ho Chi Minh City Architects Association Congress',
  },
  {
    src: '/images/wp/news_7659.jpg',
    pos: 'object-center',
    tagVi: 'GEOTEC HANOI',
    tagEn: 'GEOTEC HANOI',
    captionVi: 'Đội ngũ GreenDS & giải pháp GEO5 đồng hành tại Hội nghị Quốc tế GEOTEC HANOI',
    captionEn: 'GreenDS & GEO5 team at GEOTEC HANOI International Conference',
  },
];

export default function AboutPage({ lang }) {
  const isVi = lang === 'vi';
  const heroSlides = TEAM_GALLERY.slice(0, 4);
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    if (heroPaused) return undefined;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroPaused, heroSlides.length]);

  useEffect(() => {
    if (galleryPaused || lightboxIdx !== null) return undefined;
    const timer = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % TEAM_GALLERY.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [galleryPaused, lightboxIdx]);

  const currentTeamSlide = TEAM_GALLERY[activePhoto];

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
      {/* 1. HERO SECTION — Dark Emerald Gradient */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0E3B26] to-[#14532D] text-white">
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
                  className="logo-surface logo-text-dark inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-lg transition"
                >
                  {isVi ? 'Khám phá dịch vụ' : 'Explore Services'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/lien-he"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  {isVi ? 'Liên hệ hợp tác' : 'Partner With Us'}
                </Link>
              </div>
            </div>

            {/* Right 5 cols — ARKANCE-inspired Curved Arc Multi-Photo Showcase */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="group relative w-full max-w-[480px]"
                onMouseEnter={() => setHeroPaused(true)}
                onMouseLeave={() => setHeroPaused(false)}
              >
                <div className="p-1.5 rounded-l-full rounded-r-3xl border-2 border-white/80 shadow-2xl bg-white/[0.04]">
                  <div className="relative overflow-hidden rounded-l-full rounded-r-[20px] aspect-[4/3] bg-[#0B2D1D]">
                    {heroSlides.map((slide, idx) => {
                      const isCurrent = idx === heroSlide;
                      return (
                        <img
                          key={slide.src}
                          src={slide.src}
                          alt={isVi ? slide.captionVi : slide.captionEn}
                          className={`absolute inset-0 h-full w-full object-cover ${slide.pos} transition-all duration-700 ease-out ${
                            isCurrent
                              ? 'opacity-100 scale-100 z-10'
                              : 'opacity-0 scale-105 pointer-events-none z-0'
                          }`}
                        />
                      );
                    })}

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    {/* Prev / Next arrows on hover */}
                    <button
                      type="button"
                      onClick={() => setHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                      aria-label={isVi ? 'Ảnh trước' : 'Previous photo'}
                      className="absolute left-5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/45 hover:bg-[#15803D] text-white border border-white/25 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroSlide((prev) => (prev + 1) % heroSlides.length)}
                      aria-label={isVi ? 'Ảnh sau' : 'Next photo'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/45 hover:bg-[#15803D] text-white border border-white/25 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Bottom Tag + Pill Dots */}
                    <div className="absolute bottom-3.5 left-12 right-4 z-30 flex items-center justify-between gap-2">
                      <span className="truncate text-[11px] font-semibold text-white bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full">
                        {isVi ? heroSlides[heroSlide].tagVi : heroSlides[heroSlide].tagEn}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {heroSlides.map((s, idx) => (
                          <button
                            key={s.src}
                            type="button"
                            onClick={() => setHeroSlide(idx)}
                            aria-label={`Slide ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              idx === heroSlide
                                ? 'w-5 bg-white'
                                : 'w-1.5 bg-white/45 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TUYÊN NGÔN SỨ MỆNH & GIỚI THIỆU — White */}
      <section className="bg-white py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Mission Quote with Left Emerald Accent */}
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

          {/* Split 50/50 Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAF9] shadow-sm aspect-[16/10]">
              <img
                src="/images/wp/services/train-vgu-1.jpg"
                alt={isVi ? 'Hoạt động đào tạo và chuyển giao BIM của GreenDS' : 'GreenDS BIM training & workshop'}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D]">
                {isVi ? 'CÂU CHUYỆN CỦA GREENDS' : 'WHO WE ARE'}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
                {isVi
                  ? 'Đối tác chuyển đổi số BIM/CAD toàn diện cho doanh nghiệp AEC Việt Nam'
                  : 'Comprehensive BIM & CAD transformation partner for Vietnam’s AEC industry'}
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

              <div className="pt-2 inline-flex items-center gap-2.5 rounded-xl bg-[#E8F5EC] border border-[#D1E3D8] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#166534]">
                <Award className="w-4 h-4 shrink-0 text-[#15803D]" />
                <span>
                  {isVi
                    ? 'Vinh danh GRAPHISOFT Asia Best Seller & Deal of the Year'
                    : 'Honored with GRAPHISOFT Asia Best Seller & Deal of the Year'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CHỈ SỐ NỔI BẬT & DẢI LOGO KHÁCH HÀNG (#doi-tac) — Soft #F4F7F5 */}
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

          {/* Clients Logo Strip */}
          <div className="space-y-6 pt-10 border-t border-[#E2E8F0]">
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

            {/* Client logos marquee — subtle grayscale, original color on hover */}
            <div className="relative overflow-hidden logo-surface bg-white border border-[#E2E8F0] rounded-2xl py-5">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10" />
              <div className="animate-marquee items-center gap-10 sm:gap-14">
                {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                  <div
                    key={`${logo.alt}-${idx}`}
                    title={logo.alt}
                    className="h-12 sm:h-14 px-2 flex items-center justify-center shrink-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="h-9 sm:h-11 w-auto max-w-[140px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Official Software Vendor Partners Strip */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B] mb-3">
                {isVi ? 'Đối tác Hãng phần mềm chính thức' : 'Official Software Vendor Partners'}
              </p>
              <div className="logo-surface bg-white border border-[#E2E8F0] rounded-2xl px-5 py-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center">
                {VENDOR_PARTNERS.map((vendor) => (
                  <Link
                    key={vendor.alt}
                    to={vendor.to}
                    title={vendor.alt}
                    className="h-14 flex items-center justify-center grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  >
                    <img
                      src={vendor.src}
                      alt={vendor.alt}
                      className={`${vendor.cls} max-h-12 w-auto object-contain`}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CÁCH GREENDS ĐỒNG HÀNH THÀNH CÔNG + MID-PAGE CTA — White */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] p-7 sm:p-10 lg:p-12">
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

          {/* Mid-page CTA Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0E3B26] to-[#14532D] p-7 sm:p-9 lg:p-10 text-white shadow-lg">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="about-mid-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path d="M 36 0 L 0 0 0 36" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#about-mid-grid)" />
            </svg>

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="font-heading text-xl sm:text-2xl lg:text-[28px] font-bold text-white leading-snug">
                  {isVi
                    ? 'Khám phá hệ sinh thái dịch vụ BIM & Đào tạo của GreenDS'
                    : 'Explore GreenDS’s BIM Consulting & Training Ecosystem'}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[#D1E7DA]">
                  {isVi
                    ? 'Tư vấn triển khai OpenBIM, đào tạo doanh nghiệp chuẩn Graphisoft Learn và gia công bản vẽ.'
                    : 'OpenBIM consulting, Graphisoft Learn corporate training, and international shop drawing.'}
                </p>
              </div>
              <Link
                to="/dich-vu"
                className="logo-surface logo-text-dark inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-md shrink-0 transition"
              >
                {isVi ? 'Xem dịch vụ GreenDS' : 'Explore Services'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5 TRỤ CỘT NĂNG LỰC — Soft #F4F7F5, 5 Open Columns (No Card Boxes) */}
      <section className="bg-[#F4F7F5] py-16 lg:py-20 border-y border-[#E2E8F0]">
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
                <div key={idx} className="flex flex-col items-start">
                  <Icon className="w-10 h-10 text-[#15803D]" strokeWidth={1.5} />
                  <h3 className="mt-4 font-heading text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-[1.6]">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ĐỘI NGŨ NHÂN SỰ & CHUYÊN GIA GREENDS (#doi-ngu) — White */}
      <section id="doi-ngu" className="bg-white py-16 lg:py-20 scroll-mt-24">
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

          {/* 4-Column Portrait Cards (4:5 ratio, CMS-ready structure) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_PROFILES.map((member) => (
              <div key={member.id} className="group flex flex-col">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#F4F7F5] border border-[#E2E8F0] relative">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={isVi ? member.nameVi : member.nameEn}
                      className={`h-full w-full object-cover ${member.photoPos || 'object-center'} group-hover:scale-105 transition-transform duration-500 ease-out`}
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EDF5F0] to-[#F4F7F5] text-[#15803D]">
                      <div className="w-20 h-20 rounded-full bg-white border border-[#D1E3D8] flex items-center justify-center font-heading text-2xl font-bold shadow-xs">
                        {member.initials}
                      </div>
                      <span className="mt-3 text-xs font-medium text-[#64748B]">GreenDS</span>
                    </div>
                  )}
                </div>
                <div className="mt-4">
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
            ))}
          </div>

          {/* Multi-Photo Interactive Team Gallery Showcase */}
          <div
            className="space-y-3.5"
            onMouseEnter={() => setGalleryPaused(true)}
            onMouseLeave={() => setGalleryPaused(false)}
          >
            {/* Main Stage with Smooth Crossfade & Subtle Zoom */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md aspect-[3/2] sm:aspect-[16/9] max-h-[520px] bg-[#0E3B26]">
              {TEAM_GALLERY.map((slide, idx) => {
                const isCurrent = idx === activePhoto;
                return (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={isVi ? slide.captionVi : slide.captionEn}
                    onClick={() => setLightboxIdx(idx)}
                    className={`absolute inset-0 h-full w-full object-cover ${slide.pos} cursor-pointer transition-all duration-700 ease-out ${
                      isCurrent
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-105 pointer-events-none z-0'
                    }`}
                  />
                );
              })}

              {/* Gradient Overlay */}
              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              {/* Top-Right Counter & Enlarge Button */}
              <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                <span className="font-mono tabular-nums text-xs font-semibold text-white bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full">
                  {String(activePhoto + 1).padStart(2, '0')} / {String(TEAM_GALLERY.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(activePhoto)}
                  aria-label={isVi ? 'Phóng to ảnh' : 'Enlarge photo'}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full transition cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{isVi ? 'Phóng to' : 'Enlarge'}</span>
                </button>
              </div>

              {/* Prev / Next Navigation Buttons */}
              <button
                type="button"
                onClick={() => setActivePhoto((prev) => (prev - 1 + TEAM_GALLERY.length) % TEAM_GALLERY.length)}
                aria-label={isVi ? 'Ảnh trước' : 'Previous photo'}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/45 hover:bg-[#15803D] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActivePhoto((prev) => (prev + 1) % TEAM_GALLERY.length)}
                aria-label={isVi ? 'Ảnh tiếp theo' : 'Next photo'}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/45 hover:bg-[#15803D] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-5 right-5 z-30 flex flex-wrap items-end justify-between gap-3 text-white">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    <Users className="w-3.5 h-3.5" />
                    <span>{isVi ? currentTeamSlide.tagVi : currentTeamSlide.tagEn}</span>
                    <span className="opacity-50">·</span>
                    <span>Green Dragon Solution</span>
                  </div>
                  <div className="text-sm sm:text-base font-semibold mt-0.5 leading-snug drop-shadow-sm">
                    {isVi ? currentTeamSlide.captionVi : currentTeamSlide.captionEn}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Thumbnail Filmstrip (6 Real Team & Activity Photos) */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
              {TEAM_GALLERY.map((slide, idx) => {
                const isSelected = idx === activePhoto;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    className={`group relative aspect-[16/10] rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-[#15803D] ring-2 ring-[#15803D] ring-offset-2 opacity-100 shadow-sm'
                        : 'border-[#E2E8F0] opacity-65 hover:opacity-100 hover:-translate-y-0.5'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={isVi ? slide.tagVi : slide.tagEn}
                      className={`h-full w-full object-cover ${slide.pos} group-hover:scale-105 transition-transform duration-500`}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 py-1">
                      <span className="block truncate text-[10px] font-semibold text-white">
                        {isVi ? slide.tagVi : slide.tagEn}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Ý NGHĨA TÊN GỌI — GREEN DRAGON SOLUTION — Soft #F4F7F5 */}
      <section className="bg-[#F4F7F5] py-16 lg:py-20 border-y border-[#E2E8F0]">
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

          {/* Wide Panoramic Workspace / Real BIM Environment Photo */}
          <div className="max-w-5xl mx-auto overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-sm aspect-[16/9] sm:aspect-[21/9] bg-[#0E3B26]">
            <img
              src="/images/team/greends-team-booth.jpg"
              alt={isVi ? 'Không gian tư vấn và trình diễn giải pháp BIM thực tế của GreenDS' : 'GreenDS live BIM workspace and demonstration environment'}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 8. CTA BÁO GIÁ / HỢP TÁC CUỐI TRANG — White above Footer */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0E3B26] to-[#14532D] p-7 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-white shadow-xl">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="about-bottom-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                  <path d="M 44 0 L 0 0 0 44" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#about-bottom-grid)" />
            </svg>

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
              className="relative logo-surface logo-text-dark inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-lg shrink-0 transition"
            >
              {isVi ? 'Liên hệ với chúng tôi' : 'Contact Us'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MULTI-PHOTO TEAM LIGHTBOX */}
      {lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label={isVi ? 'Đóng' : 'Close'}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev - 1 + TEAM_GALLERY.length) % TEAM_GALLERY.length);
            }}
            aria-label={isVi ? 'Ảnh trước' : 'Previous photo'}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={TEAM_GALLERY[lightboxIdx].src}
            alt={isVi ? TEAM_GALLERY[lightboxIdx].captionVi : TEAM_GALLERY[lightboxIdx].captionEn}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[80vh] w-auto rounded-2xl shadow-2xl object-contain"
          />

          <p className="mt-4 text-white text-sm font-medium text-center max-w-2xl">
            {isVi ? TEAM_GALLERY[lightboxIdx].captionVi : TEAM_GALLERY[lightboxIdx].captionEn}
            <span className="ml-2 text-xs font-mono text-emerald-300">
              ({lightboxIdx + 1}/{TEAM_GALLERY.length})
            </span>
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev + 1) % TEAM_GALLERY.length);
            }}
            aria-label={isVi ? 'Ảnh sau' : 'Next photo'}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
