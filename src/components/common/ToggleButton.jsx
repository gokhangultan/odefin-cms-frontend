import React from "react";

const sizeMap = {
    sm: { w: "w-8", h: "h-5", dot: "w-3 h-3", translate: "translate-x-4", top: "top-1" },
    md: { w: "w-[42px]", h: "h-[24px]", dot: " w-[18px] h-[18px]", translate: "translate-x-[18px]", top: "top-[3px]" },
    lg: { w: "w-16", h: "h-9", dot: "w-7 h-7", translate: "translate-x-7", top: "top-1" },
};

export default function ToggleButton({ checked, onChange, disabled = false, size = "md", className = "" }) {
    const s = sizeMap[size] || sizeMap.md;
    return (
        <button
            type="button"
            className={`relative flex items-center rounded-full transition-colors duration-200 self-center flex-shrink-0
                ${s.w} ${s.h}
                ${checked ? "bg-primary" : "bg-gray-300"}
                ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                ${className}
            `}
            onClick={() => !disabled && onChange(!checked)}
            aria-pressed={checked}
            disabled={disabled}
        >
            <span
                className={`absolute left-1 ${s.top} rounded-full bg-white shadow transition-transform duration-200
                    ${s.dot} ${checked ? s.translate : ""}
                `}
            />
        </button>
    );
} 