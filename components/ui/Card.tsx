import { type HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingStyles = { sm: "p-4", md: "p-5", lg: "p-7" };

export function Card({
  hover = false,
  padding = "md",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        bg-white rounded-2xl border border-[rgba(44,26,14,0.06)] shadow-[0_2px_16px_rgba(44,26,14,0.05)]
        ${paddingStyles[padding]}
        ${hover ? "transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(44,26,14,0.1)]" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
