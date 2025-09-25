import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
};

export function Button({
  className = "",
  variant = "default",
  size = "default",
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-4 focus-visible:ring-[rgba(255,213,79,0.18)]";
  const variants: Record<string, string> = {
    default: "bg-primary text-black hover:bg-primary-dark shadow-elevation1",
    outline:
      "border border-[color:theme(colors.border)] bg-white dark:bg-slate-800 text-text-primary hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200",
    secondary:
      "bg-gray-100 dark:bg-slate-700 text-text-primary hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors duration-200",
    ghost:
      "hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors duration-200",
    link: "text-primary underline-offset-4 hover:underline bg-transparent",
  };
  const sizes: Record<string, string> = {
    default: "h-9 px-4 py-2",
    sm: "h-8 px-3",
    lg: "h-10 px-6",
    icon: "size-9",
  };
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
