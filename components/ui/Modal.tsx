"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: "sm" | "md" | "lg" | "xl";
  footer?: ReactNode;
  children?: ReactNode;
}

const sizeStyles = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal({ isOpen, onClose, title, description, size = "md", footer, children }: ModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (isOpen) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-soil/50 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative z-10 w-full ${sizeStyles[size]} bg-white rounded-2xl shadow-[0_24px_64px_rgba(44,26,14,0.2)] flex flex-col max-h-[90vh]`}>
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-[rgba(44,26,14,0.08)] flex-shrink-0">
          <div>
            {title && <h3 className="font-serif text-[18px] font-bold text-soil">{title}</h3>}
            {description && <p className="text-[13px] text-[#7A6550] mt-1">{description}</p>}
          </div>
          <button onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-mist text-[#7A6550] hover:text-soil transition-colors ml-4 flex-shrink-0">
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 p-5 border-t border-[rgba(44,26,14,0.08)] flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
