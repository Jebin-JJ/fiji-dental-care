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
            "bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20": variant === 'default',
            "bg-destructive text-destructive-foreground hover:bg-destructive/95": variant === 'destructive',
            "border border-border bg-background hover:bg-secondary hover:text-secondary-foreground": variant === 'outline',
            "bg-secondary text-secondary-foreground hover:bg-secondary/80": variant === 'secondary',
            "hover:bg-secondary/50 hover:text-foreground": variant === 'ghost',
            "text-primary underline-offset-4 hover:underline p-0 h-auto": variant === 'link',
            "bg-gradient-to-br from-[#4A3428] via-[#5C4335] to-[#6B4F3F] text-[#FFF8F0] border border-[#C9A66B]/25 hover:opacity-95 shadow-lg shadow-black/10 hover:shadow-black/15": variant === 'premium',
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
