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
            "bg-[#D6AD63] text-[#2B1A12] hover:bg-[#E8C77E] font-bold shadow-md shadow-[#D6AD63]/20 hover:shadow-lg hover:shadow-[#D6AD63]/30": variant === 'default',
            "bg-destructive text-destructive-foreground hover:bg-destructive/90": variant === 'destructive',
            "border-2 border-[#9A7545] bg-transparent text-[#FFF8ED] hover:bg-[#D6AD63] hover:border-[#D6AD63] hover:text-[#2B1A12] shadow-xs": variant === 'outline',
            "bg-[#4A3021] text-[#FFF8ED] border border-[#9A7545] hover:bg-[#4A3021] hover:text-[#FFF8ED]": variant === 'secondary',
            "hover:bg-[#4A3021] hover:text-[#D6AD63] text-[#FFF8ED]": variant === 'ghost',
            "text-[#D6AD63] underline-offset-4 hover:underline p-0 h-auto": variant === 'link',
            "bg-gradient-to-br from-[#D6AD63] via-[#E8C77E] to-[#D6AD63] text-[#2B1A12] font-bold border border-[#D6AD63]/40 hover:brightness-105 shadow-lg shadow-[#D6AD63]/20 hover:shadow-xl": variant === 'premium',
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
