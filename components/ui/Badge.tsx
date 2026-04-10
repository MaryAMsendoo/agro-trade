import { type HTMLAttributes } from "react";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "green" | "amber" | "red" | "soil" | "blue" | "muted";
}

const variantStyles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  green: "bg-[rgba(90,122,58,0.1)] text-sage",
  amber: "bg-[rgba(212,112,10,0.1)] text-amber",
  red:   "bg-red-50 text-red-600",
  soil:  "bg-[rgba(44,26,14,0.08)] text-soil",
  blue:  "bg-blue-50 text-blue-600",
  muted: "bg-[rgba(44,26,14,0.07)] text-[#7A6550]",
};

export function Badge({ variant = "green", className = "", children, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={`inline-flex items-center text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
