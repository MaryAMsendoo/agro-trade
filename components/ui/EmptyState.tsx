import { type LucideIcon } from "lucide-react";
import { Plus } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-[rgba(90,122,58,0.07)] flex items-center justify-center mb-5">
          <Icon size={28} className="text-sage opacity-60" />
        </div>
      )}
      <h3 className="font-serif text-[18px] font-bold text-soil mb-2">{title}</h3>
      {description && <p className="text-[13.5px] text-[#7A6550] max-w-xs leading-relaxed mb-6">{description}</p>}
      {action && (
        <button onClick={action.onClick}
          className="inline-flex items-center gap-2 bg-sage text-white font-semibold text-[13.5px] px-6 py-2.5 rounded-xl hover:-translate-y-px hover:bg-[#4a6830] transition-all shadow-[0_3px_14px_rgba(90,122,58,0.35)]">
          <Plus size={14} />
          {action.label}
        </button>
      )}
    </div>
  );
}
