import React, { useState } from 'react';

const AnimatedInput = ({
    id,
    type = 'text',
    placeholder,
    value,
    onChange,
    className = '',
    autoComplete,
    maxLength,
    disabled = false,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Password input için type'ı belirle
    const inputType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

    return (
        <div className={`relative ${className}`}>
            {/* Container – border kalınlığı sabit 2px */}
            <div className="relative rounded-lg overflow-hidden bg-border-disabled p-0.5">
                {/* Input Field */}
                <input
                    id={id}
                    type={inputType}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    disabled={disabled}
                    autoComplete={autoComplete}
                    maxLength={maxLength}
                    className={`
                        relative w-full h-12 bg-bg-surface text-text
                        outline-none border-none rounded-md
                        disabled:bg-bg-surface-disabled disabled:text-text-disabled disabled:cursor-not-allowed
                        transition-colors duration-200 ease-in-out
                        z-10
                        ${type === 'password' ? 'pl-3 pr-12' : 'px-3'}
                    `}
                    {...props}
                />

                {/* Password Toggle Button */}
                {type === 'password' && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="
                            absolute right-3 top-1/2 transform -translate-y-1/2
                            text-text-secondary hover:text-text-link
                            transition-colors duration-200 ease-in-out
                            focus:outline-none focus:ring-2 focus:ring-border-focus focus:ring-opacity-30
                            rounded-md p-1 z-20
                        "
                        tabIndex={-1}
                    >
                        {showPassword ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        )}
                    </button>
                )}

                {/* Animated Border – sol üstten başlar, sağ kenarda biter */}
                <div
                    className="
    pointer-events-none absolute inset-0 rounded-lg bg-border-focus
    transition-[transform,opacity] duration-700 ease-[cubic-bezier(.22,.61,.36,1)]
  "
                    style={{
                        transformOrigin: '0 0',                       // sol üst
                        transform: isFocused ? 'scaleX(1)' : 'scaleX(0.001)', // sadece yatay genişler
                        opacity: isFocused ? 1 : 0
                    }}
                />

                {/* Mask – iç kısmı sabit inset ile kapatır; kalınlık sabit kalır */}
                <div className="absolute inset-0.5 bg-bg-surface rounded-md pointer-events-none" />
            </div>
        </div>
    );
};

export default AnimatedInput;
