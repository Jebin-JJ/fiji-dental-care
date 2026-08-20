import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' | 'premium';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        suppressHydrationWarning={true}
        className={cn(
          "inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer duration-200",
          {
            "bg-[#4A3428] text-[#FFF8F0] hover:bg-[#36241a] shadow-md shadow-[#4A3428]/15 hover:shadow-lg hover:shadow-[#4A3428]/25": variant === 'default',
            "bg-destructive text-destructive-foreground hover:bg-destructive/90": variant === 'destructive',
            "border-2 border-[#E7D8C9] bg-white/90 text-[#2D2118] hover:bg-[#F8F3EB] hover:border-[#C9A66B] hover:text-[#2D2118] shadow-xs": variant === 'outline',
            "bg-[#F8F3EB] text-[#2D2118] border border-[#E7D8C9] hover:bg-[#E7D8C9] hover:text-[#2D2118]": variant === 'secondary',
            "hover:bg-[#F8F3EB] hover:text-[#2D2118]": variant === 'ghost',
            "text-[#C9A66B] underline-offset-4 hover:underline p-0 h-auto": variant === 'link',
            "bg-gradient-to-br from-[#4A3428] via-[#5C4335] to-[#6B4F3F] text-[#FFF8F0] border border-[#C9A66B]/25 hover:from-[#36241a] hover:to-[#4e3629] shadow-lg shadow-black/10 hover:shadow-xl": variant === 'premium',
          },
          {
            "h-10 px-5 py-2": size === 'default',
            "h-9 rounded-lg px-3 text-xs": size === 'sm',
            "h-12 rounded-xl px-8 text-base": size === 'lg',
            "h-10 w-10 p-0": size === 'icon',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
