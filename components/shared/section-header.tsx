interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = 'center',
  className = ''
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  
  return (
    <div className={`mb-10 md:mb-16 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-2xl'} ${className}`}>
      {subtitle && (
        <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3.5 py-1.5 rounded-full mb-3 w-fit inline-block font-sans">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-2 text-foreground font-serif leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-sm md:text-base text-muted-foreground mt-4 leading-relaxed font-sans">
          {description}
        </p>
      )}
    </div>
  );
}
export default SectionHeader;
