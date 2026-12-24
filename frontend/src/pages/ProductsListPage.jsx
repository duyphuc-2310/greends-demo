import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, Search, Layers, Puzzle, Check, Minus } from 'lucide-react';
import { PRODUCTS as ALL_PRODUCTS, PRODUCT_GROUPS } from '../data/products';
import { useCms, getMergedProducts } from '../data/cmsStore';
import wpProductImages from '../data/wpProductImages.json';

const SUBSCRIPTION_PLANS = [
  {
    id: 'archicad-studio',
    name: 'Archicad Studio',
    vendor: 'by Graphisoft',
    tagsVi: ['Thiết kế Kiến trúc', 'Cộng tác nội bộ'],
    tagsEn: ['Architectural design', 'Local collaboration'],
    descVi:
      'Hiện thực hóa ý tưởng BIM với công cụ thiết kế trực quan, làm việc nhóm nội bộ mượt mà và trình diễn BIMx ấn tượng. Lý tưởng cho Kiến trúc sư độc lập và văn phòng quy mô vừa.',
    descEn:
      'Bring your best BIM ideas to life by combining confident design, smooth local teamwork, and engaging client presentations into one smart solution.',
    to: '/san-pham/archicad',
    quoteTo: '/bao-gia?type=quote&product=archicad&license=Archicad%20Studio',
    badge: null,
  },
  {
    id: 'archicad-collaborate',
    name: 'Archicad Collaborate',
    vendor: 'by Graphisoft',
    tagsVi: ['Thiết kế Kiến trúc', 'Thiết kế MEP', 'Cộng tác BIMcloud'],
    tagsEn: ['Architectural design', 'MEP design', 'Cloud Collaboration'],
    descVi:
      'Nâng tầm mọi dự án với khả năng cộng tác đám mây BIMcloud SaaS, phối hợp đa bộ môn kiến trúc – kết cấu – MEP và tích hợp trí tuệ thiết kế thế hệ mới.',
    descEn:
      'Elevate every project with advanced cloud collaboration, cross-discipline coordination, and next-generation design intelligence built for teams.',
    to: '/san-pham/archicad',
    quoteTo: '/bao-gia?type=quote&product=archicad&license=Archicad%20Collaborate',
    badge: 'Phổ biến nhất',
  },
  {
    id: 'openbim-enterprise',
    name: 'OpenBIM Enterprise Suite',
    vendor: 'by Graphisoft · Solibri · Catenda',
    tagsVi: ['Kiểm tra QA/QC', 'OpenBIM CDE', 'ISO 19650'],
    tagsEn: ['Model Checking', 'OpenBIM CDE', 'ISO 19650'],
    descVi:
      'Giải pháp toàn diện cho chủ đầu tư và tổng thầu: kết hợp Archicad, kiểm tra xung đột Solibri Office và môi trường dữ liệu chung Catenda Hub chuẩn ISO 19650.',
    descEn:
      'All-in-one enterprise stack combining Archicad, Solibri model QA/QC, and Catenda Hub OpenBIM CDE compliant with ISO 19650.',
    to: '/san-pham/solibri',
    quoteTo: '/bao-gia?type=quote&product=solibri&license=OpenBIM%20Enterprise%20Suite',
    badge: 'Enterprise',
  },
];

const COMPARE_PLAN_ROWS = [
  {
    labelVi: 'Thiết kế 3D BIM & Hồ sơ bản vẽ 2D tự động',
    labelEn: '3D BIM Modeling & Automated 2D Documentation',
    studio: true,
    collaborate: true,
    enterprise: true,
  },
  {
    labelVi: 'Cộng tác đám mây thời gian thực (BIMcloud SaaS)',
    labelEn: 'Real-Time Cloud Collaboration (BIMcloud SaaS)',
    studio: false,
    collaborate: true,
    enterprise: true,
  },
  {
    labelVi: 'Trình diễn BIMx Pro & Kết nối Render Real-time',
    labelEn: 'BIMx Pro Presentation & Real-Time Render Live-Link',
    studio: true,
    collaborate: true,
    enterprise: true,
  },
  {
    labelVi: 'Thiết kế MEP tích hợp & AI Design Assistant',
    labelEn: 'Integrated MEP Design & AI Design Assistant',
    studio: false,
    collaborate: true,
    enterprise: true,
  },
  {
    labelVi: 'Kiểm tra xung đột Solibri & Môi trường CDE Catenda (ISO 19650)',
    labelEn: 'Solibri Clash Checking & Catenda OpenBIM CDE (ISO 19650)',
    studio: false,
    collaborate: false,
    enterprise: true,
  },
  {
    labelVi: 'Hỗ trợ kỹ thuật, hóa đơn VAT & Đào tạo chuyển giao GreenDS',
    labelEn: 'GreenDS Technical Support, VAT Invoice & Onboarding',
    studio: true,
    collaborate: true,
    enterprise: true,
  },
];

const ADDONS_LIST = [
  {
    slug: 'eptar',
    name: 'EPTAR Reinforcement',
    vendor: 'by EPTAR',
    descVi: 'Triển khai cốt thép 3D & bảng thống kê thép chuyên nghiệp ngay trong Archicad.',
    descEn: '3D reinforcement detailing and automated rebar schedules directly inside Archicad.',
  },
  {
    slug: 'bimx',
    name: 'BIMx Pro',
    vendor: 'by Graphisoft',
    descVi: 'Trình diễn mô hình 3D & bản vẽ 2D tương tác trực tiếp trên iPad, điện thoại và web.',
    descEn: 'Interactive 3D hyper-model and 2D sheet presentation on mobile, tablet, and web.',
  },
  {
    slug: 'veras',
    name: 'Veras AI',
    vendor: 'by Chaos / EvolveLAB',
    descVi: 'Tạo phương án phối cảnh ý tưởng nhanh bằng AI trực tiếp từ khung nhìn BIM/CAD.',
    descEn: 'AI-powered concept ideation and rendering directly from your BIM/CAD viewport.',
  },
  {
    slug: 'd5-render',
    name: 'D5 Render',
    vendor: 'by Dimension 5',
    descVi: 'Công cụ diễn họa real-time ray-tracing & AI hỗ trợ Archicad, SketchUp, Revit.',
    descEn: 'Real-time ray-tracing & AI rendering supporting Archicad, SketchUp, and Revit.',
  },
];

export default function ProductsListPage({ lang }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeGroup = searchParams.get('group') || 'all';
  const activeVendor = searchParams.get('vendor') || '';
  const [query, setQuery] = useState('');
  const [activeAnchor, setActiveAnchor] = useState('plans');
  const cms = useCms();
  // Merge custom products added in Admin, hide switched-off ones, and apply overrides
  const PRODUCTS = useMemo(() => getMergedProducts(ALL_PRODUCTS, cms), [cms]);

  useEffect(() => {
    if (activeVendor) {
      setActiveAnchor('products');
      setTimeout(() => {
        const el = document.getElementById('products');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, [activeVendor]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const vq = activeVendor.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchGroup = activeGroup === 'all' || p.group === activeGroup;
      const matchVendor = !vq || (p.vendor || '').toLowerCase().includes(vq) || (p.name || '').toLowerCase().includes(vq);
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.vendor.toLowerCase().includes(q) ||
        (p.summaryVi || '').toLowerCase().includes(q);
      return matchGroup && matchVendor && matchQ;
    });
  }, [activeGroup, activeVendor, query, PRODUCTS]);

  const scrollToSection = (id) => {
    setActiveAnchor(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white min-h-[75vh] pb-20">
      {/* 1. CLEAN BREADCRUMB + GRAPHISOFT-STYLE HEADER */}
      <section className="bg-[#FAF9F6] border-b border-slate-200/70 pt-6 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
            <Link to="/" className="hover:text-[#16A34A]">{lang === 'vi' ? 'Trang chủ' : 'Home'}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-slate-900">
              {lang === 'vi' ? 'Gói thuê bao & Phần mềm' : 'Plans & Products'}
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                {lang === 'vi' ? 'Gói giải pháp & Phần mềm Bản quyền' : 'Plans & Licensed Software'}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                {lang === 'vi'
                  ? `${PRODUCTS.length} giải pháp BIM, CAD, Diễn họa 3D và Địa kỹ thuật chính hãng được phân phối và hỗ trợ kỹ thuật trực tiếp bởi GreenDS.`
                  : `${PRODUCTS.length} genuine BIM, CAD, 3D rendering, and geotechnical solutions distributed and supported directly by GreenDS.`}
              </p>
            </div>
            <Link
              to="/bao-gia"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
            >
              <span>{lang === 'vi' ? 'Tư vấn chọn gói phù hợp' : 'Consult Licensing Plan'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. GRAPHISOFT-STYLE STICKY UNDERLINE SUB-NAV */}
      <div className="sticky top-[74px] z-30 bg-white/95 dark:bg-[#07140e]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-8 overflow-x-auto">
          {[
            { id: 'plans', labelVi: 'GÓI THUÊ BAO (PLANS)', labelEn: 'SUBSCRIPTION PLANS' },
            { id: 'products', labelVi: `PHẦN MỀM CHÍNH HÃNG (${PRODUCTS.length})`, labelEn: `PRODUCTS (${PRODUCTS.length})` },
            { id: 'addons', labelVi: 'ADD-ONS & MỞ RỘNG', labelEn: 'ADD-ONS & EXTENSIONS' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className={`py-4 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                activeAnchor === tab.id
                  ? 'border-[#14532D] text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {lang === 'vi' ? tab.labelVi : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* 3. SUBSCRIPTION PLANS (3 Graphisoft-style Borderless #FAF9F6 Cards) */}
      <section id="plans" className="scroll-mt-32 py-12 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-7">
          {lang === 'vi' ? 'Gói thuê bao chủ lực (Subscription plans)' : 'Subscription plans'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="rounded-2xl bg-[#FAF9F6] p-7 flex flex-col justify-between space-y-6 hover:bg-emerald-50/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#14532D] text-white flex items-center justify-center shadow-xs">
                    <Layers className="w-5 h-5" />
                  </div>
                  {plan.badge && (
                    <span className="px-3 py-1 rounded-full bg-white text-[11px] font-bold text-[#14532D] shadow-2xs">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">{plan.name}</h3>
                  <div className="text-xs text-slate-500 mt-0.5">{plan.vendor}</div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(lang === 'vi' ? plan.tagsVi : plan.tagsEn).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-white border border-slate-200/70 text-[11px] font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'vi' ? plan.descVi : plan.descEn}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between">
                <Link to={plan.to} className="text-xs font-bold text-slate-800 hover:text-[#14532D] inline-flex items-center gap-1">
                  {lang === 'vi' ? 'Chi tiết gói' : 'Learn more'} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to={plan.quoteTo}
                  className="px-3.5 py-1.5 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-xs font-bold transition-colors"
                >
                  {lang === 'vi' ? 'Liên hệ' : 'Contact Us'}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Compare Plans Matrix (Helps B2B Procurement Differentiate Suites vs Individual Products) */}
        <div className="mt-10 rounded-2xl border border-slate-200/80 dark:border-emerald-500/20 bg-white dark:bg-[#0D2116] overflow-hidden shadow-2xs">
          <div className="px-6 py-4 bg-slate-50/80 dark:bg-emerald-950/40 border-b border-slate-200/80 dark:border-emerald-500/15 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'vi' ? 'So sánh nhanh 3 Gói Thuê bao (Compare Plans)' : 'Quick Subscription Plans Comparison'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {lang === 'vi'
                  ? 'Giúp bộ phận mua hàng và Ban Giám đốc dễ dàng đối chiếu tính năng trước khi trình duyệt đầu tư.'
                  : 'Clear side-by-side matrix for procurement and leadership review.'}
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-[#14532D] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
              B2B Comparison Matrix
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-emerald-500/20 bg-white dark:bg-[#0B1C13]">
                  <th className="py-3.5 px-6 font-bold text-slate-700 dark:text-slate-200 w-[46%]">
                    {lang === 'vi' ? 'Hạng mục & Năng lực' : 'Capability'}
                  </th>
                  <th className="py-3.5 px-4 text-center font-display font-bold text-slate-900 dark:text-white w-[18%]">
                    Archicad Studio
                  </th>
                  <th className="py-3.5 px-4 text-center font-display font-bold text-[#14532D] dark:text-emerald-300 bg-emerald-50/50 dark:bg-emerald-500/10 w-[18%]">
                    Archicad Collaborate
                  </th>
                  <th className="py-3.5 px-4 text-center font-display font-bold text-slate-900 dark:text-white w-[18%]">
                    OpenBIM Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-emerald-500/15">
                {COMPARE_PLAN_ROWS.map((row) => (
                  <tr key={row.labelEn} className="even:bg-slate-50/50 dark:even:bg-emerald-950/20">
                    <td className="py-3 px-6 font-medium text-slate-700 dark:text-slate-200">
                      {lang === 'vi' ? row.labelVi : row.labelEn}
                    </td>
                    {[row.studio, row.collaborate, row.enterprise].map((included, idx) => (
                      <td
                        key={idx}
                        className={`py-3 px-4 text-center ${
                          idx === 1 ? 'bg-emerald-50/40 dark:bg-emerald-500/5' : ''
                        }`}
                      >
                        {included ? (
                          <span className="inline-flex w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-[#14532D] dark:text-emerald-300 items-center justify-center">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </span>
                        ) : (
                          <span className="inline-flex text-slate-300 dark:text-slate-600 items-center justify-center">
                            <Minus className="w-4 h-4" />
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. ALL PRODUCTS CATALOG (Filter Pills + Clean Cards) */}
      <section id="products" className="scroll-mt-32 py-12 border-t border-slate-200/70 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {lang === 'vi' ? 'Danh mục Phần mềm Chính hãng' : 'Products'}
          </h2>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'vi' ? 'Tìm phần mềm (Archicad, ZWCAD...)' : 'Search software...'}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-[#FAF9F6] border border-slate-200 text-sm focus:outline-none focus:border-[#16A34A]"
            />
          </div>
        </div>

        {/* Group & Vendor Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            onClick={() => setSearchParams({})}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              activeGroup === 'all' && !activeVendor
                ? 'bg-[#14532D] text-white'
                : 'bg-[#FAF9F6] text-slate-700 hover:bg-emerald-50'
            }`}
          >
            {lang === 'vi' ? `Tất cả (${PRODUCTS.length})` : `All (${PRODUCTS.length})`}
          </button>
          {PRODUCT_GROUPS.map((g) => (
            <button
              key={g.id}
              onClick={() => setSearchParams({ group: g.id })}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                activeGroup === g.id && !activeVendor
                  ? 'bg-[#14532D] text-white'
                  : 'bg-[#FAF9F6] text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {lang === 'vi' ? g.nameVi : g.nameEn}
            </button>
          ))}
          {activeVendor && (
            <button
              onClick={() => setSearchParams({})}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-100 text-[#14532D] border border-emerald-300 text-xs font-extrabold cursor-pointer hover:bg-emerald-200 transition-colors"
            >
              <span>{lang === 'vi' ? `Hãng: ${activeVendor}` : `Vendor: ${activeVendor}`}</span>
              <span>✕</span>
            </button>
          )}
        </div>

        {/* Clean Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => {
            const imgSrc = p.heroImg || wpProductImages[p.slug] || '/images/after_render.jpg';
            const isDiagram = imgSrc.endsWith('.svg') || /prod_catenda|bimcloud_2/i.test(imgSrc);
            return (
              <div
                key={p.slug}
                className="group rounded-2xl bg-[#FAF9F6] overflow-hidden border border-slate-200/60 hover:border-[#16A34A] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] w-full bg-white border-b border-slate-100 overflow-hidden flex items-center justify-center">
                    <img
                      src={imgSrc}
                      alt={p.name}
                      loading="lazy"
                      className={`w-full h-full ${isDiagram ? 'object-contain p-2' : 'object-cover'} group-hover:scale-[1.03] transition-transform duration-300`}
                    />
                  </div>
                  <div className="p-6 pb-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-500 font-medium">by {p.vendor}</span>
                      {(p.badgeVi || p.badgeEn) && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-emerald-200 text-[#14532D] text-[11px] font-bold">
                          {lang === 'vi' ? p.badgeVi : p.badgeEn}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {p.name}
                    </h3>
                    {p.licenseOptions?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {p.licenseOptions.slice(0, 2).map((lt) => (
                          <span
                            key={lt}
                            className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200/70 text-[11px] text-slate-600"
                          >
                            {lt}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 pt-1">
                      {lang === 'vi' ? p.summaryVi : p.summaryEn}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-slate-200/60 flex items-center justify-between gap-2">
                  <Link
                    to={`/san-pham/${p.slug}`}
                    className="text-xs sm:text-sm font-bold text-[#14532D] hover:text-[#16A34A] inline-flex items-center gap-1"
                  >
                    {lang === 'vi' ? 'Xem chi tiết' : 'Details'} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/bao-gia?product=${p.slug}`}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#14532D] text-[#14532D] font-bold text-xs transition-colors"
                  >
                    {lang === 'vi' ? 'Liên hệ' : 'Contact'}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. ADD-ONS & EXTENSIONS (4-Column Graphisoft Style) */}
      <section id="addons" className="scroll-mt-32 py-12 border-t border-slate-200/70 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-7">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {lang === 'vi' ? 'Add-ons & Công cụ mở rộng' : 'Add-ons & extensions'}
          </h2>
          <button
            onClick={() => {
              setSearchParams({ group: 'addons' });
              scrollToSection('products');
            }}
            className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#14532D] inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{lang === 'vi' ? 'XEM TẤT CẢ' : 'EXPLORE ALL'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ADDONS_LIST.map((ad) => (
            <Link
              key={ad.slug}
              to={`/san-pham/${ad.slug}`}
              className="group rounded-2xl bg-[#FAF9F6] p-6 hover:bg-emerald-50/40 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 text-[#14532D] flex items-center justify-center">
                  <Puzzle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#14532D]">
                    {ad.name}
                  </h3>
                  <div className="text-xs text-slate-500 mt-0.5">{ad.vendor}</div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === 'vi' ? ad.descVi : ad.descEn}
                </p>
              </div>
              <div className="text-xs font-bold text-[#16A34A] inline-flex items-center gap-1">
                <span>{lang === 'vi' ? 'Khám phá' : 'Explore'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. GRAPHISOFT-STYLE ROUNDED SPLIT CONTACT BANNER */}
      <section className="pt-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FAF9F6] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 h-60 sm:h-72 lg:h-80 overflow-hidden">
            <img
              src="/images/wp/services/train-vgu-1.jpg"
              alt="GreenDS Consulting Team"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {lang === 'vi' ? 'Liên hệ tư vấn bản quyền' : 'Contact us'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              {lang === 'vi'
                ? 'Bạn cần báo giá doanh nghiệp, nâng cấp bản quyền hay đặt lịch demo phần mềm trực tiếp cùng kỹ sư GreenDS? Hãy liên hệ ngay với chúng tôi.'
                : 'Do you have a purchase enquiry or need a product demo? Don’t hesitate to contact our team.'}
            </p>
            <div className="pt-2">
              <Link
                to="/bao-gia"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors shadow-sm"
              >
                <span>{lang === 'vi' ? 'LIÊN HỆ NGAY' : 'GET IN TOUCH'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
