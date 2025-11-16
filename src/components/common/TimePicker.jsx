import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

const TimePicker = ({
    value,
    onChange,
    placeholder = "00:00",
    className = '',
    disabled = false,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [hours, setHours] = useState('09');
    const [minutes, setMinutes] = useState('00');
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
    const ref = useRef();

    // Value değiştiğinde hours ve minutes'ı güncelle
    useEffect(() => {
        if (value) {
            const [h, m] = value.split(':');
            setHours(h || '09');
            setMinutes(m || '00');
        }
    }, [value]);

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isOpen && ref.current && !ref.current.contains(event.target)) {
                // Check if click is on dropdown (portal)
                const dropdown = document.querySelector('[data-timepicker-dropdown]');
                if (!dropdown || !dropdown.contains(event.target)) {
                    setIsOpen(false);
                }
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    // Update position on scroll and resize
    useEffect(() => {
        if (isOpen) {
            const handleUpdatePosition = () => {
                updateDropdownPosition();
            };

            window.addEventListener('scroll', handleUpdatePosition, true);
            window.addEventListener('resize', handleUpdatePosition);

            return () => {
                window.removeEventListener('scroll', handleUpdatePosition, true);
                window.removeEventListener('resize', handleUpdatePosition);
            };
        }
    }, [isOpen]);

    const handleFocus = () => {
        setIsFocused(true);
        setIsOpen(true);
        updateDropdownPosition();
    };

    const updateDropdownPosition = () => {
        if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const viewportWidth = window.innerWidth;
            const dropdownHeight = 200; // Tahmini dropdown yüksekliği
            const dropdownWidth = Math.max(rect.width, 300);

            let top = rect.bottom + window.scrollY + 8;
            let left = rect.left + window.scrollX;

            // Eğer alt tarafta yer yoksa, üstte aç
            if (rect.bottom + dropdownHeight + 16 > viewportHeight) {
                top = rect.top + window.scrollY - dropdownHeight - 8;
            }

            // Eğer sağ tarafta taşarsa, sola kaydır
            if (left + dropdownWidth > viewportWidth) {
                left = viewportWidth - dropdownWidth - 16;
            }

            // Eğer sol tarafta taşarsa, sağa kaydır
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

    const handleBlur = () => {
        setIsFocused(false);
        // Delay to allow click on dropdown items
        setTimeout(() => setIsOpen(false), 200);
    };

    const handleHourChange = (hour) => {
        const newHour = hour.padStart(2, '0');
        setHours(newHour);
        const timeValue = `${newHour}:${minutes}`;
        onChange({ target: { value: timeValue } });
    };

    const handleMinuteChange = (minute) => {
        const newMinute = minute.padStart(2, '0');
        setMinutes(newMinute);
        const timeValue = `${hours}:${newMinute}`;
        onChange({ target: { value: timeValue } });
        // Close after minute selection
        setTimeout(() => setIsOpen(false), 100);
    };

    const generateHours = () => {
        return Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
    };

    const generateMinutes = () => {
        return Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
    };

    return (
        <div className={`relative z-[99998] ${className}`} ref={ref}>
            {/* Container – border kalınlığı sabit 2px */}
            <div className="relative rounded-lg overflow-hidden bg-border-disabled p-0.5">
                {/* Input Field */}
                <input
                    type="text"
                    placeholder={placeholder}
                    value={value || ''}
                    onChange={() => { }} // Controlled by internal state
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    disabled={disabled}
                    className="
                        relative w-full h-12 bg-bg-surface text-text
                        outline-none border-none rounded-md
                        disabled:bg-bg-surface-disabled disabled:text-text-disabled disabled:cursor-not-allowed
                        transition-colors duration-200 ease-in-out
                        z-10 px-3 cursor-pointer
                    "
                    readOnly
                    {...props}
                />

                {/* Clock Icon */}
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary pointer-events-none z-20">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                {/* Animated Border */}
                <div
                    className="
                        pointer-events-none absolute inset-0 rounded-lg bg-border-focus
                        transition-[transform,opacity] duration-700 ease-[cubic-bezier(.22,.61,.36,1)]
                    "
                    style={{
                        transformOrigin: '0 0',
                        transform: isFocused ? 'scaleX(1)' : 'scaleX(0.001)',
                        opacity: isFocused ? 1 : 0
                    }}
                />

                {/* Mask */}
                <div className="absolute inset-0.5 bg-bg-surface rounded-md pointer-events-none" />
            </div>

            {/* Time Picker Dropdown - Portal */}
            {isOpen && createPortal(
                <div
                    data-timepicker-dropdown
                    className="fixed bg-white border border-gray-300 rounded-lg shadow-2xl z-[99999] overflow-hidden"
                    style={{
                        top: `${dropdownPosition.top}px`,
                        left: `${dropdownPosition.left}px`,
                        width: `${dropdownPosition.width}px`,
                        minWidth: '320px',
                        maxWidth: '400px'
                    }}
                >
                    <div className="p-4">
                        {/* Time Selection Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            {/* Hours */}
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2 text-center">Saat</label>
                                <div className="grid grid-cols-4 gap-1">
                                    {['09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '00'].map((hour) => (
                                        <button
                                            key={hour}
                                            onClick={() => handleHourChange(hour)}
                                            className={`py-2 px-2 text-sm font-medium rounded-md transition-all duration-200 ${hours === hour
                                                ? 'bg-blue-600 text-white shadow-sm'
                                                : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                                                }`}
                                        >
                                            {hour}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Minutes */}
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2 text-center">Dakika</label>
                                <div className="grid grid-cols-4 gap-1">
                                    {['00', '15', '30', '45', '05', '10', '20', '25', '35', '40', '50', '55'].map((minute) => (
                                        <button
                                            key={minute}
                                            onClick={() => handleMinuteChange(minute)}
                                            className={`py-2 px-2 text-sm font-medium rounded-md transition-all duration-200 ${minutes === minute
                                                ? 'bg-blue-600 text-white shadow-sm'
                                                : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                                                }`}
                                        >
                                            {minute}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Quick Time Buttons */}
                        <div className="border-t border-gray-200 pt-3">
                            <div className="text-center mb-2">
                                <span className="text-xs font-medium text-gray-600">Hızlı Seçim</span>
                            </div>
                            <div className="flex justify-center gap-2">
                                {['09:00', '12:00', '18:00', '22:00'].map((time) => (
                                    <button
                                        key={time}
                                        onClick={() => {
                                            const [h, m] = time.split(':');
                                            setHours(h);
                                            setMinutes(m);
                                            onChange({ target: { value: time } });
                                            setTimeout(() => setIsOpen(false), 100);
                                        }}
                                        className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-md hover:bg-blue-600 hover:text-white transition-all duration-200"
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default TimePicker;
