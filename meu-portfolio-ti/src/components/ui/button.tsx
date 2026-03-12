import * as React from "react";

type ButtonVariant = "default" | "outline" | "ghost" | "secondary";
type ButtonSize = "default" | "sm" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

function cn(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(" ");
}

function getVariantClasses(variant: ButtonVariant = "default") {
  switch (variant) {
    case "outline":
      return "border border-slate-700 bg-transparent text-slate-100 hover:bg-slate-800/70";
    case "ghost":
      return "bg-transparent text-slate-100 hover:bg-slate-800/60";
    case "secondary":
      return "bg-slate-700 text-slate-50 hover:bg-slate-600";
    case "default":
    default:
      return "bg-sky-500 text-slate-950 hover:bg-sky-400";
  }
}

function getSizeClasses(size: ButtonSize = "default") {
  switch (size) {
    case "sm":
      return "h-8 px-3 text-xs";
    case "lg":
      return "h-11 px-6 text-sm";
    case "icon":
      return "h-10 w-10 p-0";
    case "default":
    default:
      return "h-10 px-4 text-sm";
  }
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", type = "button", ...props }, ref) => {
    return (
      <button
        type={type}
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50",
          getVariantClasses(variant),
          getSizeClasses(size),
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

