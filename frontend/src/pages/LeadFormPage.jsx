import { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Send,
  ExternalLink,
  AlertCircle,
  Loader2,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Lock,
  ChevronDown,
  Check,
  X,
  Search,
  User,
  Building2,
  Clock,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COMPANY_INFO } from '../data/translations';

export default function LeadFormPage({ lang, mode = 'quote' }) {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';
  const initialTypeParam = searchParams.get('type') || '';
  const validTypes = ['quote', 'trial', 'training', 'outsourcing'];
  const resolvedInitialType = validTypes.includes(initialTypeParam)
    ? initialTypeParam
    : mode === 'trial'
    ? 'trial'
    : 'quote';
  const initialLicense = searchParams.get('license') || '';
  const initialQty = searchParams.get('qty') || '';
  const initialNote =
    initialLicense || initialQty
      ? `Loại bản quyền: ${initialLicense || 'Named license'} | Số lượng: ${initialQty || 1}`
      : '';
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [leadId, setLeadId] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    customerType: 'business',
    products: initialProduct ? [initialProduct] : [],
    requestType: resolvedInitialType,
    licenseQty: '2–5',
    osPlatform: 'Windows',
    referralSource: '',
    notes: initialNote,
    website: '', // honeypot chống spam
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [prodMenuOpen, setProdMenuOpen] = useState(false);
  const [prodSearch, setProdSearch] = useState('');
  const prodMenuRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (prodMenuRef.current && !prodMenuRef.current.contains(e.target)) {
        setProdMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    const lic = searchParams.get('license');
    const q = searchParams.get('qty');
    const urlProd = searchParams.get('product');
    const urlType = searchParams.get('type');
    const nextType = ['quote', 'trial', 'training', 'outsourcing'].includes(urlType)
      ? urlType
      : mode === 'trial'
      ? 'trial'
      : 'quote';
    setForm((prev) => ({
      ...prev,
      products: urlProd ? [urlProd] : [],
      requestType: nextType,
      notes: lic || q ? `Loại bản quyền: ${lic || 'Named license'} | Số lượng: ${q || 1}` : prev.notes,
    }));
    setSubmitted(false);
  }, [searchParams, mode]);

  const toggleProduct = (slug) => {
    setForm((prev) => {
      const exists = prev.products.includes(slug);
      const next = exists ? prev.products.filter((s) => s !== slug) : [...prev.products, slug];
      return { ...prev, products: next };
    });
    if (fieldErrors.products) setFieldErrors((prev) => ({ ...prev, products: '' }));
  };

  const validateForm = () => {
    const errs = {};
    const nameTrim = form.fullName.trim();
    const phoneClean = form.phone.replace(/[\s.\-()]/g, '');
    const emailTrim = form.email.trim();
    const companyTrim = form.company.trim();

    if (nameTrim.length < 2) {
      errs.fullName = lang === 'vi' ? 'Vui lòng nhập họ tên đầy đủ (tối thiểu 2 ký tự).' : 'Please enter your full name.';
    }
    if (!/^(0|\+?84)(3|5|7|8|9)\d{8}$/.test(phoneClean)) {
      errs.phone =
        lang === 'vi'
          ? 'Số điện thoại phải đúng chuẩn VN 10 số (VD: 0912 345 678 hoặc +84912345678).'
          : 'Please enter a valid 10-digit Vietnam phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(emailTrim)) {
      errs.email =
        lang === 'vi'
          ? 'Email chưa đúng định dạng (VD: ten@congty.com).'
          : 'Please enter a valid email address.';
    }
    if (form.customerType === 'business' && companyTrim.length < 2) {
      errs.company =
        lang === 'vi'
          ? 'Vui lòng nhập Tên công ty / Tổ chức.'
          : 'Please enter your company or organization name.';
    }
    const requiresProduct = form.requestType === 'quote' || form.requestType === 'trial' || form.requestType === 'consult';
    if (requiresProduct && (!form.products || form.products.length === 0)) {
      errs.products =
        lang === 'vi' ? 'Vui lòng chọn ít nhất 1 phần mềm quan tâm.' : 'Please select at least 1 software.';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateForm()) return;

    setSubmitting(true);

    try {
      const metaParts = [
        `Đối tượng: ${form.customerType === 'business' ? 'Doanh nghiệp' : 'Cá nhân'}`,
        form.licenseQty ? `SL bản quyền dự kiến: ${form.licenseQty}` : '',
        form.requestType === 'trial' && form.osPlatform ? `HĐH: ${form.osPlatform}` : '',
        form.referralSource ? `Biết đến qua: ${form.referralSource}` : '',
      ].filter(Boolean);
      const extraNote = metaParts.length ? `[${metaParts.join(' | ')}]` : '';
      const combinedNotes = [extraNote, form.notes.trim()].filter(Boolean).join('\n');
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          notes: combinedNotes,
          product: form.products.join(', '),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Không thể gửi yêu cầu lúc này.');
      }
      setLeadId(data.leadId || '');
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        lang === 'vi'
          ? `Chưa thể kết nối máy chủ (${err.message}). Vui lòng gọi Hotline ${COMPANY_INFO.hotline} hoặc gửi email trực tiếp tới ${COMPANY_INFO.email}.`
          : `Could not reach server (${err.message}). Please call ${COMPANY_INFO.hotline} or email ${COMPANY_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedNames = form.products
    .map((slug) => PRODUCTS.find((p) => p.slug === slug)?.name || slug)
    .join(', ');

  const selectedProd = PRODUCTS.find((p) => p.slug === (form.products[0] || ''));
  const hasPreselected = !!searchParams.get('product');
  const offices = lang === 'vi' ? COMPANY_INFO.officesVi : COMPANY_INFO.officesEn;
  const needsProduct = form.requestType === 'quote' || form.requestType === 'trial' || form.requestType === 'consult';
  const reqCards = [
    { id: 'quote', vi: 'Nhận Báo giá', en: 'Request Quote' },
    { id: 'trial', vi: 'Đăng ký Dùng thử', en: 'Free Trial' },
    { id: 'training', vi: 'Tư vấn Đào tạo', en: 'BIM Training' },
    { id: 'outsourcing', vi: 'Gia công Bản vẽ', en: 'Shop Drawing' },
  ];
  const inputCls = (hasErr, hasLeftIcon = false) =>
    `w-full ${hasLeftIcon ? 'pl-10 pr-4' : 'px-4'} py-2.5 rounded-xl border bg-white dark:bg-[#08150E] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 transition-all text-sm ${
      hasErr
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15'
        : 'border-slate-200 dark:border-emerald-500/25 focus:border-emerald-500 focus:ring-emerald-500/10'
    }`;
  const referralOptions =
    lang === 'vi'
      ? ['Google', 'Facebook', 'Hội thảo / Sự kiện', 'Đối tác / Bạn bè giới thiệu', 'Khác']
      : ['Google Search', 'Facebook', 'Webinar / Event', 'Partner / Colleague Referral', 'Other'];

  return (
    <div className="py-12 bg-gradient-to-b from-green-50/70 to-white dark:from-[#07140e] dark:to-[#07120c] min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white dark:bg-[#0D2116] rounded-2xl border border-green-200 dark:border-emerald-500/20 shadow-xl p-6 sm:p-10">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-green-100 text-[#16A34A] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#14532D]">
                {lang === 'vi' ? 'Đã ghi nhận yêu cầu thành công!' : 'Request Submitted Successfully!'}
              </h2>
              {leadId && (
                <div className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-[#14532D]">
                  {lang === 'vi' ? 'Mã hồ sơ:' : 'Reference ID:'} {leadId}
                </div>
              )}
              <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
                {lang === 'vi'
                  ? `Cảm ơn ${form.fullName}. Yêu cầu ${form.requestType === 'trial' ? 'Dùng thử' : 'Báo giá'} phần mềm ${selectedNames} đã được gửi tới đội ngũ GreenDS. Chúng tôi sẽ phản hồi trong vòng 24h làm việc.`
                  : `Thank you ${form.fullName}. Your request for ${selectedNames} has been received by GreenDS.`}
              </p>
              <div className="pt-4 flex justify-center gap-3">
                <Link to="/" className="px-5 py-2.5 rounded-xl bg-[#14532D] text-white font-bold text-sm">
                  {lang === 'vi' ? 'Về Trang chủ' : 'Back to Home'}
                </Link>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm cursor-pointer"
                >
                  {lang === 'vi' ? 'Gửi yêu cầu khác' : 'Submit Another'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-[#14532D] text-xs font-extrabold mb-2">
                  {form.requestType === 'trial'
                    ? lang === 'vi' ? 'ĐĂNG KÝ DÙNG THỬ MIỄN PHÍ' : 'FREE TRIAL REGISTRATION'
                    : lang === 'vi' ? 'LIÊN HỆ TƯ VẤN CHÍNH HÃNG' : 'OFFICIAL CONSULTATION & CONTACT'}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                  {form.requestType === 'trial'
                    ? lang === 'vi' ? 'Trải nghiệm Phần mềm Bản quyền' : 'Start Your Software Trial'
                    : lang === 'vi' ? 'Liên hệ Đội ngũ GreenDS' : 'Contact GreenDS Specialists'}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {hasPreselected
                    ? lang === 'vi'
                      ? 'Điền thông tin bên dưới — hệ thống đã tự động chọn sẵn phần mềm bạn đang quan tâm.'
                      : 'Complete the form below — your selected product has been pre-filled.'
                    : lang === 'vi'
                    ? 'Chọn các giải pháp bạn quan tâm và điền thông tin, chuyên gia GreenDS sẽ liên hệ tư vấn.'
                    : 'Select the solutions you are interested in and our specialists will contact you.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />
                {(mode === 'trial' || form.requestType === 'trial') && selectedProd?.trialUrl && (
                  <div className="p-4 rounded-xl bg-green-50 border border-green-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs sm:text-sm text-[#14532D]">
                      <strong>{lang === 'vi' ? `Link dùng thử chính thức từ ${selectedProd.vendor}:` : `Official ${selectedProd.vendor} trial portal:`}</strong>
                      <div className="text-slate-600 truncate max-w-md">{selectedProd.trialUrl}</div>
                    </div>
                    <a
                      href={selectedProd.trialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#14532D] text-white text-xs font-bold hover:bg-[#16A34A]"
                    >
                      {lang === 'vi' ? `Mở trang Dùng thử ${selectedProd.name}` : `Open ${selectedProd.name} Trial`}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                    {lang === 'vi' ? 'Loại yêu cầu *' : 'Request Type *'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {reqCards.map((c) => {
                      const active = form.requestType === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setForm((p) => ({ ...p, requestType: c.id }));
                            if ((c.id === 'training' || c.id === 'outsourcing') && fieldErrors.products) {
                              setFieldErrors((p) => ({ ...p, products: '' }));
                            }
                          }}
                          className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                            active
                              ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm shadow-emerald-600/20'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 dark:bg-[#08150E] dark:text-slate-200 dark:border-emerald-500/25 dark:hover:border-emerald-400'
                          }`}
                        >
                          {lang === 'vi' ? c.vi : c.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Type Radio: Doanh nghiệp (default) / Cá nhân */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                    {lang === 'vi' ? 'Quý khách cần tư vấn cho *' : 'Consultation for *'}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'business', vi: 'Doanh nghiệp', en: 'Business / Organization', icon: Building2 },
                      { id: 'individual', vi: 'Cá nhân', en: 'Individual', icon: User },
                    ].map((opt) => {
                      const active = form.customerType === opt.id;
                      const Icon = opt.icon;
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition-all ${
                            active
                              ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-500/15 text-[#14532D] dark:text-emerald-300 ring-2 ring-emerald-500/15'
                              : 'border-slate-200 dark:border-emerald-500/25 bg-white dark:bg-[#08150E] text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="customerType"
                            value={opt.id}
                            checked={active}
                            onChange={() => {
                              setForm((p) => ({
                                ...p,
                                customerType: opt.id,
                                licenseQty: opt.id === 'individual' ? '1 (Cá nhân)' : p.licenseQty === '1 (Cá nhân)' ? '2–5' : p.licenseQty,
                              }));
                              if (opt.id === 'individual' && fieldErrors.company) {
                                setFieldErrors((p) => ({ ...p, company: '' }));
                              }
                            }}
                            className="accent-emerald-600 w-4 h-4 shrink-0"
                          />
                          <Icon className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{lang === 'vi' ? opt.vi : opt.en}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* GROUP 1: THÔNG TIN LIÊN HỆ */}
                <div className="pt-3 border-t border-slate-100 dark:border-emerald-500/15 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-[#14532D] dark:text-emerald-300 text-[11px] font-extrabold flex items-center justify-center">
                      1
                    </span>
                    <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#14532D] dark:text-emerald-400">
                      {lang === 'vi' ? 'Thông tin liên hệ' : 'Contact Information'}
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                        {lang === 'vi' ? 'Họ và tên *' : 'Full Name *'}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
                          }}
                          placeholder={lang === 'vi' ? 'Nguyễn Văn A' : 'John Doe'}
                          className={inputCls(fieldErrors.fullName, true)}
                        />
                      </div>
                      {fieldErrors.fullName && (
                        <p className="text-xs text-red-600 font-semibold mt-1">{fieldErrors.fullName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                        {lang === 'vi' ? 'Số điện thoại *' : 'Phone Number *'}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                          }}
                          placeholder="0912 345 678"
                          className={inputCls(fieldErrors.phone, true)}
                        />
                      </div>
                      {fieldErrors.phone && (
                        <p className="text-xs text-red-600 font-semibold mt-1">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                        {lang === 'vi' ? 'Email công việc *' : 'Work Email *'}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                          }}
                          placeholder="name@company.com"
                          className={inputCls(fieldErrors.email, true)}
                        />
                      </div>
                      {fieldErrors.email && (
                        <p className="text-xs text-red-600 font-semibold mt-1">{fieldErrors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                        {form.customerType === 'business'
                          ? lang === 'vi'
                            ? 'Tên công ty / Tổ chức *'
                            : 'Company / Organization *'
                          : lang === 'vi'
                          ? 'Tên công ty / Tổ chức (tùy chọn)'
                          : 'Company / Organization (optional)'}
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required={form.customerType === 'business'}
                          type="text"
                          value={form.company}
                          onChange={(e) => {
                            setForm({ ...form, company: e.target.value });
                            if (fieldErrors.company) setFieldErrors((p) => ({ ...p, company: '' }));
                          }}
                          placeholder={lang === 'vi' ? 'Công ty TNHH / Tập đoàn...' : 'Company or organization name...'}
                          className={inputCls(fieldErrors.company, true)}
                        />
                      </div>
                      {fieldErrors.company && (
                        <p className="text-xs text-red-600 font-semibold mt-1">{fieldErrors.company}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* GROUP 2: NỘI DUNG CẦN TƯ VẤN */}
                <div className="pt-3 border-t border-slate-100 dark:border-emerald-500/15 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-[#14532D] dark:text-emerald-300 text-[11px] font-extrabold flex items-center justify-center">
                      2
                    </span>
                    <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#14532D] dark:text-emerald-400">
                      {lang === 'vi' ? 'Nội dung cần tư vấn' : 'Consultation Details'}
                    </h2>
                  </div>

                <div ref={prodMenuRef} className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
                      {needsProduct
                        ? lang === 'vi'
                          ? 'Phần mềm quan tâm * (có thể chọn nhiều)'
                          : 'Software of Interest * (multi-select)'
                        : lang === 'vi'
                        ? 'Phần mềm quan tâm (không bắt buộc)'
                        : 'Software of Interest (optional)'}
                    </label>
                    <span className="text-xs font-bold text-[#16A34A]">
                      {lang === 'vi' ? `Đã chọn: ${form.products.length}` : `Selected: ${form.products.length}`}
                    </span>
                  </div>

                  {/* Compact Multi-select Dropdown Trigger */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setProdMenuOpen((o) => !o)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setProdMenuOpen((o) => !o);
                      }
                    }}
                    className={`w-full min-h-[46px] px-3.5 py-2 rounded-xl border bg-white dark:bg-[#08150E] flex items-center justify-between gap-2 cursor-pointer transition-all ${
                      fieldErrors.products
                        ? 'border-red-500 ring-4 ring-red-500/15'
                        : prodMenuOpen
                        ? 'border-emerald-500 ring-4 ring-emerald-500/10'
                        : 'border-slate-200 dark:border-emerald-500/25 hover:border-emerald-400'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5 flex-1">
                      {form.products.length === 0 ? (
                        <span className="text-sm text-slate-400">
                          {lang === 'vi'
                            ? 'Bấm để chọn một hoặc nhiều phần mềm...'
                            : 'Click to select one or more software...'}
                        </span>
                      ) : (
                        form.products.map((slug) => {
                          const prod = PRODUCTS.find((p) => p.slug === slug);
                          return (
                            <span
                              key={slug}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/35 text-xs font-bold text-[#14532D] dark:text-emerald-300"
                            >
                              <span>{prod ? prod.name : slug}</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleProduct(slug);
                                }}
                                aria-label="Bỏ chọn"
                                className="hover:text-red-500 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          );
                        })
                      )}
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        prodMenuOpen ? 'rotate-180 text-emerald-600' : ''
                      }`}
                    />
                  </div>

                  {/* Collapsible Multi-Select Dropdown Panel */}
                  {prodMenuOpen && (
                    <div className="absolute left-0 right-0 mt-1.5 z-30 rounded-2xl bg-white dark:bg-[#0A1F14] border border-slate-200 dark:border-emerald-500/30 shadow-xl overflow-hidden">
                      <div className="p-2.5 border-b border-slate-100 dark:border-emerald-500/15 flex items-center gap-2">
                        <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                        <input
                          type="text"
                          value={prodSearch}
                          onChange={(e) => setProdSearch(e.target.value)}
                          placeholder={lang === 'vi' ? 'Tìm nhanh phần mềm (Archicad, ZWCAD, GEO5...)' : 'Filter software...'}
                          className="w-full text-xs sm:text-sm bg-transparent text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none py-1"
                        />
                        {prodSearch && (
                          <button
                            type="button"
                            onClick={() => setProdSearch('')}
                            className="text-slate-400 hover:text-slate-600 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="max-h-60 overflow-y-auto p-2 grid grid-cols-1 sm:grid-cols-2 gap-1">
                        {PRODUCTS.filter(
                          (p) =>
                            !prodSearch.trim() ||
                            p.name.toLowerCase().includes(prodSearch.toLowerCase()) ||
                            p.vendor.toLowerCase().includes(prodSearch.toLowerCase())
                        ).map((p) => {
                          const checked = form.products.includes(p.slug);
                          return (
                            <button
                              key={p.slug}
                              type="button"
                              onClick={() => toggleProduct(p.slug)}
                              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs font-bold transition-colors cursor-pointer ${
                                checked
                                  ? 'bg-emerald-50 dark:bg-emerald-500/20 text-[#14532D] dark:text-emerald-300'
                                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-emerald-950/60'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                                    checked
                                      ? 'bg-emerald-600 border-emerald-600 text-white'
                                      : 'bg-white dark:bg-[#08150E] border-slate-300 dark:border-emerald-500/35 text-transparent'
                                  }`}
                                >
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </span>
                                <span className="truncate">{p.name}</span>
                              </div>
                              <span className="text-[10px] font-medium text-slate-400 shrink-0">{p.vendor}</span>
                            </button>
                          );
                        })}
                      </div>
                      <div className="px-3 py-2 bg-slate-50 dark:bg-emerald-950/50 border-t border-slate-100 dark:border-emerald-500/15 flex items-center justify-between">
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {lang === 'vi'
                            ? `Đã chọn ${form.products.length} phần mềm`
                            : `${form.products.length} software selected`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setProdMenuOpen(false)}
                          className="px-3 py-1 rounded-lg bg-[#14532D] hover:bg-[#16A34A] text-white text-xs font-bold cursor-pointer"
                        >
                          {lang === 'vi' ? 'Xong' : 'Done'}
                        </button>
                      </div>
                    </div>
                  )}

                  {fieldErrors.products && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.products}</p>
                  )}
                </div>

                {/* License Qty + Referral Source (+ OS if Trial) */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                      {lang === 'vi' ? 'Số lượng bản quyền dự kiến' : 'Estimated License Count'}
                    </label>
                    <div className="relative">
                      <select
                        value={form.licenseQty || '2–5'}
                        onChange={(e) => setForm((p) => ({ ...p, licenseQty: e.target.value }))}
                        className={`${inputCls(false)} appearance-none pr-10 cursor-pointer`}
                      >
                        <option value="1 (Cá nhân)">{lang === 'vi' ? '1 bản quyền (Cá nhân)' : '1 license (Individual)'}</option>
                        <option value="2–5">{lang === 'vi' ? '2–5 bản quyền' : '2–5 licenses'}</option>
                        <option value="6–10">{lang === 'vi' ? '6–10 bản quyền' : '6–10 licenses'}</option>
                        <option value=">10">{lang === 'vi' ? 'Trên 10 bản quyền (Doanh nghiệp)' : '>10 licenses (Enterprise)'}</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                      {lang === 'vi' ? 'Bạn biết đến GreenDS qua đâu?' : 'How did you hear about GreenDS?'}
                    </label>
                    <div className="relative">
                      <select
                        value={form.referralSource}
                        onChange={(e) => setForm((p) => ({ ...p, referralSource: e.target.value }))}
                        className={`${inputCls(false)} appearance-none pr-10 cursor-pointer`}
                      >
                        <option value="">{lang === 'vi' ? '— Chọn nguồn (tùy chọn) —' : '— Select source (optional) —'}</option>
                        {referralOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>

                {form.requestType === 'trial' && (
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                      {lang === 'vi' ? 'Hệ điều hành sử dụng' : 'Operating System'}
                    </label>
                    <div className="relative">
                      <select
                        value={form.osPlatform || 'Windows'}
                        onChange={(e) => setForm((p) => ({ ...p, osPlatform: e.target.value }))}
                        className={`${inputCls(false)} appearance-none pr-10 cursor-pointer`}
                      >
                        <option value="Windows">Windows (64-bit)</option>
                        <option value="macOS">macOS (Apple Silicon / Intel)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                    {lang === 'vi' ? 'Ghi chú / Nhu cầu chi tiết' : 'Notes / Detailed Requirements'}
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder={
                      lang === 'vi'
                        ? 'Chia sẻ thêm về quy mô dự án, thời gian dự kiến triển khai hoặc yêu cầu đặc biệt...'
                        : 'Share project scope, expected timeline, or any specific requirements...'
                    }
                    className={inputCls(false)}
                  />
                </div>
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="cta-contact-btn w-full py-3.5 rounded-xl bg-gradient-to-r from-[#16A34A] to-[#14532D] disabled:opacity-60 text-white font-display font-extrabold text-base tracking-wide shadow-lg shadow-green-700/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {submitting
                    ? lang === 'vi' ? 'Đang gửi thông tin...' : 'Submitting...'
                    : lang === 'vi' ? 'Gửi Yêu Cầu Liên Hệ' : 'Submit Contact Request'}
                </button>
                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 text-center pt-1">
                  <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    {lang === 'vi'
                      ? 'Bảo mật thông tin doanh nghiệp tuyệt đối (NDA) · Chuyên viên kỹ thuật GreenDS sẽ phản hồi trong vòng 2 giờ làm việc.'
                      : 'Strict corporate NDA confidentiality · GreenDS technical specialists will respond within 2 business hours.'}
                  </span>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Right 4 Columns: Offices & Direct Support Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="bg-white dark:bg-[#0D2116] rounded-2xl border border-slate-200/80 dark:border-emerald-500/20 shadow-sm p-6 space-y-5">
            <div className="border-b border-slate-100 dark:border-emerald-500/15 pb-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[#16A34A] mb-1">
                {lang === 'vi' ? 'KÊNH HỖ TRỢ TRỰC TIẾP' : 'DIRECT SUPPORT & OFFICES'}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'vi' ? 'Văn phòng & Liên hệ GreenDS' : 'Contact & Offices'}
              </h3>
            </div>

            <div className="space-y-3 text-sm">
              <a href={`tel:${COMPANY_INFO.hotlineRaw}`} className="flex items-center gap-2.5 font-bold text-[#14532D] dark:text-emerald-400 hover:underline">
                <Phone className="w-4 h-4 shrink-0" />
                <span>Hotline: {COMPANY_INFO.hotline}</span>
              </a>
              <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-2.5 font-bold text-[#14532D] dark:text-emerald-400 hover:underline">
                <Mail className="w-4 h-4 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a href={COMPANY_INFO.zaloUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-bold text-sky-600 dark:text-sky-400 hover:underline">
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Zalo OA: 0903 877 966</span>
              </a>
              <div className="flex items-start gap-2.5 pt-2 border-t border-slate-100 dark:border-emerald-500/15 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    {lang === 'vi' ? 'Giờ làm việc' : 'Business Hours'}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    {lang === 'vi' ? 'Thứ 2 – Thứ 6, 9:00 – 17:00' : 'Monday – Friday, 9:00 AM – 5:00 PM'}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-emerald-500/15 space-y-3 text-xs">
              {offices.map((of) => (
                <div key={of.label} className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{of.label}</div>
                    <div className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">{of.address}</div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(of.address)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A] dark:text-emerald-400 hover:underline mt-1"
                    >
                      {lang === 'vi' ? 'Xem bản đồ ↗' : 'View map ↗'}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
