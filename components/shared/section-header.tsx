interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  /** Heading level: use "h1" when this is the page's main heading. */
  as?: 'h1' | 'h2';
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = 'center',
  className = '',
  as: Heading = 'h2',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  
  return (
    <div className={`mb-10 md:mb-16 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-2xl'} ${className}`}>
      {subtitle && (
        <p className={`mb-5 flex items-center gap-3 text-sm font-medium text-[#E0B96F] font-sans ${isCenter ? 'justify-center' : ''}`}>
          <span aria-hidden className="h-px w-8 bg-[#E0B96F]/70" />
          {subtitle}
          {isCenter && <span aria-hidden className="h-px w-8 bg-[#E0B96F]/70" />}
        </p>
      )}
      <Heading className="display-tight font-serif font-medium text-[#FFF8ED] text-[2.4rem] sm:text-5xl md:text-[3.6rem]">
        {title}
      </Heading>
      {description && (
        <p className={`text-base md:text-[1.05rem] text-[#F0E3D1] mt-6 leading-[1.8] font-sans ${isCenter ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
export default SectionHeader;
