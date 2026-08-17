"use client";

import React from 'react';

export function Stats() {
  const statistics = [
    { value: '10k+', label: 'Happy Smiles Restored', desc: 'Patients treated in Hosur' },
    { value: '99.8%', label: 'Implant Success Rate', desc: 'Precision guide technology' },
    { value: '100%', label: 'MDS Specialized Care', desc: 'Consultant Prosthodontist led' },
    { value: '12+', label: 'Years of Excellence', desc: 'Clinical trust since 2014' },
  ];

  return (
    <section className="py-16 bg-[#2D2118] border-y border-[#4A3428] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-full bg-[radial-gradient(rgba(201,166,107,0.06)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statistics.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1 md:space-y-2">
              <span className="block text-3xl md:text-5xl font-black text-accent tracking-tight font-serif">
                {stat.value}
              </span>
              <h4 className="text-sm font-bold text-white tracking-wide font-sans">
                {stat.label}
              </h4>
              <p className="text-[9px] sm:text-xs text-[#E7D8C9]/40 uppercase tracking-wider font-sans font-semibold">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Stats;
