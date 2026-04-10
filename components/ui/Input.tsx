import { type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconClick?: () => void;
  fullWidth?: boolean;
}

export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  onRightIconClick,
  fullWidth = true,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-[13px] font-bold text-soil mb-1.5">{label}</label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A6550] pointer-events-none">
            {leftIcon}
          </div>
        )}
        <input
          {...props}
          className={`
            w-full bg-white border rounded-xl text-[13.5px] text-soil placeholder-[#B8ADA0]
            focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-all
            ${error ? "border-red-300" : "border-[rgba(44,26,14,0.12)]"}
            ${leftIcon ? "pl-10" : "pl-4"} ${rightIcon ? "pr-10" : "pr-4"} py-2.5
            ${className}
          `}
        />
        {rightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7A6550] hover:text-soil transition-colors"
          >
            {rightIcon}
          </button>
        )}
      </div>
      {hint  && !error && <p className="text-[11.5px] text-[#7A6550] mt-1">{hint}</p>}
      {error && <p className="text-[11.5px] text-red-500 mt-1">{error}</p>}
    </div>
  );
}
