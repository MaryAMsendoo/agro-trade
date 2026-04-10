import { ChevronDown } from "lucide-react";
import { type SelectHTMLAttributes } from "react";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: { value: string; label: string }[];
  fullWidth?: boolean;
}

export function Select({
  label,
  hint,
  error,
  options,
  fullWidth = true,
  className = "",
  ...props
}: SelectProps) {
  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-[13px] font-bold text-soil mb-1.5">{label}</label>
      )}
      <div className="relative">
        <select
          {...props}
          className={`
            w-full appearance-none bg-white border rounded-xl px-4 pr-10 py-2.5
            text-[13.5px] text-soil focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-all
            ${error ? "border-red-300" : "border-[rgba(44,26,14,0.12)]"}
            ${className}
          `}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7A6550] pointer-events-none" />
      </div>
      {hint  && !error && <p className="text-[11.5px] text-[#7A6550] mt-1">{hint}</p>}
      {error && <p className="text-[11.5px] text-red-500 mt-1">{error}</p>}
    </div>
  );
}
