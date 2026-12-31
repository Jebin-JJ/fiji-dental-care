"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  /**
   * Width / height of the photos. When set, the slider takes this shape so the
   * photos are shown whole (capped to 70% of the viewport height) instead of
   * being cropped into a fixed-height box.
   */
  aspectRatio?: number;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before Treatment",
  afterLabel = "After Restoration",
  className = "",
  aspectRatio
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
    const observer = new ResizeObserver(updateWidth);
    observer.observe(containerRef.current);

    // Initial delay for DOM rendering
    const timeout = setTimeout(updateWidth, 100);

    return () => {
      window.removeEventListener('resize', updateWidth);
      observer.disconnect();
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
      className={`relative ${aspectRatio ? 'mx-auto' : 'w-full h-[280px] sm:h-[360px] md:h-[450px]'} overflow-hidden select-none cursor-ew-resize rounded-[6px] touch-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6AD63] ${className}`}
      style={aspectRatio ? { aspectRatio, width: `min(100%, calc(70vh * ${aspectRatio}))` } : undefined}
      role="slider"
      tabIndex={0}
      aria-label={`Compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()} photos`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuetext={`${Math.round(sliderPosition)}% ${beforeLabel.toLowerCase()}`}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 10 : 4;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setSliderPosition((p) => Math.max(0, p - step)); }
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setSliderPosition((p) => Math.min(100, p + step)); }
        if (e.key === 'Home') { e.preventDefault(); setSliderPosition(0); }
        if (e.key === 'End') { e.preventDefault(); setSliderPosition(100); }
      }}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* After Image (Full width background) */}
      <div className="absolute inset-0 w-full h-full bg-[#2B1A12]">
        <div className="relative w-full h-full">
          {/* We use inline styles/elements to display beautiful premium mock content in case files are missing */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#2B1A12] via-[#3A2519] to-[#4A3021] flex flex-col items-center justify-center text-center p-4 sm:p-6 text-white">
            <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#D6AD63]/10 border border-[#D6AD63]/30 flex items-center justify-center mb-2 sm:mb-4">
              <svg className="w-6 h-6 sm:w-10 sm:h-10 text-[#D6AD63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-base sm:text-xl font-bold tracking-tight">Vibrant & Aligned Smile</h4>
            <p className="text-[#DCC7AC] text-xs sm:text-sm mt-1 max-w-xs">Full zirconia restoration and whitening treatment</p>
          </div>
          {afterImage && afterImage.startsWith('/') && (
            <Image
              src={afterImage}
              alt="After Treatment"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
              onError={() => {
                // Keep background illustration if image fails to load
              }}
            />
          )}
        </div>
        <div className="absolute right-3 top-3 sm:right-4 sm:top-4 bg-[#2B1A12]/75 border border-[#D6AD63]/30 text-[#FFF8ED] text-[11px] sm:text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm pointer-events-none z-10">
          {afterLabel}
        </div>
      </div>

      {/* Before Image (Resized width overlay) */}
      <div
        className="absolute inset-0 h-full overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <div className="absolute inset-0 h-full bg-[#3A2519]" style={{ width: `${containerWidth || 500}px` }}>
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#3A2519] via-[#2B1A12] to-[#4A3021] flex flex-col items-center justify-center text-center p-4 sm:p-6 text-white" style={{ width: `${containerWidth || 500}px` }}>
              <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#D6AD63]/10 border border-[#D6AD63]/30 flex items-center justify-center mb-2 sm:mb-4">
                <svg className="w-6 h-6 sm:w-10 sm:h-10 text-[#D6AD63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h4 className="text-base sm:text-xl font-bold tracking-tight text-[#FFF8ED]">Discolored & Crowded Teeth</h4>
              <p className="text-[#DCC7AC] text-xs sm:text-sm mt-1 max-w-xs">Severe staining, spacing issues, and minor malocclusion</p>
            </div>
            {beforeImage && beforeImage.startsWith('/') && (
              <Image
                src={beforeImage}
                alt="Before Treatment"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            )}
          </div>
          <div className="absolute left-3 top-3 sm:left-4 sm:top-4 bg-[#2B1A12]/75 border border-[#D6AD63]/30 text-[#FFF8ED] text-[11px] sm:text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm pointer-events-none z-10">
            {beforeLabel}
          </div>
        </div>
      </div>

      {/* Slider Line Handler */}
      <div
        className="absolute top-0 bottom-0 w-px bg-[#FFF8ED] cursor-ew-resize flex items-center justify-center z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute w-8 h-8 sm:w-10 sm:h-10 bg-[#FFF8ED] text-[#3A2519] rounded-full shadow-2xl border border-[#D6AD63] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200">
          <svg
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3A2519]"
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
