import React from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error captured gracefully by ErrorBoundary UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F7F5] dark:bg-[#07120C] flex items-center justify-center px-4 py-16">
          <div className="max-w-lg w-full bg-white dark:bg-[#0F2117] rounded-3xl border border-[#E2E8F0] dark:border-emerald-500/25 shadow-xl p-8 sm:p-10 text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#E8F5EC] dark:bg-emerald-500/15 text-[#15803D] dark:text-emerald-400 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" strokeWidth={1.75} />
            </div>
            <div className="space-y-2">
              <h1 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                Đã xảy ra sự cố hiển thị
              </h1>
              <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                Hệ thống gặp một lỗi ngoài ý muốn khi tải nội dung trang này. Vui lòng tải lại trang hoặc quay về Trang chủ GreenDS.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white px-6 py-3 text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tải lại trang</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] dark:border-emerald-500/30 bg-white dark:bg-transparent hover:border-[#15803D] text-[#0F172A] dark:text-slate-100 px-6 py-3 text-sm font-semibold transition"
              >
                <Home className="w-4 h-4" />
                <span>Về Trang chủ</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
