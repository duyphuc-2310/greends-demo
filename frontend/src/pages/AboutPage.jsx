import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  X,
  Building2,
  CheckCircle2,
  Plus,
  Minus,
  Users,
  Headphones,
  GraduationCap,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/translations';

const TEAM_PHOTOS = [
  {
    src: '/images/team/greends-team-ignite.jpg',
    captionVi: 'Đội ngũ GreenDS tại sự kiện IGNITE — Graphisoft Archicad Vietnam',
    captionEn: 'GreenDS Team at IGNITE — Graphisoft Archicad Vietnam',
    pos: 'object-top',
  },
  {
    src: '/images/team/greends-team-workshop-2026.jpg',
    captionVi: 'Workshop Archicad Offline 2026 — Design Intelligence: Kiến tạo tương lai thiết kế',
    captionEn: 'Archicad Offline Workshop 2026 — Design Intelligence',
    pos: 'object-center',
  },
  {
    src: '/images/team/greends-team-booth.jpg',
    captionVi: 'Đội ngũ kỹ thuật & tư vấn GreenDS hỗ trợ trải nghiệm giải pháp BIM trực tiếp',
    captionEn: 'GreenDS technical & consulting specialists hosting live BIM demos',
    pos: 'object-center',
  },
];

const VENDOR_PARTNERS = [
  { src: '/images/wp/banners/1.svg', alt: 'Graphisoft Archicad', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/archicad' },
  { src: '/images/wp/banners/2.svg', alt: 'Graphisoft BIMcloud', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/bimcloud' },
  { src: '/images/wp/banners/3.svg', alt: 'Graphisoft BIMx', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/bimx' },
  { src: '/images/wp/banners/12.svg', alt: 'Chaos Enscape', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/enscape' },
  { src: '/images/wp/banners/13.svg', alt: 'Chaos V-Ray', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/v-ray' },
  { src: '/images/wp/banners/9.svg', alt: 'Solibri (Nemetschek)', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/solibri' },
  { src: '/images/wp/prod_allplan.png', alt: 'Allplan (Nemetschek)', cls: 'h-7 sm:h-8 max-w-[145px]', to: '/san-pham/allplan' },
  { src: '/images/wp/prod_zwcad.png', alt: 'ZWCAD (ZWSOFT)', cls: 'h-7 sm:h-8 max-w-[145px]', to: '/san-pham/zwcad' },
  { src: '/images/wp/banners/10.svg', alt: 'GEO5 (FINE Software)', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/geo5' },
  { src: '/images/wp/banners/4.svg', alt: 'Catenda (OpenBIM CDE)', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/catenda' },
  { src: '/images/wp/banners/7-1.svg', alt: 'EPTAR', cls: 'h-24 sm:h-28 max-w-[230px]', to: '/san-pham/eptar' },
];

const GALLERY_ITEMS = [
  {
    src: '/images/wp/news_7639.png',
    captionVi: 'Triển lãm giải pháp Archicad tại Đại hội Hội Kiến trúc sư TP.HCM',
    captionEn: 'Archicad exhibition at Ho Chi Minh City Architects Association Congress',
  },
  {
    src: '/images/wp/news_7659.jpg',
    captionVi: 'GreenDS & GEO5 đồng hành tại Hội nghị Quốc tế GEOTEC HANOI',
    captionEn: 'GreenDS & GEO5 at GEOTEC HANOI International Conference',
  },
  {
    src: '/images/wp/services/train-vgu-1.jpg',
    captionVi: 'Chương trình đào tạo Archicad BIM tại Đại học Việt Đức (VGU)',
    captionEn: 'Archicad BIM training program at Vietnamese-German University (VGU)',
  },
  {
    src: '/images/wp/news_7621.jpg',
    captionVi: 'GreenDS tham dự vòng chung khảo Genesis Green Living Challenge 2026',
    captionEn: 'GreenDS at Genesis Green Living Challenge 2026',
  },
  {
    src: '/images/wp/services/train-workshop-2024.png',
    captionVi: 'Workshop chia sẻ ứng dụng OpenBIM & Quản lý dự án số',
    captionEn: 'OpenBIM & Digital Project Management Workshop',
  },
  {
    src: '/images/wp/services/consult-kkh.jpg',
    captionVi: 'Hợp tác tư vấn & chuyển giao công nghệ BIM cùng đối tác quốc tế',
    captionEn: 'International BIM consulting and technology transfer partnership',
  },
];

export default function AboutPage({ lang }) {
  const offices = lang === 'vi' ? COMPANY_INFO.officesVi : COMPANY_INFO.officesEn;
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [teamLightboxIdx, setTeamLightboxIdx] = useState(null);
  const [certPreview, setCertPreview] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const pillars =
    lang === 'vi'
      ? [
          {
            num: '01',
            title: 'Phân phối Phần mềm Bản quyền',
            desc: 'Đối tác ủy quyền chính thức tại Việt Nam của Graphisoft (Archicad, BIMcloud, BIMx), Chaos (Enscape, V-Ray, Corona), ZWSOFT (ZWCAD), Solibri, Catenda, Bluebeam và Fine Software (GEO5).',
            to: '/san-pham',
            cta: 'Xem danh mục phần mềm',
          },
          {
            num: '02',
            title: 'Gia công Bản vẽ (Shop Drawing)',
            desc: 'Đội ngũ kỹ sư BIM triển khai hồ sơ kiến trúc, kết cấu & cơ điện MEP đạt tiêu chuẩn khắt khe của Nhật Bản và Châu Âu (LOD 200–450) bằng Archicad & CADEWA.',
            to: '/dich-vu/gia-cong-ban-ve',
            cta: 'Xem năng lực gia công',
          },
          {
            num: '03',
            title: 'Đào tạo & Tư vấn Triển khai BIM',
            desc: 'Tổ chức khóa đào tạo Archicad từ cơ bản đến nâng cao chuẩn Graphisoft Learn, xây dựng Template công ty, thiết lập BIMcloud và đồng hành dự án Pilot.',
            to: '/dich-vu/dao-tao',
            cta: 'Xem chương trình đào tạo',
          },
        ]
      : [
          {
            num: '01',
            title: 'Official Software Distribution',
            desc: 'Authorized Vietnam partner for Graphisoft (Archicad, BIMcloud, BIMx), Chaos (Enscape, V-Ray, Corona), ZWSOFT (ZWCAD), Solibri, Catenda, Bluebeam, and Fine Software (GEO5).',
            to: '/san-pham',
            cta: 'Explore Software',
          },
          {
            num: '02',
            title: 'BIM & Shop Drawing Outsourcing',
            desc: 'Experienced BIM engineers delivering Architecture, Structure & MEP shop drawings (LOD 200–450) compliant with Japanese and European standards.',
            to: '/dich-vu/gia-cong-ban-ve',
            cta: 'View Capabilities',
          },
          {
            num: '03',
            title: 'Certified Training & BIM Consulting',
            desc: 'Graphisoft Learn-aligned Archicad training, bespoke company templates, BIMcloud setup, and live pilot project coaching.',
            to: '/dich-vu/dao-tao',
            cta: 'View Training Programs',
          },
        ];

  const stats =
    lang === 'vi'
      ? [
          { value: '10+ Năm', label: 'Đồng hành chuyển đổi số ngành AEC tại Việt Nam' },
          { value: '15+ Phần mềm', label: 'Giải pháp BIM, CAD, Render & Địa kỹ thuật bản quyền' },
          { value: 'Best Seller Châu Á', label: 'Vinh danh khu vực Châu Á bởi GRAPHISOFT' },
          { value: '2 Văn phòng', label: 'TP. Hồ Chí Minh (Trụ sở & BIM) & Đà Nẵng' },
        ]
      : [
          { value: '10+ Years', label: 'Empowering AEC digital transformation in Vietnam' },
          { value: '15+ Software', label: 'Licensed BIM, CAD, Render & Geotech solutions' },
          { value: 'Asia Best Seller', label: 'Honored across Asia Region by GRAPHISOFT' },
          { value: '2 Offices', label: 'Ho Chi Minh City (HQ & BIM) & Da Nang' },
        ];

  const faqItems =
    lang === 'vi'
      ? [
          {
            q: 'GreenDS có xuất hóa đơn VAT và chứng nhận bản quyền chính hãng không?',
            a: 'Có. Tất cả phần mềm do GreenDS phân phối đều được cấp chứng nhận bản quyền trực tiếp từ hãng (Graphisoft, Chaos, Fine Software, ZWSOFT...) kèm hóa đơn VAT 100% và hợp đồng pháp nhân đầy đủ.',
          },
          {
            q: 'Thời gian bàn giao License mất bao lâu sau khi thanh toán?',
            a: 'Với các phần mềm Cloud/SaaS (Archicad, BIMcloud, Enscape, V-Ray, D5 Render...), License được kích hoạt và bàn giao trong vòng 24h làm việc.',
          },
          {
            q: 'Doanh nghiệp có được hỗ trợ cài đặt và đào tạo chuyển giao không?',
            a: 'Đội ngũ kỹ sư BIM của GreenDS hỗ trợ cài đặt, thiết lập BIMcloud/Template công ty và tổ chức đào tạo In-house bám sát dự án thực tế của doanh nghiệp.',
          },
          {
            q: 'GreenDS có hỗ trợ kỹ thuật sau khi mua phần mềm không?',
            a: 'Có. Khách hàng doanh nghiệp được hỗ trợ kỹ thuật chuyên sâu trong suốt thời hạn bản quyền qua Hotline, Zalo OA, Ultraview/TeamViewer và đào tạo cập nhật phiên bản mới.',
          },
        ]
      : [
          {
            q: 'Does GreenDS issue official VAT invoices and vendor certificates?',
            a: 'Yes. All software licenses distributed by GreenDS include direct vendor authorization certificates (Graphisoft, Chaos, Fine Software, ZWSOFT...) along with 100% compliant VAT invoices.',
          },
          {
            q: 'How fast is license delivery after order confirmation?',
            a: 'Cloud and SaaS licenses (Archicad, BIMcloud, Enscape, V-Ray, D5 Render...) are typically activated and delivered within 24 business hours.',
          },
          {
            q: 'Do you provide onboarding, installation, and corporate training?',
            a: 'Yes. GreenDS BIM engineers provide full installation support, BIMcloud & template setup, and tailored in-house training based on your active projects.',
          },
          {
            q: 'Does GreenDS provide ongoing technical support after purchase?',
            a: 'Yes. Enterprise clients receive dedicated technical support throughout the license term via Hotline, Zalo OA, remote sessions, and upgrade coaching.',
          },
        ];

  return (
    <div className="bg-[#FAF9F6] dark:bg-[#07120C] pb-20">
      {/* 1. BRAND EMERALD B2B HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white">
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pb-20">
          {/* Breadcrumb inside Hero */}
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-emerald-200/80 mb-8">
            <Link to="/" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Trang chủ' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-400/70" />
            <span className="font-semibold text-white">{lang === 'vi' ? 'Về GreenDS' : 'About GreenDS'}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Positioning Statement + Description + 2 CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                <Award className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>
                  {lang === 'vi'
                    ? 'THÀNH LẬP TỪ 2015 · OFFICIAL PARTNER GRAPHISOFT'
                    : 'FOUNDED IN 2015 · GRAPHISOFT OFFICIAL PARTNER'}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white leading-[1.12] tracking-tight">
                {lang === 'vi'
                  ? 'Đối tác Chuyển đổi số BIM & Phần mềm Bản quyền Hàng đầu cho Doanh nghiệp AEC'
                  : 'Leading BIM Digital Transformation & Official Software Partner for AEC Enterprises'}
              </h1>

              <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl">
                {lang === 'vi'
                  ? `${COMPANY_INFO.nameVi} (GreenDS) là Official Partner cấp cao nhất của GRAPHISOFT tại Việt Nam về phân phối bản quyền phần mềm, đào tạo và tư vấn triển khai BIM — được các tập đoàn hàng đầu như FPT, AWAY GROUP, VACS, TODA, Obayashi, Kajima tin tưởng đồng hành.`
                  : `${COMPANY_INFO.nameEn} (GreenDS) is Graphisoft’s highest-tier Official Partner in Vietnam for licensed BIM software, certified training, and enterprise BIM deployment — trusted by FPT, AWAY GROUP, VACS, TODA, Obayashi, and Kajima.`}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                {[
                  lang === 'vi' ? 'Đối tác ủy quyền chính thức nhiều hãng quốc tế' : 'Authorized multi-vendor official partner',
                  lang === 'vi' ? 'Đội ngũ kỹ sư BIM giàu kinh nghiệm thực chiến' : 'Experienced BIM & engineering specialists',
                  lang === 'vi' ? 'Gia công bản vẽ chuẩn Nhật Bản & Châu Âu' : 'Japan & EU standard shop drawing team',
                  lang === 'vi' ? 'Văn phòng hỗ trợ tại TP.HCM & Đà Nẵng' : 'Offices in HCMC & Da Nang',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-emerald-50/95">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/bao-gia"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-950 text-sm font-extrabold transition-all shadow-lg hover:-translate-y-0.5"
                >
                  <span>{lang === 'vi' ? 'Liên hệ hợp tác & Tư vấn' : 'Partner & Contact Us'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/san-pham"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold backdrop-blur-sm transition-all"
                >
                  <span>{lang === 'vi' ? 'Khám phá 15+ phần mềm' : 'Explore 15+ Software'}</span>
                </Link>
              </div>
            </div>

            {/* Right: Graphisoft Certificate in Luxury Frosted Glass Frame */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl p-3.5 sm:p-4 bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl ring-1 ring-white/10">
                <div className="rounded-2xl overflow-hidden bg-white shadow-inner">
                  <img
                    src="/images/wp/banners/Chung-nhang-best-seller-2018.jpg"
                    alt="Chứng nhận Graphisoft Asia Best Seller 2018 - GreenDS"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="mt-3.5 px-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-emerald-200 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-300 shrink-0" />
                    GRAPHISOFT Asia Best Seller 2018
                  </span>
                  <span className="text-emerald-200/75 font-mono text-[11px]">Official Certificate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN KEY MILESTONES STRIP */}
      <section className="py-9 border-b border-slate-200/80 dark:border-emerald-500/15 bg-white dark:bg-emerald-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((st) => (
            <div key={st.value} className="border-l-2 border-[#16A34A] dark:border-emerald-400 pl-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D] dark:text-emerald-400 tracking-tight">
                {st.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-snug">
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OFFICIAL SOFTWARE VENDOR PARTNERS MARQUEE (Matching HomePage) */}
      <section className="py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                {lang === 'vi' ? 'HỆ SINH THÁI BẢN QUYỀN CHÍNH HÃNG' : 'AUTHORIZED ECOSYSTEM'}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {lang === 'vi' ? 'Đối tác Hãng phần mềm chính thức' : 'Official Software Vendor Partners'}
              </h2>
            </div>
            <Link
              to="/san-pham"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14532D] dark:text-emerald-400 hover:text-[#16A34A]"
            >
              <span>{lang === 'vi' ? 'Xem toàn bộ 15 phần mềm' : 'Browse all 15 software'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative overflow-hidden logo-surface bg-white border border-slate-200/80 py-4 rounded-2xl shadow-xs">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />
            <div className="animate-marquee items-center gap-10 sm:gap-14">
              {[...VENDOR_PARTNERS, ...VENDOR_PARTNERS].map((item, i) => (
                <Link
                  key={`${item.alt}-${i}`}
                  to={item.to}
                  title={item.alt}
                  className="h-20 sm:h-24 px-3 flex items-center justify-center shrink-0 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`${item.cls} w-auto object-contain`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3 CORE BUSINESS PILLARS (Open Editorial Columns) */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
              {lang === 'vi' ? 'LĨNH VỰC HOẠT ĐỘNG' : 'CORE BUSINESS AREAS'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              {lang === 'vi' ? 'Hệ sinh thái Giải pháp & Dịch vụ tại GreenDS' : 'GreenDS Solutions & Services Ecosystem'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {pillars.map((p) => (
              <div key={p.num} className="pt-6 border-t border-slate-300/80 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="text-xs font-extrabold tracking-wider text-[#16A34A]">{p.num}</div>
                  <h3 className="font-display text-xl font-bold text-slate-900">{p.title}</h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
                <Link
                  to={p.to}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14532D] hover:text-[#16A34A] pt-2"
                >
                  <span>{p.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4B. OUR TEAM — ĐỘI NGŨ GREENDS */}
      <section className="py-14 sm:py-16 border-t border-slate-200/80 dark:border-emerald-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                {lang === 'vi' ? 'CON NGƯỜI GREENDS' : 'OUR PEOPLE'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                {lang === 'vi' ? 'Đội ngũ Chuyên gia & Kỹ sư GreenDS' : 'Meet the GreenDS Team'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {lang === 'vi'
                  ? 'Tập hợp các kỹ sư BIM, chuyên viên tư vấn bản quyền và đội ngũ đào tạo trẻ trung, nhiệt huyết — luôn đồng hành sát cánh cùng doanh nghiệp từ khâu tư vấn giải pháp đến triển khai thực chiến.'
                  : 'A dedicated team of BIM engineers, licensing advisors, and certified trainers partnering closely with AEC firms from consultation to project delivery.'}
              </p>
            </div>
            <Link
              to="/bao-gia"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14532D] dark:text-emerald-400 hover:text-[#16A34A] shrink-0"
            >
              <span>{lang === 'vi' ? 'Kết nối với đội ngũ tư vấn' : 'Connect with our specialists'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Balanced 3-Photo Editorial Grid (1 Large Left + 2 Stacked Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <button
              type="button"
              onClick={() => setTeamLightboxIdx(0)}
              className="lg:col-span-7 group relative rounded-2xl overflow-hidden shadow-md cursor-pointer text-left aspect-[4/3] lg:aspect-auto lg:min-h-[440px]"
            >
              <img
                src={TEAM_PHOTOS[0].src}
                alt={lang === 'vi' ? TEAM_PHOTOS[0].captionVi : TEAM_PHOTOS[0].captionEn}
                className={`w-full h-full object-cover ${TEAM_PHOTOS[0].pos} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/85 backdrop-blur-xs text-[11px] font-bold uppercase tracking-wider">
                  Green Dragon Solution
                </div>
                <div className="text-sm sm:text-base font-bold leading-snug drop-shadow-sm">
                  {lang === 'vi' ? TEAM_PHOTOS[0].captionVi : TEAM_PHOTOS[0].captionEn}
                </div>
              </div>
            </button>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              {TEAM_PHOTOS.slice(1).map((photo, idx) => (
                <button
                  type="button"
                  key={photo.src}
                  onClick={() => setTeamLightboxIdx(idx + 1)}
                  className="group relative rounded-2xl overflow-hidden shadow-md cursor-pointer text-left aspect-[16/10]"
                >
                  <img
                    src={photo.src}
                    alt={lang === 'vi' ? photo.captionVi : photo.captionEn}
                    className={`w-full h-full object-cover ${photo.pos} group-hover:scale-[1.04] transition-transform duration-700 ease-out`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white text-xs sm:text-sm font-semibold leading-snug line-clamp-2 drop-shadow-sm">
                    {lang === 'vi' ? photo.captionVi : photo.captionEn}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3 Compact Team Pillars */}
          <div className="grid sm:grid-cols-3 gap-5">
            {(lang === 'vi'
              ? [
                  {
                    icon: Users,
                    title: 'Đội ngũ Kỹ sư BIM thực chiến',
                    desc: 'Trực tiếp triển khai dự án Shop Drawing chuẩn Nhật Bản, Châu Âu và tư vấn quy trình OpenBIM.',
                  },
                  {
                    icon: GraduationCap,
                    title: 'Giảng viên Đào tạo chuẩn Hãng',
                    desc: 'Tổ chức các khóa đào tạo Archicad, workshop kỹ thuật và hội thảo chuyên đề trên toàn quốc.',
                  },
                  {
                    icon: Headphones,
                    title: 'Tư vấn & Hỗ trợ Tận tâm',
                    desc: 'Đề xuất đúng cấu hình bản quyền tối ưu chi phí và hỗ trợ kỹ thuật nhanh chóng trong suốt quá trình sử dụng.',
                  },
                ]
              : [
                  {
                    icon: Users,
                    title: 'Hands-On BIM Engineers',
                    desc: 'Delivering Japan & EU standard Shop Drawings and enterprise OpenBIM implementation.',
                  },
                  {
                    icon: GraduationCap,
                    title: 'Vendor-Aligned Trainers',
                    desc: 'Leading nationwide Archicad courses, technical workshops, and academic seminars.',
                  },
                  {
                    icon: Headphones,
                    title: 'Dedicated Consulting & Support',
                    desc: 'Right-sizing software licenses and providing responsive technical support throughout your journey.',
                  },
                ]
            ).map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white dark:bg-[#0F2117] rounded-2xl border border-slate-200/80 dark:border-emerald-500/20 p-5 space-y-2.5 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-[#16A34A] dark:text-emerald-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. AWARD & HTV9 MEDIA FEATURE */}
      <section className="py-14 sm:py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A]">
              {lang === 'vi' ? 'GHI NHẬN & TRUYỀN THÔNG' : 'AWARDS & MEDIA'}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              {lang === 'vi'
                ? 'Vinh danh Best Seller Châu Á & Phóng sự HTV9'
                : 'Asia Best Seller Award & HTV9 Television Feature'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'vi'
                ? 'Năm 2018, GreenDS vinh dự nhận danh hiệu Best Seller khu vực Châu Á do hãng GRAPHISOFT trao tặng. Đài Truyền hình TP.HCM (HTV9) cũng đã thực hiện phóng sự ghi nhận hoạt động chuyển giao công nghệ BIM & Archicad của GreenDS tại Việt Nam.'
                : 'In 2018, GreenDS received the GRAPHISOFT Asia Best Seller Award, and HTV9 Television broadcast a feature highlighting GreenDS’s BIM & Archicad technology transfer in Vietnam.'}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setCertPreview(true)}
                title={lang === 'vi' ? 'Bấm để phóng to chứng nhận' : 'Click to zoom certificate'}
                className="group relative w-40 sm:w-44 aspect-[4/3] rounded-xl overflow-hidden bg-white logo-surface border border-slate-200 shadow-sm p-1 shrink-0 cursor-pointer hover:border-emerald-400 hover:shadow-md transition-all"
              >
                <img
                  src="/images/wp/home/trophy-2018.jpg"
                  alt="Chứng nhận GRAPHISOFT APPC2018 Deal of the Year Award - GreenDS"
                  className="w-full h-full object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-300"
                />
              </button>
              <div className="text-xs sm:text-sm text-slate-700 space-y-1">
                <div className="font-bold text-[#14532D] dark:text-emerald-400">GRAPHISOFT APPC 2018 · Deal of the Year</div>
                <div className="text-slate-500 dark:text-slate-300 leading-relaxed">
                  {lang === 'vi'
                    ? 'Chứng nhận danh hiệu khu vực Châu Á từ hãng GRAPHISOFT — khẳng định năng lực chuyển giao BIM hàng đầu Việt Nam.'
                    : 'Asia region recognition certificate from GRAPHISOFT — affirming GreenDS’s leading BIM delivery in Vietnam.'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-xl bg-slate-900">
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
      </section>

      {/* 6. REAL ACTIVITIES GALLERY (Natural Asymmetric Grid + Lightbox) */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                {lang === 'vi' ? 'HOẠT ĐỘNG NỔI BẬT' : 'HIGHLIGHTED ACTIVITIES'}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {lang === 'vi' ? 'Hình ảnh Hội thảo, Đào tạo & Hợp tác' : 'Events, Workshops & Partnerships'}
              </h2>
            </div>
            <Link to="/tin-tuc" className="text-sm font-bold text-[#14532D] hover:text-[#16A34A] flex items-center gap-1">
              <span>{lang === 'vi' ? 'Xem tất cả tin tức & sự kiện' : 'View all news & events'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            {GALLERY_ITEMS.map((item, i) => {
              const spanClass =
                i === 0
                  ? 'sm:col-span-7 aspect-[16/10]'
                  : i === 1
                  ? 'sm:col-span-5 aspect-[16/10] sm:aspect-auto'
                  : 'sm:col-span-3 aspect-[4/3]';
              return (
                <button
                  type="button"
                  key={item.src}
                  onClick={() => setLightboxIdx(i)}
                  className={`group relative rounded-2xl overflow-hidden shadow-sm cursor-pointer text-left ${spanClass}`}
                >
                  <img
                    src={item.src}
                    alt={lang === 'vi' ? item.captionVi : item.captionEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white text-xs sm:text-sm font-semibold leading-snug line-clamp-2 drop-shadow-sm">
                    {lang === 'vi' ? item.captionVi : item.captionEn}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OFFICES & DIRECT CONTACT */}
      <section className="py-14 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                {lang === 'vi' ? 'HỆ THỐNG VĂN PHÒNG' : 'OFFICE LOCATIONS'}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {lang === 'vi' ? 'Hiện diện tại TP. Hồ Chí Minh & Đà Nẵng' : 'Offices in Ho Chi Minh City & Da Nang'}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a href="tel:0903877966" className="inline-flex items-center gap-2 font-bold text-[#14532D] hover:text-[#16A34A]">
                <Phone className="w-4 h-4 text-[#16A34A]" /> {COMPANY_INFO.hotline}
              </a>
              <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex items-center gap-2 font-bold text-slate-700 hover:text-[#16A34A]">
                <Mail className="w-4 h-4 text-[#16A34A]" /> {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((of) => (
              <div key={of.label} className="pt-5 border-t border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-display font-bold text-base text-[#14532D]">
                  <MapPin className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{of.label}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{of.address}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <Building2 className="w-5 h-5 text-[#16A34A]" />
              <span>
                {lang === 'vi'
                  ? 'Sẵn sàng đồng hành chuyển đổi số BIM cùng doanh nghiệp của bạn.'
                  : 'Ready to partner on your enterprise BIM transformation.'}
              </span>
            </div>
            <Link
              to="/bao-gia"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-sm font-bold transition-colors shadow-sm"
            >
              <span>{lang === 'vi' ? 'Đăng ký tư vấn ngay' : 'Contact Us Today'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION SECTION (#faq anchor for Navbar link) */}
      <section id="faq" className="scroll-mt-28 py-16 border-t border-slate-200/80 dark:border-emerald-500/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A]">FAQ</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {lang === 'vi' ? 'Câu hỏi thường gặp (Bản quyền, VAT & Hỗ trợ)' : 'Frequently Asked Questions (Licensing, VAT & Support)'}
            </h2>
          </div>
          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-white dark:bg-[#0F2117] border-emerald-300 dark:border-emerald-500/40 shadow-sm'
                      : 'bg-white/80 dark:bg-[#0B1A12] border-slate-200 dark:border-emerald-500/20 hover:border-emerald-200'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className={`font-display font-bold text-sm sm:text-base leading-snug ${isOpen ? 'text-[#14532D] dark:text-emerald-300' : 'text-slate-900 dark:text-white'}`}>
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-emerald-50 dark:bg-emerald-500/15 text-[#14532D] dark:text-emerald-300'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-emerald-500/10">
                      <p className="pt-3.5">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TEAM PHOTO LIGHTBOX */}
      {teamLightboxIdx !== null && (
        <div
          onClick={() => setTeamLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setTeamLightboxIdx(null)}
            aria-label="Đóng"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTeamLightboxIdx((i) => (i - 1 + TEAM_PHOTOS.length) % TEAM_PHOTOS.length);
            }}
            aria-label="Ảnh trước"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <img
            src={TEAM_PHOTOS[teamLightboxIdx].src}
            alt={TEAM_PHOTOS[teamLightboxIdx].captionVi}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[80vh] w-auto rounded-2xl shadow-2xl object-contain"
          />
          <div className="mt-4 text-white text-sm font-medium text-center max-w-2xl">
            {lang === 'vi' ? TEAM_PHOTOS[teamLightboxIdx].captionVi : TEAM_PHOTOS[teamLightboxIdx].captionEn}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTeamLightboxIdx((i) => (i + 1) % TEAM_PHOTOS.length);
            }}
            aria-label="Ảnh sau"
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* CERTIFICATE ZOOM LIGHTBOX */}
      {certPreview && (
        <div
          onClick={() => setCertPreview(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setCertPreview(false)}
            aria-label="Đóng"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src="/images/wp/home/trophy-2018.jpg"
            alt="Chứng nhận GRAPHISOFT APPC2018 Deal of the Year Award - GreenDS"
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[82vh] w-auto rounded-2xl shadow-2xl object-contain bg-white p-2"
          />
          <div className="mt-4 text-white text-sm font-medium text-center">
            GRAPHISOFT APPC 2018 — Deal of the Year Award · Green Dragon Solution (GreenDS)
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX */}
      {lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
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
              setLightboxIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            aria-label="Ảnh trước"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <img
            src={GALLERY_ITEMS[lightboxIdx].src}
            alt={GALLERY_ITEMS[lightboxIdx].captionVi}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[80vh] w-auto rounded-2xl shadow-2xl object-contain"
          />
          <div className="mt-4 text-white text-sm font-medium text-center max-w-2xl">
            {lang === 'vi' ? GALLERY_ITEMS[lightboxIdx].captionVi : GALLERY_ITEMS[lightboxIdx].captionEn}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i + 1) % GALLERY_ITEMS.length);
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
