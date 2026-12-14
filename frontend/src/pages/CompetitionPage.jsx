import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy,
  Award,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Phone,
  Mail,
  CheckCircle2,
  X,
  Users,
  Calendar,
} from 'lucide-react';

const COMPETITION_GALLERY = [
  '/images/wp/news_7621.jpg',
  '/images/wp/full/competition/c_3.png',
  '/images/wp/full/competition/c_9.jpg',
  '/images/wp/full/competition/c_6.png',
  '/images/wp/full/competition/c_8.png',
  '/images/wp/services/train-vgu-1.jpg',
];

export default function CompetitionPage({ lang }) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeRound, setActiveRound] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const heroImages = COMPETITION_GALLERY.slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((i) => (i + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const prizes =
    lang === 'vi'
      ? [
          { value: '50.000.000đ', label: 'Giải Nhất · Kèm chứng nhận Graphisoft & GreenDS' },
          { value: '25.000.000đ', label: 'Giải Nhì · Kèm chứng nhận chính thức' },
          { value: '15.000.000đ', label: 'Giải Ba · Kèm chứng nhận chính thức' },
          { value: '10+ Năm', label: 'Tổ chức thường niên từ 2014 trên toàn quốc' },
        ]
      : [
          { value: '50,000,000 VND', label: 'First Prize · Official Graphisoft & GreenDS Certificate' },
          { value: '25,000,000 VND', label: 'Second Prize · Official Certificate' },
          { value: '15,000,000 VND', label: 'Third Prize · Official Certificate' },
          { value: '10+ Years', label: 'Annual nationwide competition since 2014' },
        ];

  const rounds =
    lang === 'vi'
      ? [
          {
            badge: 'Vòng 1',
            title: 'Đề xuất Ý tưởng (Sơ khảo)',
            subtitle: 'Bản vẽ tay khổ A1 hoặc 80×100cm · Không bắt buộc tiếng Anh',
            items: [
              'Đầy đủ hình chiếu cần thiết (mặt bằng, mặt đứng, mặt cắt) vẽ tay.',
              'Phối cảnh diễn họa tay hoặc ảnh chụp mô hình đặt trong bối cảnh thực tế.',
              'Sơ đồ, chi tiết giải thích phương án, tên dự án và đoạn thuyết minh ý tưởng.',
              'Nộp file nén (*.zip / *.rar) theo đường link của Ban Tổ Chức.',
            ],
            note: 'Ban Giám Khảo chấm sơ khảo là Giảng viên do các trường Đại học chỉ định.',
          },
          {
            badge: 'Vòng 2',
            title: 'Thiết kế bằng Công nghệ BIM',
            subtitle: 'Sử dụng Archicad & BIMx · Ngôn ngữ bắt buộc: Tiếng Anh',
            items: [
              'Các đội vượt qua Vòng 1 được tham gia khóa đào tạo Archicad nâng cao miễn phí.',
              'Nộp file ARCHICAD Archive Project (.pla) kèm đầy đủ Layout Book.',
              'Nộp 01 file PDF khổ A1 (841×594mm) dàn trang toàn bộ thành phần từ Archicad.',
              'Nộp 01 file BIMx (.BIMX) gồm mô hình phối cảnh 3D và bộ dàn trang.',
            ],
            note: 'Chấm điểm bởi Hội đồng chuyên môn từ Graphisoft & GreenDS — chọn Top 10 vào Chung kết.',
          },
          {
            badge: 'Vòng 3',
            title: 'Chung kết & Thuyết trình',
            subtitle: 'Top 10 xuất sắc nhất · Thuyết trình bằng Tiếng Anh',
            items: [
              'Nộp trước bộ tài liệu thuyết trình: file BIMx, PowerPoint/PDF và video hỗ trợ (nếu có).',
              'Mỗi đội có 10 phút thuyết trình trực tiếp và 10 phút Q&A phản biện cùng Hội đồng.',
              'Trình diễn trực tiếp mô hình BIM trên máy tính & iPad do Ban Tổ Chức chuẩn bị.',
              'Trao giải Nhất (50 triệu), Nhì (25 triệu), Ba (15 triệu) & Giấy chứng nhận tham dự.',
            ],
            note: 'Hội đồng Chung kết gồm Giảng viên các trường, đại diện Graphisoft & các Nhà tài trợ.',
          },
        ]
      : [
          {
            badge: 'Round 1',
            title: 'Concept Proposal (Preliminary)',
            subtitle: 'Hand-drawn A1 or 80×100cm board · Vietnamese or English',
            items: [
              'All essential architectural projections (plans, elevations, sections) hand-drawn.',
              'Hand-rendered perspective or physical model photos placed in real context.',
              'Diagrams explaining design concept, project title, and brief narrative.',
              'Submit compressed package (*.zip / *.rar) via official BTC portal.',
            ],
            note: 'Evaluated by university faculty jury members.',
          },
          {
            badge: 'Round 2',
            title: 'BIM Design Development',
            subtitle: 'Archicad & BIMx · Mandatory language: English',
            items: [
              'Qualified teams receive free advanced Archicad training.',
              'Submit ARCHICAD Archive Project (.pla) with complete Layout Book.',
              'Submit 01 A1 PDF (841×594mm) compiled directly from Archicad layouts.',
              'Submit 01 BIMx (.BIMX) hyper-model package with 3D model and 2D sheets.',
            ],
            note: 'Judged by Graphisoft & GreenDS specialists — Top 10 advance to Finals.',
          },
          {
            badge: 'Round 3',
            title: 'Grand Finale Presentation',
            subtitle: 'Top 10 Finalists · Presented in English',
            items: [
              'Submit presentation deck (PPT/PDF), BIMx model, and supporting media.',
              '10-minute live presentation + 10-minute Q&A with the Jury.',
              'Live interactive BIMx walkthrough on BTC-provided workstations and iPads.',
              'Winners awarded 50M / 25M / 15M VND prizes and official certificates.',
            ],
            note: 'Judged by university professors, Graphisoft representatives, and sponsors.',
          },
        ];

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* 1. BREADCRUMB */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
          <Link to="/" className="hover:text-[#16A34A]">{lang === 'vi' ? 'Trang chủ' : 'Home'}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-slate-900">Archicad BIM Competition</span>
        </div>
      </div>

      {/* 2. NATURAL HERO SPLIT WITH SMOOTH CAROUSEL */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#16A34A]">
              <Trophy className="w-4 h-4" />
              <span>
                {lang === 'vi'
                  ? 'SÂN CHƠI THƯỜNG NIÊN TỪ 2014 – NAY'
                  : 'ANNUAL BIM COMPETITION · 2014 – PRESENT'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
              {lang === 'vi' ? 'Cuộc thi Archicad BIM Competition' : 'Archicad BIM Competition'}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {lang === 'vi'
                ? 'Sân chơi học thuật thường niên do GreenDS và Graphisoft phối hợp cùng các trường Đại học Kiến trúc & Xây dựng trên toàn quốc tổ chức từ năm 2014, thúc đẩy tư duy thiết kế bền vững và ứng dụng công nghệ BIM.'
                : 'An annual academic competition co-organized by GreenDS and Graphisoft with universities nationwide since 2014, promoting sustainable design and OpenBIM workflows.'}
            </p>

            <div className="pt-1 space-y-2.5 text-sm sm:text-base text-slate-800">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                <span>
                  {lang === 'vi'
                    ? 'Chủ đề: Trung tâm Tư vấn, Hỗ trợ Phát triển Năng lực (SDG & COP26)'
                    : 'Theme: Capacity Development & Advisory Center (UN SDGs & COP26)'}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                <span>
                  {lang === 'vi'
                    ? 'Đối tượng: Sinh viên ngành Kiến trúc & Xây dựng (Nhóm 3 thành viên)'
                    : 'Eligibility: Architecture & Civil Engineering students (Teams of 3)'}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                <span>
                  {lang === 'vi'
                    ? 'Đào tạo Archicad miễn phí cho các đội lọt vào Vòng 2'
                    : 'Free Archicad training for teams advancing to Round 2'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                to="/bao-gia"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-sm font-bold transition-colors shadow-sm"
              >
                <span>{lang === 'vi' ? 'Liên hệ BTC / Tài trợ' : 'Contact Organizers'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/san-pham/archicad"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 hover:border-[#14532D] text-slate-800 hover:text-[#14532D] text-sm font-bold transition-colors"
              >
                <span>{lang === 'vi' ? 'Tìm hiểu Archicad' : 'Explore Archicad'}</span>
              </Link>
            </div>
          </div>

          {/* Right: Smooth Hero Carousel */}
          <div className="lg:col-span-6 relative group">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xl bg-slate-100">
              {heroImages.map((imgSrc, idx) => {
                const active = heroIdx === idx;
                return (
                  <div
                    key={imgSrc}
                    className={`absolute inset-0 transition-all duration-1000 ease-out ${
                      active ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`Archicad BIM Competition ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/45 to-transparent z-20" />

              <button
                onClick={() => setHeroIdx((i) => (i - 1 + heroImages.length) % heroImages.length)}
                aria-label="Ảnh trước"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setHeroIdx((i) => (i + 1) % heroImages.length)}
                aria-label="Ảnh sau"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-4 z-30 flex items-center gap-1.5">
                {heroImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setHeroIdx(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      heroIdx === idx ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80 w-2'
                    }`}
                  />
                ))}
              </div>

              <div className="absolute bottom-3.5 right-4 z-30 rounded-xl bg-slate-950/70 backdrop-blur-md text-white px-3.5 py-1.5 text-xs font-semibold">
                {lang === 'vi' ? 'Sân chơi thường niên từ 2014 – Nay' : 'Annual BIM Competition · 2014 – Present'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRIZE STRUCTURE STRIP */}
      <section className="py-8 border-y border-slate-200/80 dark:border-emerald-500/15 bg-white/70 dark:bg-emerald-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {prizes.map((pr) => (
            <div key={pr.value} className="border-l-2 border-[#16A34A] dark:border-emerald-400 pl-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D] dark:text-emerald-400">
                {pr.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{pr.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 2-COLUMN DETAILS + STICKY SIDEBAR */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-14">
            {/* Design Brief & Site Requirements */}
            <div className="space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                  {lang === 'vi' ? 'YÊU CẦU ĐỀ TÀI' : 'COMPETITION BRIEF'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {lang === 'vi' ? 'Quy mô khu đất & Định hướng Thiết kế Bền vững' : 'Site Requirements & Sustainable Design'}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {lang === 'vi'
                  ? 'Chú trọng vào 17 mục tiêu phát triển bền vững (SDG) của Liên Hợp Quốc và cam kết của Việt Nam tại COP26, thí sinh tự do lựa chọn địa điểm trên lãnh thổ Việt Nam để thiết kế công trình mang lại giá trị thiết thực cho cộng đồng địa phương về môi trường, xã hội, kinh tế và văn hóa.'
                  : 'Aligned with the 17 UN Sustainable Development Goals and COP26 commitments, teams freely select a site across Vietnam to design a community-impacting center balancing environment, society, economy, and local culture.'}
              </p>

              <div className="grid sm:grid-cols-3 gap-6">
                <div className="pt-4 border-t border-slate-300/80">
                  <div className="font-display text-xl font-extrabold text-[#14532D]">7.000 – 10.000 m²</div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-1">
                    {lang === 'vi' ? 'Tổng diện tích khu đất' : 'Total site area'}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-300/80">
                  <div className="font-display text-xl font-extrabold text-[#14532D]">
                    {lang === 'vi' ? 'Tối đa 35%' : 'Max 35%'}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-1">
                    {lang === 'vi' ? 'Mật độ xây dựng cho phép' : 'Maximum site coverage'}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-300/80">
                  <div className="font-display text-xl font-extrabold text-[#14532D]">
                    {lang === 'vi' ? 'Tối đa 2 tầng' : 'Max 2 floors'}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-1">
                    {lang === 'vi' ? 'Quy mô chiều cao công trình' : 'Maximum building height'}
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Competition Rounds (Interactive Tabs) */}
            <div className="space-y-6 pt-4 border-t border-slate-200/80">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                  {lang === 'vi' ? 'LỘ TRÌNH TRANH TÀI' : 'COMPETITION ROUNDS'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {lang === 'vi' ? '3 Vòng thi & Yêu cầu nộp bài' : '3 Stages & Submission Guidelines'}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {rounds.map((r, idx) => (
                  <button
                    key={r.badge}
                    onClick={() => setActiveRound(idx)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      activeRound === idx
                        ? 'bg-[#14532D] text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-[#16A34A]'
                    }`}
                  >
                    {r.badge}: {r.title}
                  </button>
                ))}
              </div>

              <div className="pt-2 space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {rounds[activeRound].badge} — {rounds[activeRound].title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#16A34A] mt-0.5">
                    {rounds[activeRound].subtitle}
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {rounds[activeRound].items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-xs sm:text-sm text-slate-500 italic pt-2 border-t border-slate-200/70">
                  {rounds[activeRound].note}
                </div>
              </div>
            </div>

            {/* Competition Photo Gallery (Asymmetric + Lightbox) */}
            <div className="space-y-6 pt-4 border-t border-slate-200/80">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                  {lang === 'vi' ? 'HÌNH ẢNH CUỘC THI' : 'COMPETITION GALLERY'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {lang === 'vi' ? 'Khoảnh khắc & Tác phẩm qua các mùa giải' : 'Highlights & Past Editions'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                {COMPETITION_GALLERY.map((img, i) => {
                  const spanClass =
                    i === 0
                      ? 'sm:col-span-7 aspect-[16/10]'
                      : i === 1
                      ? 'sm:col-span-5 aspect-[16/10] sm:aspect-auto'
                      : 'sm:col-span-4 aspect-[4/3]';
                  return (
                    <button
                      type="button"
                      key={img}
                      onClick={() => setLightboxIdx(i)}
                      className={`group relative rounded-2xl overflow-hidden shadow-sm cursor-pointer ${spanClass}`}
                    >
                      <img
                        src={img}
                        alt={`Archicad BIM Competition ${i + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/15 transition-colors" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Sticky Organizer Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-7 space-y-5">
              <div className="text-center border-b border-slate-100 pb-4">
                <div className="text-xs font-bold uppercase tracking-widest text-[#16A34A] mb-1">
                  {lang === 'vi' ? 'BAN TỔ CHỨC' : 'ORGANIZERS'}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Archicad BIM Competition
                </h3>
              </div>

              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{lang === 'vi' ? 'Đội thi 3 sinh viên Kiến trúc / Xây dựng' : 'Teams of 3 students'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{lang === 'vi' ? 'Tổng giải thưởng tiền mặt 90.000.000đ' : '90M VND total cash prizes'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{lang === 'vi' ? 'Tổ chức thường niên từ năm 2014' : 'Annual since 2014'}</span>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100 text-center">
                <a
                  href="tel:0903877966"
                  className="inline-flex items-center gap-2 text-base font-bold text-[#14532D] hover:text-[#16A34A]"
                >
                  <Phone className="w-4 h-4" />
                  <span>0903 877 966</span>
                </a>
                <div>
                  <a
                    href="mailto:info@greends.com.vn"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:text-[#16A34A]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>info@greends.com.vn</span>
                  </a>
                </div>
              </div>

              <Link
                to="/bao-gia"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#14532D] hover:bg-[#16A34A] text-white font-bold text-sm transition-colors shadow-sm"
              >
                <span>{lang === 'vi' ? 'Liên hệ BTC & Nhà tài trợ' : 'Contact Organizers'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* GALLERY LIGHTBOX */}
      {lightboxIdx !== null && (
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
              setLightboxIdx((i) => (i - 1 + COMPETITION_GALLERY.length) % COMPETITION_GALLERY.length);
            }}
            aria-label="Ảnh trước"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <img
            src={COMPETITION_GALLERY[lightboxIdx]}
            alt={`Archicad BIM Competition ${lightboxIdx + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[85vh] w-auto rounded-2xl shadow-2xl object-contain"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i + 1) % COMPETITION_GALLERY.length);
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
