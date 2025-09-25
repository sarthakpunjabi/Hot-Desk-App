import React from "react";

type Props = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "secondary" | "outline" | "destructive";
};

export function Badge({
  className = "",
  variant = "default",
  ...props
}: Props) {
  const variants: Record<string, string> = {
    default: "border-transparent bg-primary text-black",
    secondary:
      "border-transparent bg-gray-100 dark:bg-slate-700 text-text-primary transition-colors duration-200",
    outline:
      "text-text-primary border border-[color:var(--color-border)] transition-colors duration-200",
    destructive: "bg-red-500 text-white",
  };
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
