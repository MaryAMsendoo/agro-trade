import { Loader2 } from "lucide-react";
import { type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "amber" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:   "bg-sage text-white shadow-[0_3px_14px_rgba(90,122,58,0.35)] hover:bg-[#4a6830] hover:shadow-[0_5px_20px_rgba(90,122,58,0.45)]",
  secondary: "bg-mist text-soil hover:bg-[#ece7dc]",
  amber:     "bg-amber text-white shadow-[0_3px_14px_rgba(212,112,10,0.35)] hover:bg-[#c06008] hover:shadow-[0_5px_20px_rgba(212,112,10,0.45)]",
  outline:   "border-2 border-sage text-sage hover:bg-sage hover:text-white",
  ghost:     "text-[#7A6550] hover:bg-mist hover:text-soil",
  danger:    "bg-red-500 text-white hover:bg-red-600",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "text-[12.5px] px-4 py-2 gap-1.5",
  md: "text-[13.5px] px-5 py-2.5 gap-2",
  lg: "text-[15px] px-7 py-3.5 gap-2",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200
        hover:-translate-y-px active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none
        ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidth ? "w-full" : ""} ${className}
      `}
    >
      {loading ? <Loader2 size={15} className="animate-spin" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
