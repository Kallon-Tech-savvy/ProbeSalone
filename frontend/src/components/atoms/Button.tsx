import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: 'primary' | 'gold' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  isLoading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, isLoading, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    const variants = {
      primary: "bg-navy text-white hover:bg-navy/90 shadow-lg shadow-navy/10",
      gold: "bg-recognition-gold text-navy font-bold hover:bg-recognition-gold/90",
      outline: "border-2 border-navy/10 text-navy hover:border-navy hover:bg-navy hover:text-white",
      ghost: "text-navy/60 hover:text-navy hover:bg-soft-grey",
    }

    const sizes = {
      sm: "h-10 px-4 text-xs font-bold uppercase tracking-widest",
      md: "h-12 px-6 text-sm font-bold uppercase tracking-widest",
      lg: "h-16 px-10 text-lg font-bold rounded-2xl",
      xl: "h-20 px-12 text-xl font-extrabold rounded-3xl",
    }

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap transition-all focus:outline-none focus:ring-2 focus:ring-salone-green focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /></svg>
            Loading...
          </span>
        ) : props.children}
      </Comp>
    )
  }
)
Button.displayName = "Button"
