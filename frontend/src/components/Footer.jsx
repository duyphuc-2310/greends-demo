import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, MessageCircle, Share2, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/translations';

const YoutubeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);

const FacebookIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22.7 12a10.7 10.7 0 1 0-12.4 10.6v-7.5H7.8V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 3.1h-2.4v7.5A10.7 10.7 0 0 0 22.7 12z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export default function Footer({ lang }) {
  const [nearFooter, setNearFooter] = useState(false);
  const [socialExpanded, setSocialExpanded] = useState(false);
  const footerRef = useRef(null);
  const offices = lang === 'vi' ? COMPANY_INFO.officesVi : COMPANY_INFO.officesEn;

  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const socials = [
    { name: 'YouTube', href: COMPANY_INFO.youtubeUrl, icon: YoutubeIcon, hoverClass: 'hover:bg-red-600 hover:text-white' },
    { name: 'Facebook', href: COMPANY_INFO.facebookUrl, icon: FacebookIcon, hoverClass: 'hover:bg-blue-600 hover:text-white' },
    { name: 'LinkedIn', href: COMPANY_INFO.linkedinUrl, icon: LinkedinIcon, hoverClass: 'hover:bg-sky-700 hover:text-white' },
    { name: 'Zalo', href: COMPANY_INFO.zaloUrl, icon: MessageCircle, hoverClass: 'hover:bg-[#0068FF] hover:text-white' },
  ];

  return (
    <>
      <footer ref={footerRef} className="bg-[#05100B] text-slate-300 border-t border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <Link
              to="/"
              className="group inline-flex items-center py-1 transition-all duration-300 hover:scale-[1.03]"
            >
              <img
                src="/images/wp/greends-logo-main.png"
                alt="Green Dragon Solution — GreenDS"
                className="h-12 sm:h-14 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 drop-shadow-[0_2px_10px_rgba(74,222,128,0.22)] transition-all duration-300"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {lang === 'vi'
                ? `${COMPANY_INFO.nameVi} — Official Partner cao nhất của Graphisoft tại Việt Nam.`
                : `${COMPANY_INFO.nameEn} — Highest Official Partner of Graphisoft in Vietnam.`}
            </p>
            <div className="space-y-2 text-sm">
              <a href={`tel:${COMPANY_INFO.hotlineRaw}`} className="flex items-center gap-2 text-white font-semibold hover:text-[#4ade80]">
                <Phone className="w-4 h-4 text-[#4ade80]" /> {COMPANY_INFO.hotline}
              </a>
              <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-2 hover:text-white">
                <Mail className="w-4 h-4 text-[#4ade80]" /> {COMPANY_INFO.email}
              </a>
            </div>
            {/* Social Links in Footer */}
            <div className="pt-2 flex items-center gap-2.5">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    title={s.name}
                    aria-label={s.name}
                    className={`w-9 h-9 rounded-full bg-emerald-950/80 border border-emerald-500/20 text-slate-300 flex items-center justify-center transition-colors ${s.hoverClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {lang === 'vi' ? 'Giải pháp & Dịch vụ' : 'Solutions & Services'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/san-pham/archicad" className="hover:text-[#4ade80]">Archicad 29</Link></li>
              <li><Link to="/san-pham/enscape" className="hover:text-[#4ade80]">Enscape &amp; Chaos V-Ray</Link></li>
              <li><Link to="/san-pham/zwcad" className="hover:text-[#4ade80]">ZWCAD · GEO5 · Solibri</Link></li>
              <li><Link to="/dich-vu/dao-tao" className="hover:text-[#4ade80]">{lang === 'vi' ? 'Đào tạo BIM / Archicad' : 'BIM Training'}</Link></li>
              <li><Link to="/dich-vu/gia-cong-ban-ve" className="hover:text-[#4ade80]">{lang === 'vi' ? 'Gia công Shop Drawing' : 'Shop Drawing'}</Link></li>
              <li><Link to="/dich-vu/tu-van-trien-khai" className="hover:text-[#4ade80]">{lang === 'vi' ? 'Tư vấn triển khai BIM' : 'BIM Consulting'}</Link></li>
              <li>
                <a
                  href={COMPANY_INFO.igniteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#4ade80] font-semibold hover:underline"
                >
                  IGNITE Graphisoft <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* 3 Offices */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {lang === 'vi' ? 'Hệ thống Văn phòng' : 'Our Offices'}
            </h4>
            <div className="space-y-3 text-sm">
              {offices.map((of) => (
                <div key={of.label} className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#4ade80] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white">{of.label}: </span>
                    <span className="text-slate-400">{of.address}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-500/15 py-4 px-4 text-center text-xs text-slate-500">
          © 2026 {lang === 'vi' ? COMPANY_INFO.nameVi : COMPANY_INFO.nameEn} (greends.com.vn). All rights reserved.
        </div>
      </footer>

      {/* Floating Right Vertical Social Dock (only on ultra-wide >= 1536px so it never overlaps cards/sidebars) */}
      <div
        className={`fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col gap-1.5 bg-white/85 dark:bg-[#07140e]/85 backdrop-blur-lg p-1.5 rounded-full shadow-lg border border-slate-200/80 dark:border-emerald-500/25 transition-opacity duration-300 ${
          nearFooter ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {socials.filter((s) => s.name !== 'Zalo').map((s) => {
          const Icon = s.icon;
          return (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              title={s.name}
              aria-label={s.name}
              className={`w-9 h-9 rounded-full text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors ${s.hoverClass}`}
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
      </div>

      {/* Bottom-Right Floating Contact Cluster: Compact Quick-Social Expandable + Bilingual Zalo OA */}
      <div className="fixed right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 z-50 flex flex-col items-end gap-2">
        {socialExpanded && (
          <div className="flex flex-col gap-1.5 bg-white/95 dark:bg-[#0B2015]/95 backdrop-blur-xl p-1.5 rounded-2xl shadow-xl border border-slate-200 dark:border-emerald-500/30">
            {socials.filter((s) => s.name !== 'Zalo').map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.name}
                  aria-label={s.name}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors ${s.hoverClass}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{s.name}</span>
                </a>
              );
            })}
            <a
              href={`tel:${COMPANY_INFO.hotlineRaw}`}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-[#14532D] dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/15 transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>{COMPANY_INFO.hotline}</span>
            </a>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSocialExpanded((v) => !v)}
            aria-label={lang === 'vi' ? 'Kênh liên hệ nhanh' : 'Quick social links'}
            title={lang === 'vi' ? 'Kênh liên hệ nhanh' : 'Quick social links'}
            className="2xl:hidden w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 dark:bg-[#0B2015]/95 text-slate-700 dark:text-emerald-300 border border-slate-200 dark:border-emerald-500/30 shadow-lg flex items-center justify-center hover:border-[#16A34A] transition-all cursor-pointer"
          >
            {socialExpanded ? <X className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          </button>

          <a
            href={COMPANY_INFO.zaloUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#0068FF] text-white font-bold text-xs sm:text-sm shadow-xl shadow-blue-600/35 hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="sm:hidden">Zalo</span>
            <span className="hidden sm:inline">
              {lang === 'vi' ? 'Chat Zalo OA' : 'Zalo OA Support'}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
