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
} from 'lucide-react';
import { COMPANY_INFO } from '../data/translations';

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
          { value: 'Từ 2015', label: 'Đồng hành chuyển đổi số ngành AEC' },
          { value: 'Best Seller 2018', label: 'Vinh danh khu vực Châu Á bởi GRAPHISOFT' },
          { value: '3 Văn phòng', label: 'Trụ sở & Phòng BIM TP.HCM · CN Đà Nẵng' },
          { value: '15+ Giải pháp', label: 'Phần mềm BIM, CAD, Render & Địa kỹ thuật' },
        ]
      : [
          { value: 'Since 2015', label: 'Empowering AEC digital transformation' },
          { value: 'Best Seller 2018', label: 'Asia Region Award by GRAPHISOFT' },
          { value: '3 Offices', label: 'HCMC HQ & BIM Office · Da Nang Branch' },
          { value: '15+ Solutions', label: 'Licensed BIM, CAD, Render & Geotech tools' },
        ];

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* 1. BREADCRUMB */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
          <Link to="/" className="hover:text-[#16A34A]">{lang === 'vi' ? 'Trang chủ' : 'Home'}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-slate-900">{lang === 'vi' ? 'Về GreenDS' : 'About GreenDS'}</span>
        </div>
      </div>

      {/* 2. NATURAL EDITORIAL HERO SECTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#16A34A]">
              <Award className="w-4 h-4" />
              <span>
                {lang === 'vi'
                  ? 'THÀNH LẬP TỪ 2015 · OFFICIAL PARTNER GRAPHISOFT'
                  : 'FOUNDED IN 2015 · GRAPHISOFT OFFICIAL PARTNER'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
              {lang === 'vi' ? COMPANY_INFO.nameVi : COMPANY_INFO.nameEn}
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {lang === 'vi'
                ? 'GreenDS là Official Partner cao nhất của GRAPHISOFT tại Việt Nam về phân phối bản quyền phần mềm Archicad, đào tạo và tư vấn triển khai BIM. Suốt những năm qua, GreenDS tự hào là đối tác tin cậy của các tập đoàn, doanh nghiệp hàng đầu như FPT, AWAY GROUP, VACS, VMTs, TODA, Obayashi, Kajima, YKK AP Facade…'
                : 'GreenDS is Graphisoft’s highest-tier Official Partner in Vietnam for Archicad licensing, certified training, and BIM consulting — trusted by leading AEC enterprises including FPT, AWAY GROUP, VACS, VMTs, TODA, Obayashi, and Kajima.'}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {[
                lang === 'vi' ? 'Đối tác ủy quyền chính thức nhiều hãng quốc tế' : 'Authorized multi-vendor official partner',
                lang === 'vi' ? 'Đội ngũ kỹ sư BIM giàu kinh nghiệm thực chiến' : 'Experienced BIM & engineering specialists',
                lang === 'vi' ? 'Gia công bản vẽ chuẩn Nhật Bản & Châu Âu' : 'Japan & EU standard shop drawing team',
                lang === 'vi' ? 'Văn phòng hỗ trợ tại TP.HCM & Đà Nẵng' : 'Offices in HCMC & Da Nang',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                to="/bao-gia"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-sm font-bold transition-colors shadow-sm"
              >
                <span>{lang === 'vi' ? 'Liên hệ hợp tác & Tư vấn' : 'Partner & Contact Us'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/san-pham"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 hover:border-[#14532D] text-slate-800 hover:text-[#14532D] text-sm font-bold transition-colors"
              >
                <span>{lang === 'vi' ? 'Khám phá 15 phần mềm' : 'Explore Software'}</span>
              </Link>
            </div>
          </div>

          {/* Right: 2018 Certificate Showcase (Clean Borderless Photo) */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-xl bg-white">
              <img
                src="/images/wp/banners/Chung-nhang-best-seller-2018.jpg"
                alt="Chứng nhận Graphisoft Asia Best Seller 2018 - GreenDS"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-600 px-1">
              <span className="font-bold text-[#14532D]">🏆 GRAPHISOFT Asia Best Seller 2018</span>
              <span>Official Partner Certificate</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MILESTONES STRIP */}
      <section className="py-8 border-y border-slate-200/80 dark:border-emerald-500/15 bg-white/70 dark:bg-emerald-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((st) => (
            <div key={st.value} className="border-l-2 border-[#16A34A] dark:border-emerald-400 pl-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D] dark:text-emerald-400">
                {st.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{st.label}</div>
            </div>
          ))}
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
            <div className="flex items-center gap-4 pt-2">
              <img
                src="/images/wp/home/trophy-2018.jpg"
                alt="Cúp vinh danh Graphisoft Best Seller 2018"
                className="w-24 h-24 rounded-xl object-cover shadow-md"
              />
              <div className="text-xs sm:text-sm text-slate-700 space-y-1">
                <div className="font-bold text-[#14532D]">GRAPHISOFT Asia Best Seller 2018</div>
                <div className="text-slate-500">
                  {lang === 'vi'
                    ? 'Cam kết đồng hành lâu dài cùng cộng đồng Kiến trúc & Xây dựng Việt Nam.'
                    : 'Long-term commitment to Vietnam’s AEC community.'}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 text-white text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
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

      {/* 6. FAQ SECTION (#faq anchor for Navbar link) */}
      <section id="faq" className="scroll-mt-28 py-14 border-t border-slate-200/80 dark:border-emerald-500/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A]">FAQ</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {lang === 'vi' ? 'Câu hỏi thường gặp (Bản quyền, VAT & Hỗ trợ)' : 'Frequently Asked Questions (Licensing, VAT & Support)'}
            </h2>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-emerald-500/20 border-y border-slate-200 dark:border-emerald-500/20">
            {(lang === 'vi'
              ? [
                  { q: 'GreenDS có xuất hóa đơn VAT và chứng nhận bản quyền chính hãng không?', a: 'Có. Tất cả phần mềm do GreenDS phân phối đều được cấp chứng nhận bản quyền trực tiếp từ hãng (Graphisoft, Chaos, Fine Software, ZWSOFT...) kèm hóa đơn VAT 100%.' },
                  { q: 'Thời gian bàn giao License mất bao lâu sau khi thanh toán?', a: 'Với các phần mềm Cloud/SaaS (Archicad, BIMcloud, Enscape, V-Ray, D5...), License được kích hoạt trong vòng 24h làm việc.' },
                  { q: 'Doanh nghiệp có được hỗ trợ cài đặt và đào tạo chuyển giao không?', a: 'Đội ngũ kỹ sư GreenDS hỗ trợ cài đặt, thiết lập BIMcloud và tổ chức đào tạo In-house theo dự án thực tế của doanh nghiệp.' },
                ]
              : [
                  { q: 'Does GreenDS issue official VAT invoices and vendor certificates?', a: 'Yes. All software licenses distributed by GreenDS include direct vendor authorization certificates and full VAT invoices.' },
                  { q: 'How fast is license delivery after order confirmation?', a: 'Cloud and SaaS licenses (Archicad, BIMcloud, Enscape, V-Ray, D5...) are typically activated within 24 business hours.' },
                  { q: 'Do you provide onboarding, installation, and corporate training?', a: 'Yes. GreenDS BIM engineers provide full installation support, BIMcloud setup, and tailored corporate onboarding.' },
                ]
            ).map((item) => (
              <div key={item.q} className="py-4 space-y-1.5">
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
