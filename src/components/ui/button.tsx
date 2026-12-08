import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
export type ButtonSize = "default" | "sm" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 active:scale-95";

const variants: Record<ButtonVariant, string> = {
  default:
    "bg-clay text-canvas hover:bg-sand shadow-md shadow-clay/15 font-bold",
  destructive:
    "bg-red-700 text-white hover:bg-red-800",
  outline:
    "border border-clay/45 bg-transparent text-cream hover:bg-clay/15 hover:border-sand",
  secondary:
    "bg-raised text-cream hover:bg-raised2 border border-mocha/30",
  ghost:
    "hover:bg-clay/15 hover:text-sand text-cream",
  link:
    "text-sand underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  default: "h-11 px-5 py-2.5 text-sm",
  sm: "h-9 rounded-md px-3.5 text-xs",
  lg: "h-12 rounded-lg px-7 text-sm",
  icon: "h-10 w-10",
};

export function buttonClasses({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(baseStyles, variants[variant], sizes[size], className);
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={buttonClasses({ variant, size, className })}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
