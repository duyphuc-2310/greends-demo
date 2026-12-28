import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home, Layers, Phone } from 'lucide-react';

export default function NotFoundPage({ lang }) {
  const isVi = lang === 'vi';
  return (
    <div className="min-h-[75vh] bg-[#F4F7F5] dark:bg-[#07120C] flex items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full bg-white dark:bg-[#0F2117] rounded-3xl border border-[#E2E8F0] dark:border-emerald-500/20 shadow-xl shadow-emerald-950/5 p-8 sm:p-12 text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F5EC] border border-[#D1E3D8] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#166534]">
          ERROR 404 · PAGE NOT FOUND
        </div>

        <div className="space-y-3">
          <h1 className="font-heading text-3xl sm:text-4xl text-[#0F172A] dark:text-white tracking-[-0.02em]">
            <span className="font-light">{isVi ? 'Không tìm thấy ' : 'Page '}</span>
            <span className="font-bold text-[#15803D]">{isVi ? 'trang bạn yêu cầu' : 'not found'}</span>
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            {isVi
              ? 'Đường dẫn có thể đã thay đổi hoặc không còn tồn tại. Bạn có thể quay về Trang chủ hoặc truy cập nhanh các mục giải pháp bên dưới.'
              : 'The page you are looking for may have moved or no longer exists. Return home or explore our key solutions below.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white px-6 py-3 text-sm font-semibold shadow-sm transition"
          >
            <Home className="w-4 h-4" />
            <span>{isVi ? 'Về Trang chủ' : 'Back to Home'}</span>
          </Link>
          <Link
            to="/san-pham"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] dark:border-emerald-500/30 hover:border-[#15803D] text-[#0F172A] dark:text-slate-100 hover:text-[#15803D] px-5 py-3 text-sm font-semibold transition"
          >
            <Layers className="w-4 h-4" />
            <span>{isVi ? 'Phần mềm Bản quyền' : 'Software Catalog'}</span>
          </Link>
          <Link
            to="/dich-vu"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] dark:border-emerald-500/30 hover:border-[#15803D] text-[#0F172A] dark:text-slate-100 hover:text-[#15803D] px-5 py-3 text-sm font-semibold transition"
          >
            <Compass className="w-4 h-4" />
            <span>{isVi ? 'Dịch vụ BIM' : 'BIM Services'}</span>
          </Link>
          <Link
            to="/lien-he"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] dark:border-emerald-500/30 hover:border-[#15803D] text-[#0F172A] dark:text-slate-100 hover:text-[#15803D] px-5 py-3 text-sm font-semibold transition"
          >
            <Phone className="w-4 h-4" />
            <span>{isVi ? 'Liên hệ tư vấn' : 'Contact Us'}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
