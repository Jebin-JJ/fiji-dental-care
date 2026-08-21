"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before Treatment",
  afterLabel = "After Restoration",
  className = ""
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);

    // Initial delay for DOM rendering
    const timeout = setTimeout(updateWidth, 100);

    return () => {
      window.removeEventListener('resize', updateWidth);
      clearTimeout(timeout);
    };
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length === 0) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[280px] sm:h-[360px] md:h-[450px] overflow-hidden select-none cursor-ew-resize rounded-2xl sm:rounded-3xl border border-border shadow-xl touch-none ${className}`}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* After Image (Full width background) */}
      <div className="absolute inset-0 w-full h-full bg-slate-900">
        <div className="relative w-full h-full">
          {/* We use inline styles/elements to display beautiful premium mock content in case files are missing */}
          <div className="absolute inset-0 bg-gradient-to-tr from-teal-950 via-slate-900 to-cyan-950 flex flex-col items-center justify-center text-center p-4 sm:p-6 text-white">
            <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-teal-500/10 border border-teal-500/25 flex items-center justify-center mb-2 sm:mb-4">
              <svg className="w-6 h-6 sm:w-10 sm:h-10 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-base sm:text-xl font-bold tracking-tight">Vibrant & Aligned Smile</h4>
            <p className="text-teal-200/60 text-xs sm:text-sm mt-1 max-w-xs">Full zirconia restoration and whitening treatment</p>
          </div>
          {afterImage && afterImage.startsWith('/') && (
            <Image
              src={afterImage}
              alt="After Treatment"
              fill
              className="object-cover opacity-70 transition-opacity"
              priority
              onError={() => {
                // Keep background illustration if image fails to load
              }}
            />
          )}
        </div>
        <div className="absolute right-3 top-3 sm:right-4 sm:top-4 bg-slate-950/70 border border-white/10 text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full backdrop-blur-sm pointer-events-none z-10">
          {afterLabel}
        </div>
      </div>

      {/* Before Image (Resized width overlay) */}
      <div
        className="absolute inset-0 h-full overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <div className="absolute inset-0 h-full bg-slate-800" style={{ width: `${containerWidth || 500}px` }}>
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-950 via-slate-950 to-orange-950 flex flex-col items-center justify-center text-center p-4 sm:p-6 text-white" style={{ width: `${containerWidth || 500}px` }}>
              <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-amber-500/10 border border-amber-500/25 flex items-center justify-center mb-2 sm:mb-4">
                <svg className="w-6 h-6 sm:w-10 sm:h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h4 className="text-base sm:text-xl font-bold tracking-tight text-amber-100">Discolored & Crowded Teeth</h4>
              <p className="text-amber-200/60 text-xs sm:text-sm mt-1 max-w-xs">Severe staining, spacing issues, and minor malocclusion</p>
            </div>
            {beforeImage && beforeImage.startsWith('/') && (
              <Image
                src={beforeImage}
                alt="Before Treatment"
                fill
                className="object-cover opacity-70 transition-opacity"
                priority
              />
            )}
          </div>
          <div className="absolute left-3 top-3 sm:left-4 sm:top-4 bg-slate-950/70 border border-white/10 text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full backdrop-blur-sm pointer-events-none z-10">
            {beforeLabel}
          </div>
        </div>
      </div>

      {/* Slider Line Handler */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white cursor-ew-resize flex items-center justify-center z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute w-8 h-8 sm:w-10 sm:h-10 bg-slate-900 text-white rounded-full shadow-2xl border-2 border-teal-500 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200">
          <svg
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M8 9l-4 4 4 4m8 0l4-4-4-4"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
