// components/ui/alert.tsx
'use client';

import * as React from "react";
/**
 * Lightweight local stubs to avoid a missing `class-variance-authority` package
 * during development / type-checking. These provide minimal typing and a basic
 * implementation of `cva` that returns a function producing the base classes.
 * If you install the real package, you can restore the original import.
 */
type VariantProps<T> = Record<string, any>;
function cva(base: string, _opts?: any) {
  return (_props?: any) => {
    // Return the base classes; this simple implementation ignores variants.
    return base;
  };
}

// cn utility: merges and deduplicates Tailwind classes
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ---------------- Alert Variants ----------------
const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm grid " +
    "has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] " +
    "has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// ---------------- Alert Components ----------------
export interface AlertProps extends React.ComponentProps<"div">, VariantProps<typeof alertVariants> {}
export interface AlertTitleProps extends React.ComponentProps<"div"> {}
export interface AlertDescriptionProps extends React.ComponentProps<"div"> {}

export const Alert: React.FC<AlertProps> = ({ className, variant, ...props }) => {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
};

export const AlertTitle: React.FC<AlertTitleProps> = ({ className, ...props }) => {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      )}
      {...props}
    />
  );
};

export const AlertDescription: React.FC<AlertDescriptionProps> = ({ className, ...props }) => {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  );
};
