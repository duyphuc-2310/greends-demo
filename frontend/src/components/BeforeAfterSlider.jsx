import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImg = '/images/before_bim.jpg',
  afterImg = '/images/after_render.jpg',
  beforeLabel = 'BEFORE: Mô hình BIM / CAD',
  afterLabel = 'AFTER: Render Real-time',
  heightClass = 'h-[240px] sm:h-[360px] md:h-[460px]',
}) {
  const [pos, setPos] = useState(48);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updatePos = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePos(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updatePos(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border-2 border-green-200 shadow-xl shadow-green-950/10 select-none cursor-ew-resize touch-none bg-slate-100`}
    >
      {/* After Image (Full Background) */}
      <img
        src={afterImg}
        alt={afterLabel}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={beforeImg}
          alt={beforeLabel}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-green-500 shadow-[0_0_12px_rgba(22,163,74,0.8)] pointer-events-none"
        style={{ left: `${pos}%` }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-green-600 border-[3px] border-white text-white shadow-lg flex items-center justify-center pointer-events-none transition-transform"
        style={{ left: `${pos}%` }}
      >
        <MoveHorizontal className="w-5 h-5" />
      </div>

      {/* Labels */}
      <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 max-w-[46%] truncate px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-white/95 text-slate-900 border border-slate-200 text-[10px] sm:text-xs font-bold shadow-sm pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 max-w-[46%] truncate px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-green-900/90 text-white border border-green-400/50 text-[10px] sm:text-xs font-bold shadow-sm pointer-events-none">
        {afterLabel}
      </span>
    </div>
  );
}
