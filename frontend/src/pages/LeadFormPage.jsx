import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COMPANY_INFO } from '../data/translations';

const SERVICE_OPTIONS = [
  { value: 'tu-van-bim', labelVi: 'Tư vấn & Triển khai BIM (OpenBIM)', labelEn: 'BIM Consulting & OpenBIM' },
  { value: 'dao-tao-bim', labelVi: 'Đào tạo BIM & Archicad', labelEn: 'BIM & Archicad Training' },
  { value: 'gia-cong-ban-ve', labelVi: 'Gia công Bản vẽ (Shop Drawing)', labelEn: 'Shop Drawing Outsourcing' },
  { value: 'ho-tro-ky-thuat', labelVi: 'Tối ưu Quy trình & Hỗ trợ Kỹ thuật', labelEn: 'Workflow & Technical Support' },
];

const REQUEST_TYPES = [
  { value: 'quote', labelVi: 'Báo giá bản quyền', labelEn: 'Software Licensing Quote' },
  { value: 'training', labelVi: 'Tư vấn & Đào tạo BIM', labelEn: 'BIM Consulting & Training' },
  { value: 'trial', labelVi: 'Đăng ký dùng thử', labelEn: 'Free Software Trial' },
  { value: 'outsourcing', labelVi: 'Gia công Bản vẽ (Shop Drawing)', labelEn: 'Shop Drawing Production' },
  { value: 'support', labelVi: 'Hỗ trợ kỹ thuật', labelEn: 'Technical Support' },
  { value: 'other', labelVi: 'Hợp tác khác', labelEn: 'Other Partnership' },
];

const OFFICE_MAPS = [
  {
    labelVi: 'Trụ sở chính TP.HCM',
    labelEn: 'HCMC Headquarters',
    query: 'An Phu Plaza 117-119 Ly Chinh Thang, Ho Chi Minh City',
  },
  {
    labelVi: 'Phòng BIM TP.HCM',
    labelEn: 'HCMC BIM Office',
    query: '90 Vo Thanh Trang, Tan Binh, Ho Chi Minh City',
  },
  {
    labelVi: 'Chi nhánh Đà Nẵng',
    labelEn: 'Da Nang Branch',
    query: 'Bach Dang Complex 50 Bach Dang, Hai Chau, Da Nang',
  },
];

export default function LeadFormPage({ lang, mode = 'quote' }) {
  const isVi = lang === 'vi';
  const [searchParams] = useSearchParams();

  const resolveInitialType = () => {
    const t = searchParams.get('type') || '';
    if (REQUEST_TYPES.some((r) => r.value === t)) return t;
    return mode === 'trial' ? 'trial' : 'quote';
  };

  const resolveInitialInterest = () => {
    const p = searchParams.get('product') || '';
    if (p) return p;
    const t = searchParams.get('type') || '';
    if (t === 'training') return 'dao-tao-bim';
    if (t === 'outsourcing') return 'gia-cong-ban-ve';
    return '';
  };

  const buildInitialNotes = () => {
    const lic = searchParams.get('license') || '';
    const qty = searchParams.get('qty') || '';
    if (!lic && !qty) return '';
    return isVi
      ? `Loại bản quyền: ${lic || 'Named license'} | Số lượng dự kiến: ${qty || 1}`
      : `License type: ${lic || 'Named license'} | Estimated seats: ${qty || 1}`;
  };

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    interest: resolveInitialInterest(),
    requestType: resolveInitialType(),
    notes: buildInitialNotes(),
    website: '', // honeypot chống spam
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [leadId, setLeadId] = useState('');
  const [activeMapIdx, setActiveMapIdx] = useState(0);

  useEffect(() => {
    const lic = searchParams.get('license') || '';
    const qty = searchParams.get('qty') || '';
    const urlProd = searchParams.get('product') || '';
    const urlType = searchParams.get('type') || '';
    const nextType = REQUEST_TYPES.some((r) => r.value === urlType)
      ? urlType
      : mode === 'trial'
      ? 'trial'
      : 'quote';
    const nextInterest =
      urlProd || (urlType === 'training' ? 'dao-tao-bim' : urlType === 'outsourcing' ? 'gia-cong-ban-ve' : '');

    setForm((prev) => ({
      ...prev,
      interest: nextInterest || prev.interest,
      requestType: nextType,
      notes:
        lic || qty
          ? `Loại bản quyền: ${lic || 'Named license'} | Số lượng dự kiến: ${qty || 1}`
          : prev.notes,
    }));
    setSubmitted(false);
  }, [searchParams, mode]);

  const validateForm = () => {
    const errs = {};
    const nameTrim = form.fullName.trim();
    const phoneClean = form.phone.replace(/[\s.\-()]/g, '');
    const emailTrim = form.email.trim();

    if (nameTrim.length < 2) {
      errs.fullName = isVi
        ? 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).'
        : 'Please enter your full name (at least 2 characters).';
    }
    if (!/^(0|\+?84)(3|5|7|8|9)\d{8}$/.test(phoneClean)) {
      errs.phone = isVi
        ? 'Số điện thoại chưa đúng chuẩn VN 10 số (VD: 0912 345 678).'
        : 'Please enter a valid 10-digit Vietnam phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(emailTrim)) {
      errs.email = isVi
        ? 'Email chưa đúng định dạng (VD: ten@congty.com).'
        : 'Please enter a valid work email address.';
    }
    if (!form.interest) {
      errs.interest = isVi
        ? 'Vui lòng chọn sản phẩm hoặc dịch vụ bạn đang quan tâm.'
        : 'Please select a product or service of interest.';
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const getInterestLabel = (val) => {
    const prod = PRODUCTS.find((p) => p.slug === val);
    if (prod) return prod.name;
    const svc = SERVICE_OPTIONS.find((s) => s.value === val);
    if (svc) return isVi ? svc.labelVi : svc.labelEn;
    return val;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const interestName = getInterestLabel(form.interest);
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          customerType: form.company.trim() ? 'business' : 'individual',
          products: form.interest ? [form.interest] : [],
          product: interestName || form.interest,
          requestType: form.requestType,
          notes: form.notes.trim(),
          website: form.website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || (isVi ? 'Không thể gửi yêu cầu lúc này.' : 'Unable to submit request right now.'));
      }
      setLeadId(data.leadId || '');
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        isVi
          ? `Chưa thể kết nối máy chủ (${err.message}). Vui lòng gọi Hotline ${COMPANY_INFO.hotline} hoặc gửi email tới ${COMPANY_INFO.email}.`
          : `Could not reach server (${err.message}). Please call ${COMPANY_INFO.hotline} or email ${COMPANY_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedProductObj = PRODUCTS.find((p) => p.slug === form.interest);
  const offices = isVi ? COMPANY_INFO.officesVi : COMPANY_INFO.officesEn;
  const activeMap = OFFICE_MAPS[activeMapIdx] || OFFICE_MAPS[0];

  const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-xl border bg-white dark:bg-[#08150E] text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15'
        : 'border-slate-300 dark:border-emerald-500/25 focus:border-[#15803D] focus:ring-[#15803D]/15'
    }`;

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#0F172A]">
      {/* 1. HERO SECTION — Dark Emerald Gradient with Extra Bottom Space for Floating Cards */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0E3B26] to-[#14532D] text-white">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="contact-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contact-hero-grid)" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 sm:pb-28 lg:pt-14 lg:pb-32">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#D1E7DA]/80 mb-7"
          >
            <Link to="/" className="hover:text-white transition">
              {isVi ? 'Trang chủ' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-white font-medium">{isVi ? 'Liên hệ' : 'Contact'}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Left 6 cols */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] leading-[1.12] tracking-[-0.02em] text-white">
                <span className="font-light">{isVi ? 'Liên hệ ' : 'Contact '}</span>
                <span className="font-bold">GreenDS</span>
              </h1>
            </div>

            {/* Right 6 cols */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-base sm:text-lg text-[#D1E7DA] leading-[1.65]">
                {isVi
                  ? 'Đội ngũ chuyên gia GreenDS sẵn sàng tư vấn cấu hình bản quyền chính hãng và lộ trình triển khai BIM tối ưu cho từng quy mô doanh nghiệp.'
                  : 'GreenDS specialists are ready to advise on official software licensing and practical BIM adoption tailored to your team size.'}
              </p>
              <div>
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 hover:bg-white/20 px-6 py-3 text-sm font-semibold text-white transition"
                >
                  <span>{isVi ? 'Gửi yêu cầu báo giá' : 'Request a Quote'}</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING CONTACT CARDS ROW (-mt-12 overlapping Hero bottom) */}
      <section className="relative z-10 -mt-12 sm:-mt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Offices */}
          <div className="bg-white rounded-2xl shadow-md border border-[#E2E8F0] border-t-4 border-t-[#15803D] p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EC] text-[#15803D] flex items-center justify-center">
                <MapPin className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h2 className="font-heading text-lg font-bold text-[#0F172A]">
                {isVi ? 'Văn phòng GreenDS' : 'GreenDS Offices'}
              </h2>
              <div className="space-y-2 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                {offices.map((of) => (
                  <p key={of.label}>
                    <strong className="text-[#0F172A]">{of.label}:</strong> {of.address}
                  </p>
                ))}
              </div>
            </div>
            <a
              href="#office-map"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition"
            >
              <span>{isVi ? 'Xem bản đồ văn phòng' : 'View office map'}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2: Hotline & Business Hours */}
          <div className="bg-white rounded-2xl shadow-md border border-[#E2E8F0] border-t-4 border-t-[#15803D] p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EC] text-[#15803D] flex items-center justify-center">
                <Phone className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h2 className="font-heading text-lg font-bold text-[#0F172A]">
                {isVi ? 'Hotline Tư vấn & Kỹ thuật' : 'Sales & Technical Hotline'}
              </h2>
              <a
                href={`tel:${COMPANY_INFO.hotlineRaw}`}
                className="block font-heading font-mono tabular-nums text-2xl font-bold text-[#15803D] hover:text-[#166534] transition"
              >
                {COMPANY_INFO.hotline}
              </a>
              <div className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]">
                <Clock className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                <span>
                  {isVi
                    ? 'Thứ 2 – Thứ 6 · 09:00 – 17:00 (Hỗ trợ trực tiếp & báo giá nhanh)'
                    : 'Monday – Friday · 09:00 – 17:00 (Direct licensing & BIM consultation)'}
                </span>
              </div>
            </div>
            <a
              href={`tel:${COMPANY_INFO.hotlineRaw}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition"
            >
              <span>{isVi ? 'Gọi tư vấn ngay' : 'Call now'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 3: Email & Zalo OA */}
          <div className="bg-white rounded-2xl shadow-md border border-[#E2E8F0] border-t-4 border-t-[#15803D] p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EC] text-[#15803D] flex items-center justify-center">
                <Mail className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h2 className="font-heading text-lg font-bold text-[#0F172A]">
                {isVi ? 'Email & Kênh trực tuyến' : 'Email & Online Channels'}
              </h2>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="block font-semibold text-base text-[#0F172A] hover:text-[#15803D] transition break-all"
              >
                {COMPANY_INFO.email}
              </a>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {isVi
                  ? 'Nhắn tin trực tiếp qua Zalo OA chính thức để nhận tư vấn cấu hình, dùng thử và báo giá nhanh.'
                  : 'Message our official Zalo OA for fast licensing guidance, trial keys, and technical help.'}
              </p>
            </div>
            <a
              href={COMPANY_INFO.zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isVi ? 'Nhắn Zalo OA GreenDS' : 'Chat on Zalo OA'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. CRM QUOTE FORM SECTION (#contact-form) — Soft #F4F7F5 */}
      <section id="contact-form" className="py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 cols — Sticky Header & Commitment Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-2">
                {isVi ? 'BIỂU MẪU TƯ VẤN DOANH NGHIỆP' : 'ENTERPRISE INQUIRY FORM'}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
                {isVi ? 'Gửi yêu cầu tư vấn & báo giá' : 'Request a consultation & quote'}
              </h2>
              <p className="mt-2.5 text-sm text-[#475569]">
                {isVi ? 'Các trường đánh dấu (*) là bắt buộc.' : 'Fields marked with (*) are required.'}
              </p>
            </div>

            {/* Commitment Box */}
            <div className="bg-white rounded-xl border border-[#D1E3D8] p-5 sm:p-6 space-y-3.5 shadow-2xs">
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#15803D]">
                {isVi ? 'Cam kết từ GreenDS' : 'GreenDS Service Commitment'}
              </div>
              <ul className="space-y-3">
                {(isVi
                  ? [
                      'Phản hồi báo giá chính hãng trong 2 giờ làm việc',
                      'Tư vấn tối ưu số lượng license theo nhu cầu thực tế',
                      'Hỗ trợ cài đặt & hướng dẫn kỹ thuật sau mua',
                    ]
                  : [
                      'Official vendor quote response within 2 business hours',
                      'Right-sized license guidance tailored to your real team needs',
                      'Post-purchase installation setup & ongoing technical support',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#475569]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" strokeWidth={2.2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Optional direct official vendor trial link if arriving via Trial flow */}
            {(mode === 'trial' || form.requestType === 'trial') && selectedProductObj?.trialUrl && (
              <div className="rounded-xl bg-[#E8F5EC] border border-[#D1E3D8] p-4 space-y-2.5">
                <div className="text-xs font-bold text-[#166534]">
                  {isVi
                    ? `Cổng tải dùng thử chính thức từ ${selectedProductObj.vendor}:`
                    : `Official ${selectedProductObj.vendor} trial portal:`}
                </div>
                <a
                  href={selectedProductObj.trialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold transition"
                >
                  <span>
                    {isVi ? `Mở trang Dùng thử ${selectedProductObj.name}` : `Open ${selectedProductObj.name} Trial`}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Right 7 cols — Clean Streamlined B2B Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 lg:p-10 shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#E8F5EC] text-[#15803D] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#0F172A]">
                  {isVi ? 'Đã tiếp nhận yêu cầu thành công!' : 'Request Submitted Successfully!'}
                </h3>
                {leadId && (
                  <div className="inline-block px-3.5 py-1 rounded-full bg-[#E8F5EC] border border-[#D1E3D8] font-mono text-xs font-bold text-[#166534]">
                    {isVi ? 'Mã hồ sơ:' : 'Reference ID:'} {leadId}
                  </div>
                )}
                <p className="text-sm sm:text-base text-[#475569] max-w-md mx-auto leading-relaxed">
                  {isVi
                    ? `Cảm ơn ${form.fullName}. Yêu cầu về ${getInterestLabel(form.interest)} đã được chuyển tới chuyên viên GreenDS — chúng tôi sẽ phản hồi trong vòng 2 giờ làm việc.`
                    : `Thank you ${form.fullName}. Your inquiry regarding ${getInterestLabel(form.interest)} has been received — our team will respond within 2 business hours.`}
                </p>
                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/"
                    className="px-6 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition"
                  >
                    {isVi ? 'Về Trang chủ' : 'Back to Home'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm((prev) => ({ ...prev, notes: '' }));
                    }}
                    className="px-6 py-3 rounded-full border border-[#E2E8F0] hover:border-[#15803D] text-[#0F172A] text-sm font-semibold transition cursor-pointer"
                  >
                    {isVi ? 'Gửi yêu cầu khác' : 'Submit Another Request'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Row 1: Full Name * | Phone * */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="lead-fullname" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {isVi ? 'Họ và tên *' : 'Full Name *'}
                    </label>
                    <input
                      id="lead-fullname"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (fieldErrors.fullName) setFieldErrors({ ...fieldErrors, fullName: '' });
                      }}
                      placeholder={isVi ? 'Nhập họ và tên' : 'Enter your full name'}
                      className={inputClass(fieldErrors.fullName)}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-phone" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {isVi ? 'Số điện thoại *' : 'Phone Number *'}
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: '' });
                      }}
                      placeholder="0912 345 678"
                      className={inputClass(fieldErrors.phone)}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Work Email * | Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="lead-email" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {isVi ? 'Email công việc *' : 'Work Email *'}
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                      }}
                      placeholder={isVi ? 'ten@congty.com' : 'name@company.com'}
                      className={inputClass(fieldErrors.email)}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-company" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {isVi ? 'Tên công ty / Tổ chức' : 'Company / Organization'}
                    </label>
                    <input
                      id="lead-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder={isVi ? 'Tên doanh nghiệp hoặc văn phòng thiết kế' : 'Company or studio name'}
                      className={inputClass(false)}
                    />
                  </div>
                </div>

                {/* Row 3: Product / Service * | Primary Request Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="lead-interest" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {isVi ? 'Sản phẩm / Dịch vụ quan tâm *' : 'Product / Service of Interest *'}
                    </label>
                    <select
                      id="lead-interest"
                      required
                      value={form.interest}
                      onChange={(e) => {
                        setForm({ ...form, interest: e.target.value });
                        if (fieldErrors.interest) setFieldErrors({ ...fieldErrors, interest: '' });
                      }}
                      className={inputClass(fieldErrors.interest)}
                    >
                      <option value="">
                        {isVi ? '-- Chọn phần mềm hoặc dịch vụ --' : '-- Select software or service --'}
                      </option>
                      <optgroup label={isVi ? 'Phần mềm Bản quyền' : 'Licensed Software'}>
                        {PRODUCTS.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.name} ({p.vendor})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={isVi ? 'Dịch vụ GreenDS' : 'GreenDS Services'}>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s.value} value={s.value}>
                            {isVi ? s.labelVi : s.labelEn}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    {fieldErrors.interest && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.interest}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-type" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {isVi ? 'Nhu cầu chính' : 'Primary Inquiry'}
                    </label>
                    <select
                      id="lead-type"
                      value={form.requestType}
                      onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                      className={inputClass(false)}
                    >
                      {REQUEST_TYPES.map((rt) => (
                        <option key={rt.value} value={rt.value}>
                          {isVi ? rt.labelVi : rt.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 4: Details Textarea (4 rows) */}
                <div>
                  <label htmlFor="lead-notes" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    {isVi ? 'Chi tiết yêu cầu' : 'Project / Licensing Details'}
                  </label>
                  <textarea
                    id="lead-notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder={
                      isVi
                        ? 'Gợi ý: Số lượng bản quyền dự kiến, quy mô đội ngũ hoặc thời gian mong muốn triển khai...'
                        : 'Tip: Include estimated license count, team size, or target timeline...'
                    }
                    className={inputClass(false)}
                  />
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-1 space-y-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white font-heading font-semibold text-sm sm:text-base shadow-sm flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{isVi ? 'Đang gửi yêu cầu...' : 'Submitting request...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{isVi ? 'Gửi yêu cầu tư vấn' : 'Send Consultation Request'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-xs text-[#64748B] text-center">
                    <Lock className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                    <span>
                      {isVi
                        ? 'Thông tin doanh nghiệp của bạn được bảo mật tuyệt đối và chỉ phục vụ mục đích tư vấn từ GreenDS.'
                        : 'Your business information is kept strictly confidential and used solely for GreenDS consultation.'}
                    </span>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. GOOGLE MAPS SECTION (Real GreenDS Offices) — White */}
      <section id="office-map" className="bg-white py-14 lg:py-16 border-t border-[#E2E8F0] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-1">
                {isVi ? 'BẢN ĐỒ CHỈ ĐƯỜNG' : 'OFFICE LOCATIONS'}
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A]">
                {isVi ? 'Vị trí các văn phòng GreenDS' : 'Find GreenDS Offices'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {OFFICE_MAPS.map((om, idx) => {
                const active = idx === activeMapIdx;
                return (
                  <button
                    key={om.query}
                    type="button"
                    onClick={() => setActiveMapIdx(idx)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-[#15803D] text-white border-[#15803D]'
                        : 'bg-[#F8FAF9] text-[#475569] border-[#E2E8F0] hover:border-[#15803D] hover:text-[#15803D]'
                    }`}
                  >
                    {isVi ? om.labelVi : om.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-xs h-80 bg-[#F4F7F5]">
            <iframe
              title={isVi ? activeMap.labelVi : activeMap.labelEn}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeMap.query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
