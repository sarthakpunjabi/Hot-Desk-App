// components/ui/radio-group.tsx
'use client';

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle as CircleIcon } from "lucide-react";

// cn utility: merges and deduplicates Tailwind classes
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ---------------- Radio Group Components ----------------
export interface RadioGroupProps extends React.ComponentProps<typeof RadioGroupPrimitive.Root> {}
export interface RadioGroupItemProps extends React.ComponentProps<typeof RadioGroupPrimitive.Item> {}

export const RadioGroup: React.FC<RadioGroupProps> = ({ className, ...props }) => {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
};

export const RadioGroupItem: React.FC<RadioGroupItemProps> = ({ className, ...props }) => {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 " +
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 " +
        "aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 " +
        "rounded-full border shadow-xs transition-[color,box-shadow] outline-none " +
        "focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon className="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
};
