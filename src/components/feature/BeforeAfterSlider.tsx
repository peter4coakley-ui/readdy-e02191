import { useRef, useState, useCallback } from "react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  title: string;
  description?: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = "Before",
  afterAlt = "After",
  title,
  description,
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const pct = Math.max(2, Math.min(98, (x / rect.width) * 100));
      setSliderPos(pct);
    },
    []
  );

  const onPointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
    const target = e.currentTarget as HTMLElement;
    if (target.setPointerCapture) {
      target.setPointerCapture(e.pointerId);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    const target = e.currentTarget as HTMLElement;
    if (target.releasePointerCapture) {
      target.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        ref={containerRef}
        className="relative w-full h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden cursor-col-resize select-none rounded-lg group"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* After image — full width background */}
        <img
          src={afterSrc}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before image — clipped to slider position */}
        <div
          className="absolute inset-0 overflow-hidden will-change-[clip-path]"
          style={{
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          }}
        >
          <img
            src={beforeSrc}
            alt={beforeAlt}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Slider divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)] z-10"
          style={{
            left: `${sliderPos}%`,
            transform: "translateX(-50%)",
          }}
        />

        {/* Slider handle */}
        <div
          className="absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center gap-0.5 transition-transform duration-150 group-hover:scale-110"
          style={{
            left: `${sliderPos}%`,
            cursor: isDragging ? "grabbing" : "grab",
            touchAction: "none",
          }}
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-s-line text-lg text-foreground-700" />
          </div>
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-right-s-line text-lg text-foreground-700" />
          </div>
        </div>

        {/* Before label */}
        <div className="absolute top-3 left-3 z-10 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider">
          Before
        </div>

        {/* After label */}
        <div className="absolute top-3 right-3 z-10 bg-primary-500/80 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider">
          After
        </div>

        {/* Drag hint overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-black/40 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
            Drag to compare
          </div>
        </div>
      </div>

      <div className="text-center">
        <h3 className="font-display text-base md:text-lg font-semibold text-foreground-900 mb-1">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-foreground-500 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}