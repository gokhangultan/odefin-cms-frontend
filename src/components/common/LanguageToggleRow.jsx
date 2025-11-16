import ToggleButton from "./ToggleButton";
import React from "react";

export default function LanguageToggleRow({
    icon,
    label,
    checked,
    onToggle,
    yesLabel = "Evet",
    noLabel = "Hayır",
    disabled = false,
    size = "md"
}) {
    return (
        <div className="flex items-center gap-3 justify-between h-10 w-full">
            <div className="flex justify-center items-center gap-3">
                {icon && <img className="w-6 h-6" src={icon} alt="" />}
                <span className="text-base text-text-main font-bold">{label}</span>
            </div>
            <div className="flex items-center gap-3 h-10 justify-center">
                <span className="text-base text-text-main">{checked ? yesLabel : noLabel}</span>
                <ToggleButton
                    checked={checked}
                    onChange={onToggle}
                    size={size}
                    className="self-center flex-shrink-0"
                    disabled={disabled}
                />
            </div>
        </div>
    );
} 