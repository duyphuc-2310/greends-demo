import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  MessageSquare,
  MessageCircle,
  Phone,
  Send,
  X,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  RotateCcw,
  Loader2,
  Headphones,
  FileText,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/translations';
import { PRODUCTS } from '../data/products';

const STORAGE_KEY = 'greends_support_widget_v1';

const QUICK_TOPICS = [
  {
    id: 'quote',
    icon: '💰',
    labelVi: 'Nhận báo giá bản quyền',
    labelEn: 'Request license quotation',
    replyVi:
      'GreenDS phân phối chính hãng Archicad, BIMcloud, ZWCAD, Enscape, V-Ray, GEO5... đầy đủ chứng nhận hãng và hóa đơn VAT 100%. Bạn để lại thông tin bên dưới, chuyên viên Kinh doanh sẽ gửi báo giá chi tiết trong vòng 2 giờ làm việc nhé!',
    replyEn:
      'GreenDS supplies authorized licenses for Archicad, BIMcloud, ZWCAD, Enscape, V-Ray, GEO5 & more with full VAT invoices. Leave your contact details below and our sales team will send an official quote within 2 working hours!',
  },
  {
    id: 'trial',
    icon: '🚀',
    labelVi: 'Đăng ký dùng thử 30 ngày',
    labelEn: 'Start 30-day free trial',
    replyVi:
      'Bạn có thể đăng ký dùng thử miễn phí bản đầy đủ tính năng kèm hướng dẫn cài đặt từ kỹ sư GreenDS. Hãy điền nhanh thông tin bên dưới để nhận link tải và kích hoạt nhé!',
    replyEn:
      'Get a full-featured free trial with installation guidance from GreenDS engineers. Fill in your quick contact details below to receive the trial setup!',
  },
  {
    id: 'training',
    icon: '🎓',
    labelVi: 'Tư vấn đào tạo BIM / Archicad',
    labelEn: 'BIM / Archicad training',
    replyVi:
      'GreenDS đào tạo cá nhân & doanh nghiệp (In-house) trên dự án thật theo chuẩn Graphisoft. Bạn cần đào tạo cho cá nhân hay đội ngũ công ty bao nhiêu người? Để lại SĐT để chuyên viên tư vấn lộ trình phù hợp!',
    replyEn:
      'GreenDS offers certified individual and corporate BIM/Archicad training on real projects. Leave your contact info below so our specialists can recommend the right syllabus!',
  },
  {
    id: 'outsourcing',
    icon: '📐',
    labelVi: 'Gia công bản vẽ (Shop Drawing)',
    labelEn: 'Shop Drawing outsourcing',
    replyVi:
      'Đội ngũ kỹ sư BIM GreenDS nhận dựng mô hình LOD 200–450 và xuất bản vẽ Shop Drawing chuẩn Nhật Bản & Châu Âu. Để lại thông tin bên dưới để nhận hồ sơ năng lực & báo giá theo dự án!',
    replyEn:
      'Our BIM team delivers LOD 200–450 modeling and Shop Drawings to Japan & EU standards. Share your contact info below to receive our portfolio and project estimate!',
  },
];

const QUICK_FAQS = [
  {
    qVi: 'GreenDS có xuất hóa đơn VAT & chứng nhận hãng không?',
    aVi: 'Có. 100% phần mềm tại GreenDS là bản quyền chính hãng, kèm hợp đồng, hóa đơn VAT đầy đủ và giấy chứng nhận bản quyền từ nhà sản xuất.',
    qEn: 'Do you provide VAT invoices & vendor certificates?',
    aEn: 'Yes. 100% of licenses from GreenDS are genuine, accompanied by official contracts, VAT invoices, and vendor license certificates.',
  },
  {
    qVi: 'Thời gian cấp bản quyền và hỗ trợ kỹ thuật thế nào?',
    aVi: 'License thường được bàn giao trong 24–48 giờ làm việc. Đội ngũ kỹ sư GreenDS hỗ trợ cài đặt, chuyển giao và xử lý lỗi kỹ thuật miễn phí suốt thời hạn bản quyền.',
    qEn: 'How fast is license delivery & technical support?',
    aEn: 'Licenses are typically delivered within 24–48 business hours, backed by free local Vietnamese engineering support throughout your license term.',
  },
  {
    qVi: 'Có thể chat trực tiếp với nhân viên ngay không?',
    aVi: 'Có! Bạn có thể bấm nút Chat Zalo OA màu xanh hoặc gọi Hotline +84 903 877 966 để gặp ngay chuyên viên GreenDS trong giờ hành chính.',
    qEn: 'Can I chat directly with a specialist right now?',
    aEn: 'Yes! Tap the blue Zalo OA button or call Hotline +84 903 877 966 to speak directly with a GreenDS specialist during business hours.',
  },
];

function getSmartReply(text, lang) {
  const q = text.toLowerCase();
  if (/vat|hóa đơn|hoa don|chứng nhận|chung nhan|chính hãng|chinh hang/.test(q)) {
    return lang === 'vi'
      ? 'Tất cả phần mềm tại GreenDS đều là bản quyền chính hãng 100%, có đầy đủ hóa đơn VAT và chứng nhận từ hãng. Bạn để lại SĐT/Email bên dưới để mình gửi hồ sơ chi tiết nhé!'
      : 'All software from GreenDS is 100% genuine with full VAT invoices and vendor certificates. Share your contact details below for full documentation!';
  }
  if (/giá|gia|báo giá|bao gia|price|quote|cost|bao nhiêu|bao nhieu/.test(q)) {
    return lang === 'vi'
      ? 'Giá bản quyền phụ thuộc vào số lượng license và gói (thuê bao năm hoặc vĩnh viễn). Bạn điền nhanh SĐT/Email bên dưới để phòng Kinh doanh gửi bảng báo giá ưu đãi nhất trong hôm nay nhé!'
      : 'Licensing pricing depends on seat count and subscription/perpetual tier. Leave your phone/email below and our sales team will send an official quote today!';
  }
  if (/dùng thử|dung thu|trial|demo|test/.test(q)) {
    return lang === 'vi'
      ? 'GreenDS hỗ trợ bản dùng thử miễn phí kèm hướng dẫn cài đặt 1-1. Bạn để lại thông tin bên dưới để kỹ sư gửi bộ cài và kích hoạt ngay nhé!'
      : 'GreenDS provides free trials with 1-on-1 installation support. Leave your details below so our engineers can send your trial setup!';
  }
  if (/zalo|gọi|goi|hotline|địa chỉ|dia chi|văn phòng|van phong|office/.test(q)) {
    return lang === 'vi'
      ? 'Bạn có thể nhắn thẳng qua Zalo OA (0903 877 966) hoặc gọi Hotline +84 903 877 966. GreenDS có văn phòng tại Q.3 & Q. Tân Bình (TP.HCM) và Hải Châu (Đà Nẵng).'
      : 'You can reach us directly on Zalo OA (0903 877 966) or Hotline +84 903 877 966. Offices in HCMC (Dist. 3 & Tan Binh) and Da Nang.';
  }
  return lang === 'vi'
    ? 'Cảm ơn câu hỏi của bạn! Để chuyên viên kỹ thuật & kinh doanh GreenDS tư vấn chính xác nhất (và gửi báo giá qua Email), bạn vui lòng để lại Tên, SĐT & Email ngay bên dưới nhé.'
    : 'Thank you for reaching out! To receive an accurate consultation and quote from GreenDS specialists, please leave your Name, Phone & Email below.';
}

function nowTime() {
  return new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function SupportChatWidget({ lang = 'vi' }) {
  const location = useLocation();
  const saved = useMemo(() => loadSavedState(), []);

  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState('home'); // 'home' | 'chat'
  const launcherRef = useRef(null);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);
  const [messages, setMessages] = useState(() => saved?.messages || []);
  const [requestType, setRequestType] = useState(() => saved?.requestType || 'quote');
  const [submittedLeadId, setSubmittedLeadId] = useState(() => saved?.submittedLeadId || '');
  const [showLeadForm, setShowLeadForm] = useState(() => (saved?.messages?.length > 0 && !saved?.submittedLeadId) || false);

  const [inputMsg, setInputMsg] = useState('');
  const [leadForm, setLeadForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    company: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const messagesEndRef = useRef(null);

  // Detect product currently being viewed
  const currentProduct = useMemo(() => {
    const m = location.pathname.match(/^\/san-pham\/([^/?#]+)/);
    if (!m) return null;
    return PRODUCTS.find((p) => p.slug === m[1]) || null;
  }, [location.pathname]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages: messages.slice(-20), requestType, submittedLeadId })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [messages, requestType, submittedLeadId]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (launcherRef.current && !launcherRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    if (open && tab === 'chat') {
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
    }
  }, [open, tab, messages, showLeadForm]);

  const startConversation = (topicObj = null) => {
    setTab('chat');
    setFormError('');
    if (topicObj) {
      setRequestType(topicObj.id);
      const userLabel = lang === 'vi' ? topicObj.labelVi : topicObj.labelEn;
      const botReply = lang === 'vi' ? topicObj.replyVi : topicObj.replyEn;
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: 'user', text: userLabel, time: nowTime() },
        { id: `b-${Date.now() + 1}`, sender: 'bot', text: botReply, time: nowTime() },
      ]);
      if (!submittedLeadId) setShowLeadForm(true);
    } else if (messages.length === 0) {
      const greeting =
        lang === 'vi'
          ? `Xin chào! Mình là Trợ lý Tư vấn GreenDS${currentProduct ? ` (bạn đang xem ${currentProduct.name})` : ''}. Bạn đang quan tâm phần mềm nào hoặc cần hỗ trợ báo giá / dùng thử?`
          : `Hello! I'm the GreenDS Support Assistant${currentProduct ? ` (viewing ${currentProduct.name})` : ''}. Which software or service can we assist you with today?`;
      setMessages([{ id: `b-${Date.now()}`, sender: 'bot', text: greeting, time: nowTime() }]);
      setShowLeadForm(true);
    }
  };

  const resetConversation = () => {
    setMessages([]);
    setSubmittedLeadId('');
    setShowLeadForm(false);
    setFormError('');
    setRequestType('quote');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    const txt = inputMsg.trim();
    if (!txt) return;
    const reply = getSmartReply(txt, lang);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: txt, time: nowTime() },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply, time: nowTime() },
    ]);
    setInputMsg('');
    if (!submittedLeadId) setShowLeadForm(true);
  };

  const handleSubmitLead = async (e) => {
    e.preventDefault();
    setFormError('');
    const fullName = leadForm.fullName.trim();
    const phone = leadForm.phone.trim();
    const email = leadForm.email.trim();
    const company = leadForm.company.trim();

    if (fullName.length < 2) {
      setFormError(lang === 'vi' ? 'Vui lòng nhập họ tên (ít nhất 2 ký tự).' : 'Please enter your full name.');
      return;
    }
    const cleanPhone = phone.replace(/[\s.\-()]/g, '');
    if (!/^(0|\+?84)(3|5|7|8|9)\d{8}$/.test(cleanPhone)) {
      setFormError(
        lang === 'vi'
          ? 'Số điện thoại chưa đúng chuẩn VN (VD: 0912 345 678).'
          : 'Please enter a valid Vietnam phone number (e.g. 0912 345 678).'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
      setFormError(lang === 'vi' ? 'Địa chỉ Email chưa hợp lệ.' : 'Please enter a valid email address.');
      return;
    }

    const userHistory = messages
      .filter((m) => m.sender === 'user')
      .map((m) => m.text)
      .join(' | ');
    const notes = [
      `[Widget Chat Web · Trang: ${location.pathname}]`,
      userHistory ? `Nội dung khách hỏi: ${userHistory}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          company,
          products: [currentProduct ? currentProduct.slug : 'archicad'],
          product: currentProduct ? currentProduct.slug : 'archicad',
          requestType,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setFormError(data?.error || (lang === 'vi' ? 'Không thể gửi yêu cầu, vui lòng thử lại.' : 'Failed to submit. Please try again.'));
        return;
      }

      setSubmittedLeadId(data.leadId);
      setShowLeadForm(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          sender: 'bot',
          isSuccess: true,
          leadId: data.leadId,
          text:
            lang === 'vi'
              ? `Đã tiếp nhận yêu cầu thành công! Mã hồ sơ của bạn là ${data.leadId}. Hệ thống đã thông báo tới phòng Kinh doanh GreenDS qua Email — chuyên viên sẽ liên hệ trong vòng 2 giờ làm việc.`
              : `Your inquiry has been received! Reference ID: ${data.leadId}. Our Sales team has been notified via email and will reach out within 2 business hours.`,
          time: nowTime(),
        },
      ]);
      setLeadForm({ fullName: '', phone: '', email: '', company: '' });
    } catch {
      setFormError(
        lang === 'vi'
          ? 'Lỗi kết nối máy chủ. Bạn có thể bấm Chat Zalo OA hoặc gọi Hotline 0903 877 966 nhé!'
          : 'Connection error. Please reach us via Zalo OA or Hotline +84 903 877 966.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating Support Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-label={lang === 'vi' ? 'Hỗ trợ trực tuyến GreenDS' : 'GreenDS Online Support'}
          className="fixed right-3 sm:right-5 bottom-[74px] sm:bottom-[84px] z-[60] w-[min(380px,calc(100vw-1.5rem))] h-[min(580px,calc(100vh-6.5rem))] rounded-3xl overflow-hidden bg-white dark:bg-[#0B1F14] border border-slate-200/90 dark:border-emerald-500/30 shadow-2xl shadow-emerald-950/30 flex flex-col widget-pop"
        >
          {/* TAB 1: HOME (VietCAD-inspired hero header + overlapping card, GreenDS branded) */}
          {tab === 'home' ? (
            <div className="flex-1 overflow-y-auto bg-[#FAF9F6] dark:bg-[#091810]">
              {/* GreenDS Emerald Header */}
              <div className="bg-gradient-to-br from-[#071A10] via-[#14532D] to-[#16A34A] text-white px-5 pt-5 pb-14 relative">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/images/wp/greends-logo-main.png"
                      alt="GreenDS"
                      className="h-8 w-auto object-contain brightness-0 invert opacity-95"
                    />
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-xs text-[10px] font-bold text-emerald-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                      {lang === 'vi' ? 'Trực tuyến' : 'Online'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`tel:${COMPANY_INFO.hotlineRaw}`}
                      title={`Hotline: ${COMPANY_INFO.hotline}`}
                      aria-label="Gọi Hotline"
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-extrabold tracking-tight leading-tight">
                  GREENDS
                </h3>
                <p className="text-sm text-emerald-100/95 font-medium mt-1">
                  {lang === 'vi'
                    ? 'Chúng tôi sẵn sàng hỗ trợ giải pháp BIM & CAD cho bạn'
                    : 'We are ready to support your BIM & CAD needs'}
                </p>
              </div>

              {/* Overlapping Primary CTA Card */}
              <div className="px-4 -mt-9 pb-5 space-y-3.5">
                <button
                  type="button"
                  onClick={() => startConversation()}
                  className="w-full text-left bg-white dark:bg-[#0F261A] hover:border-[#16A34A] border border-slate-200/90 dark:border-emerald-500/30 rounded-2xl p-4 shadow-lg shadow-slate-900/5 flex items-center gap-3.5 transition-all group cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 text-[#14532D] dark:text-[#4ADE80] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#16A34A] transition-colors">
                      {lang === 'vi' ? 'Chat với chúng tôi ngay' : 'Chat with us now'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {lang === 'vi'
                        ? 'Gửi yêu cầu trực tiếp về CRM · Phản hồi trong 2h'
                        : 'Direct CRM sync · Reply within 2 working hours'}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#16A34A] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>

                {/* Quick B2B Needs */}
                <div className="bg-white dark:bg-[#0F261A] rounded-2xl border border-slate-200/80 dark:border-emerald-500/20 p-3.5 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                    {lang === 'vi' ? 'Chọn nhanh nhu cầu tư vấn' : 'Quick consultation topics'}
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {QUICK_TOPICS.map((tp) => (
                      <button
                        key={tp.id}
                        type="button"
                        onClick={() => startConversation(tp)}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50/80 dark:bg-[#132E20] hover:bg-emerald-50 dark:hover:bg-emerald-500/15 text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#14532D] dark:hover:text-[#4ADE80] transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span>{tp.icon}</span>
                          <span className="truncate">{lang === 'vi' ? tp.labelVi : tp.labelEn}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direct 1-Tap Channels: Zalo OA & Hotline */}
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={COMPANY_INFO.zaloUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0068FF] hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{lang === 'vi' ? 'Chat Zalo OA' : 'Zalo OA Chat'}</span>
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.hotlineRaw}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white dark:bg-[#0F261A] border border-slate-200 dark:border-emerald-500/30 hover:border-[#16A34A] text-[#14532D] dark:text-[#4ADE80] text-xs font-bold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>0903 877 966</span>
                  </a>
                </div>

                {/* Instant FAQ */}
                <div className="bg-white dark:bg-[#0F261A] rounded-2xl border border-slate-200/80 dark:border-emerald-500/20 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 mb-1">
                    {lang === 'vi' ? 'Câu hỏi thường gặp' : 'Quick FAQ'}
                  </div>
                  {QUICK_FAQS.map((item, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={idx} className="border-b last:border-b-0 border-slate-100 dark:border-emerald-500/15 pb-1.5 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-2 py-1.5 px-1 text-left text-xs font-bold text-slate-800 dark:text-slate-100 hover:text-[#16A34A] cursor-pointer"
                        >
                          <span>{lang === 'vi' ? item.qVi : item.qEn}</span>
                          <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#16A34A]' : 'text-slate-400'}`} />
                        </button>
                        {isOpen && (
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed px-1 pb-1.5">
                            {lang === 'vi' ? item.aVi : item.aEn}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* TAB 2: CONVERSATIONS (VietCAD Image 2 layout + Interactive Chat & CRM Sync Form) */
            <div className="flex-1 flex flex-col min-h-0 bg-[#FAF9F6] dark:bg-[#091810]">
              {/* Top Bar with Hotline Phone Icon */}
              <div className="bg-gradient-to-r from-[#0B2216] via-[#14532D] to-[#16A34A] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm leading-tight truncate">
                    {lang === 'vi' ? 'Nội dung nói chuyện' : 'Conversations'}
                  </div>
                  <div className="text-[11px] text-emerald-100/90 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                    <span className="truncate">
                      {currentProduct
                        ? `${lang === 'vi' ? 'Đang xem' : 'Viewing'}: ${currentProduct.name}`
                        : lang === 'vi'
                        ? 'Chuyên viên GreenDS · Đồng bộ CRM'
                        : 'GreenDS Specialists · CRM Synced'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={resetConversation}
                      title={lang === 'vi' ? 'Cuộc trò chuyện mới' : 'New conversation'}
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <a
                    href={`tel:${COMPANY_INFO.hotlineRaw}`}
                    title={`Gọi Hotline: ${COMPANY_INFO.hotline}`}
                    aria-label="Gọi Hotline"
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Đóng"
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Conversation Body */}
              {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-8 space-y-4">
                  <div className="w-20 h-20 rounded-3xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/80 dark:border-emerald-500/30 flex items-center justify-center text-[#14532D] dark:text-[#4ADE80] shadow-inner">
                    <Headphones className="w-10 h-10 stroke-[1.6]" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      {lang === 'vi'
                        ? 'Không có nội dung nói chuyện đang diễn ra'
                        : 'No active conversation yet'}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'vi'
                        ? 'Đặt câu hỏi về báo giá, dùng thử phần mềm hoặc kỹ thuật BIM để nhận hỗ trợ ngay.'
                        : 'Ask about licensing, free trials, or BIM services to get instant assistance.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startConversation()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#16A34A] hover:brightness-110 text-white text-xs font-bold shadow-md shadow-emerald-600/25 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{lang === 'vi' ? 'Cuộc trò chuyện mới' : 'Start new conversation'}</span>
                  </button>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                  {messages.map((m) => (
                    <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                          m.sender === 'user'
                            ? 'bg-[#14532D] text-white rounded-br-md'
                            : m.isSuccess
                            ? 'bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-300 dark:border-emerald-500/40 text-[#14532D] dark:text-emerald-200 rounded-bl-md'
                            : 'bg-white dark:bg-[#0F261A] border border-slate-200/80 dark:border-emerald-500/20 text-slate-700 dark:text-slate-200 rounded-bl-md'
                        }`}
                      >
                        {m.isSuccess && (
                          <div className="flex items-center gap-1.5 font-extrabold text-[#16A34A] dark:text-[#4ADE80] mb-1">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{lang === 'vi' ? 'Đã gửi thành công' : 'Successfully submitted'}</span>
                          </div>
                        )}
                        <p>{m.text}</p>
                        {m.isSuccess && (
                          <a
                            href={COMPANY_INFO.zaloUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0068FF] hover:bg-blue-700 text-white text-[11px] font-bold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>{lang === 'vi' ? 'Mở Zalo OA nhận báo giá ngay' : 'Open Zalo OA for instant quote'}</span>
                          </a>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 px-1 font-mono">{m.time}</span>
                    </div>
                  ))}

                  {/* Embedded Quick CRM Lead Form inside Chat */}
                  {showLeadForm && !submittedLeadId && (
                    <form
                      onSubmit={handleSubmitLead}
                      className="bg-white dark:bg-[#0F261A] rounded-2xl border border-emerald-200 dark:border-emerald-500/35 p-3.5 space-y-2.5 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#4ADE80]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            {lang === 'vi'
                              ? 'Để lại thông tin để chuyên viên liên hệ'
                              : 'Leave your details for our specialist'}
                          </span>
                        </div>
                      </div>

                      <input
                        type="text"
                        required
                        value={leadForm.fullName}
                        onChange={(e) => setLeadForm((f) => ({ ...f, fullName: e.target.value }))}
                        placeholder={lang === 'vi' ? 'Họ và tên *' : 'Full name *'}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 bg-slate-50/70 dark:bg-[#132E20] text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#16A34A]"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="tel"
                          required
                          value={leadForm.phone}
                          onChange={(e) => setLeadForm((f) => ({ ...f, phone: e.target.value }))}
                          placeholder={lang === 'vi' ? 'Số điện thoại *' : 'Phone number *'}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 bg-slate-50/70 dark:bg-[#132E20] text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#16A34A]"
                        />
                        <input
                          type="email"
                          required
                          value={leadForm.email}
                          onChange={(e) => setLeadForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="Email *"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 bg-slate-50/70 dark:bg-[#132E20] text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#16A34A]"
                        />
                      </div>
                      <input
                        type="text"
                        value={leadForm.company}
                        onChange={(e) => setLeadForm((f) => ({ ...f, company: e.target.value }))}
                        placeholder={lang === 'vi' ? 'Tên công ty (tùy chọn)' : 'Company name (optional)'}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 bg-slate-50/70 dark:bg-[#132E20] text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#16A34A]"
                      />

                      {formError && (
                        <div className="text-[11px] font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-lg px-2.5 py-1.5">
                          {formError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#16A34A] hover:brightness-110 disabled:opacity-60 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>{lang === 'vi' ? 'Đang gửi tới GreenDS...' : 'Sending to GreenDS...'}</span>
                          </>
                        ) : (
                          <span>{lang === 'vi' ? 'Gửi yêu cầu cho chuyên viên →' : 'Send inquiry to specialist →'}</span>
                        )}
                      </button>
                    </form>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}

              {/* Message Composer */}
              <form
                onSubmit={handleSendMessage}
                className="p-2.5 bg-white dark:bg-[#0B1F14] border-t border-slate-200/80 dark:border-emerald-500/20 flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  placeholder={lang === 'vi' ? 'Nhập câu hỏi của bạn...' : 'Type your question...'}
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-[#132E20] text-xs text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
                <button
                  type="submit"
                  disabled={!inputMsg.trim()}
                  aria-label="Gửi tin nhắn"
                  className="w-9 h-9 rounded-xl bg-[#14532D] hover:bg-[#16A34A] disabled:opacity-40 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* Bottom 2-Tab Navigation (Trang chủ | Nội dung nói chuyện) */}
          <div className="bg-white dark:bg-[#0B1F14] border-t border-slate-200 dark:border-emerald-500/20 grid grid-cols-2 shrink-0">
            <button
              type="button"
              onClick={() => setTab('home')}
              className={`py-2.5 flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors relative cursor-pointer ${
                tab === 'home'
                  ? 'text-[#16A34A] dark:text-[#4ADE80]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Trang chủ' : 'Home'}</span>
              {tab === 'home' && <span className="absolute bottom-0 w-10 h-0.5 rounded-full bg-[#16A34A]" />}
            </button>
            <button
              type="button"
              onClick={() => setTab('chat')}
              className={`py-2.5 flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors relative cursor-pointer ${
                tab === 'chat'
                  ? 'text-[#16A34A] dark:text-[#4ADE80]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <MessageSquare className="w-4 h-4" />
                {messages.length > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#16A34A] text-white text-[9px] font-mono font-extrabold flex items-center justify-center">
                    {messages.length}
                  </span>
                )}
              </div>
              <span>{lang === 'vi' ? 'Nội dung nói chuyện' : 'Conversations'}</span>
              {tab === 'chat' && <span className="absolute bottom-0 w-10 h-0.5 rounded-full bg-[#16A34A]" />}
            </button>
          </div>

          {/* Clean GreenDS Branded Footer (No third-party Zoho watermark) */}
          <div className="bg-slate-50 dark:bg-[#07150E] border-t border-slate-100 dark:border-emerald-500/15 py-1.5 px-3 text-center text-[10px] font-medium text-slate-400 shrink-0">
            {lang === 'vi'
              ? 'Hỗ trợ trực tuyến chính thức bởi GreenDS'
              : 'Official Online Support by GreenDS'}
          </div>
        </div>
      )}

      {/* Single Compact Bottom-Right Floating Launcher (#15803D) with Quick Menu */}
      <div
        ref={launcherRef}
        onMouseEnter={() => {
          if (!open) setMenuOpen(true);
        }}
        onMouseLeave={() => setMenuOpen(false)}
        className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5"
      >
        {/* Expandable Compact Contact Menu */}
        {menuOpen && !open && (
          <div className="w-60 rounded-2xl bg-white dark:bg-[#0F2117] border border-slate-200 dark:border-emerald-500/25 shadow-xl shadow-slate-900/10 p-2 space-y-1 widget-pop">
            <a
              href={COMPANY_INFO.zaloUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-emerald-500/15 transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-[#0068FF]/10 text-[#0068FF] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] dark:text-white leading-tight">Zalo OA</div>
                <div className="text-[11px] text-[#64748B] truncate">{lang === 'vi' ? 'Nhắn tin trực tiếp' : 'Direct Zalo chat'}</div>
              </div>
            </a>

            <a
              href={`tel:${COMPANY_INFO.hotlineRaw}`}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-emerald-500/15 transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-[#E8F5EC] text-[#15803D] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] dark:text-white leading-tight">Hotline</div>
                <div className="text-[11px] text-[#64748B] font-mono">{COMPANY_INFO.hotline}</div>
              </div>
            </a>

            <Link
              to="/bao-gia"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-emerald-500/15 transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-[#E8F5EC] text-[#15803D] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] dark:text-white leading-tight">
                  {lang === 'vi' ? 'Gửi yêu cầu báo giá' : 'Request quotation'}
                </div>
                <div className="text-[11px] text-[#64748B] truncate">{lang === 'vi' ? 'Phản hồi trong 2h' : 'Reply within 2h'}</div>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setOpen(true);
              }}
              className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-emerald-500/15 transition-colors cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-[#E8F5EC] text-[#15803D] flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] dark:text-white leading-tight">
                  {lang === 'vi' ? 'Trợ lý tư vấn GreenDS' : 'GreenDS Support Chat'}
                </div>
                <div className="text-[11px] text-[#64748B] truncate">{lang === 'vi' ? 'Hỏi đáp & gửi CRM' : 'Quick Q&A & CRM'}</div>
              </div>
            </button>
          </div>
        )}

        {/* Single Compact Circular Brand Button */}
        <button
          type="button"
          onClick={() => {
            if (open) {
              setOpen(false);
            } else {
              setMenuOpen((v) => !v);
            }
          }}
          aria-label={
            open
              ? lang === 'vi'
                ? 'Đóng khung hỗ trợ'
                : 'Close support chat'
              : lang === 'vi'
              ? 'Liên hệ nhanh GreenDS'
              : 'Quick contact GreenDS'
          }
          title={lang === 'vi' ? 'Hỗ trợ nhanh GreenDS' : 'GreenDS Quick Support'}
          className="relative w-13 h-13 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg shadow-emerald-950/25 flex items-center justify-center hover:scale-105 transition-all cursor-pointer"
        >
          {open || menuOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
        </button>
      </div>
    </>
  );
}
