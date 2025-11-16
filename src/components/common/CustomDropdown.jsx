import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

const CustomDropdown = ({ options, value, onChange, placeholder, className, required = false, height = 'h-12' }) => {
    const [open, setOpen] = useState(false);
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
    const ref = useRef();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (open && ref.current && !ref.current.contains(event.target)) {
                // Check if click is on dropdown (portal)
                const dropdown = document.querySelector('[data-dropdown-portal]');
                if (!dropdown || !dropdown.contains(event.target)) {
                    setOpen(false);
                }
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open]);

    // Update dropdown position
    const updateDropdownPosition = () => {
        if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const viewportWidth = window.innerWidth;
            const dropdownHeight = 200; // Estimated dropdown height
            const dropdownWidth = Math.max(rect.width, 200); // Minimum width

            let top = rect.bottom + 4; // Remove window.scrollY for fixed positioning
            let left = rect.left;

            // If not enough space below, open above
            if (rect.bottom + dropdownHeight + 16 > viewportHeight) {
                top = rect.top - dropdownHeight - 4;
            }

            // If overflows right, move left
            if (left + dropdownWidth > viewportWidth) {
                left = viewportWidth - dropdownWidth - 16;
            }

            // If overflows left, move right
            if (left < 16) {
                left = 16;
            }


            setDropdownPosition({
                top,
                left,
                width: dropdownWidth
            });
        }
    };

    useEffect(() => {
        if (open) {
            updateDropdownPosition();
        }
    }, [open]);

    const selectedOption = options.find(option => option.value === value);
    const displayValue = selectedOption ? selectedOption.label : placeholder || "Seçiniz";

    return (
        <div className={`relative ${className}`} ref={ref}>
            <div className="relative rounded-lg overflow-hidden bg-border-disabled p-0.5">
                <button
                    type="button"
                    className={`relative w-full ${height} bg-bg-surface text-text outline-none border-none rounded-md appearance-none cursor-pointer px-3 pr-10 transition-colors duration-200 ease-in-out z-10 focus:bg-white focus:shadow-sm flex items-center justify-between`}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setOpen((prev) => {
                            const newState = !prev;
                            if (newState) {
                                // Açılırken pozisyonu güncelle
                                setTimeout(() => {
                                    updateDropdownPosition();
                                }, 10);
                            }
                            return newState;
                        });
                    }}
                >
                    <span className={`${!selectedOption ? 'text-gray-500' : 'text-text'}`}>
                        {displayValue}
                    </span>
                    <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
                <div className="absolute inset-0 bg-brand opacity-0 transition-opacity duration-200 pointer-events-none rounded-lg"></div>
            </div>

            {open && createPortal(
                <div
                    data-dropdown-portal
                    className="fixed bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto"
                    style={{
                        top: `${dropdownPosition.top}px`,
                        left: `${dropdownPosition.left}px`,
                        width: `${dropdownPosition.width}px`,
                        minWidth: '200px',
                        zIndex: 999999,
                        position: 'fixed',
                        display: 'block',
                        visibility: 'visible',
                        opacity: 1,
                        backgroundColor: 'white'
                    }}
                >
                    {options.length > 0 ? options.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                                onChange(option.value);
                                setOpen(false);
                            }}
                            className={`w-full text-left px-4 py-3 text-sm transition-colors duration-150 ${value === option.value
                                ? "bg-brand text-white font-medium"
                                : "text-gray-900 hover:bg-gray-50"
                                }`}
                        >
                            {option.label}
                        </button>
                    )) : (
                        <div className="px-4 py-3 text-sm text-gray-500">
                            Seçenek bulunamadı
                        </div>
                    )}
                </div>,
                document.body
            )}
        </div>
    );
};

export default CustomDropdown; 