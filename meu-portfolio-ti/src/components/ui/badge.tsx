import * as React from "react";

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors";

  const variantClasses =
    variant === "outline"
      ? "border-slate-700 text-slate-200 bg-transparent"
      : "border-transparent bg-sky-500 text-slate-950";

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className ?? ""}`}
      {...props}
    />
  );
}

