import React, { useState } from 'react';
import AnimatedInput from '../../common/AnimatedInput';

const ContactInfoStep = ({ data, onUpdate, onNext, onPrevious }) => {
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!data.phone.trim()) {
            newErrors.phone = 'Telefon numarası gereklidir';
        } else {
            const rawPhone = getRawPhoneNumber(data.phone);
            if (!/^90[5][0-9]{9}$/.test(rawPhone)) {
                newErrors.phone = 'Geçerli bir telefon numarası girin';
            }
        }

        if (!data.password.trim()) {
            newErrors.password = 'Şifre gereklidir';
        } else if (data.password.length < 6) {
            newErrors.password = 'Şifre en az 6 karakter olmalıdır';
        }

        if (!data.confirmPassword.trim()) {
            newErrors.confirmPassword = 'Şifre tekrarı gereklidir';
        } else if (data.password !== data.confirmPassword) {
            newErrors.confirmPassword = 'Şifreler eşleşmiyor';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateForm()) {
            onNext();
        }
    };

    const handleInputChange = (field, value) => {
        onUpdate({ [field]: value });
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const formatPhoneNumber = (value) => {
        // Sadece rakamları al
        const phoneNumber = value.replace(/\D/g, '');

        // Türkiye telefon numarası formatı: +90 5XX XXX XX XX
        if (phoneNumber.length === 0) return '';

        // Eğer +90 ile başlamıyorsa, +90 ekle
        let formattedNumber = phoneNumber;
        if (!phoneNumber.startsWith('90')) {
            formattedNumber = '90' + phoneNumber;
        }

        // Maksimum 12 haneli rakam (90 + 10 haneli numara) - fazlasını kes
        if (formattedNumber.length > 12) {
            formattedNumber = formattedNumber.slice(0, 12);
        }

        // Formatla: +90 5XX XXX XX XX
        if (formattedNumber.length <= 2) return `+${formattedNumber}`;
        if (formattedNumber.length <= 5) return `+${formattedNumber.slice(0, 2)} ${formattedNumber.slice(2)}`;
        if (formattedNumber.length <= 8) return `+${formattedNumber.slice(0, 2)} ${formattedNumber.slice(2, 5)} ${formattedNumber.slice(5)}`;
        if (formattedNumber.length <= 10) return `+${formattedNumber.slice(0, 2)} ${formattedNumber.slice(2, 5)} ${formattedNumber.slice(5, 8)} ${formattedNumber.slice(8)}`;
        if (formattedNumber.length <= 12) return `+${formattedNumber.slice(0, 2)} ${formattedNumber.slice(2, 5)} ${formattedNumber.slice(5, 8)} ${formattedNumber.slice(8, 10)} ${formattedNumber.slice(10)}`;

        // Yedek dönüş
        return `+${formattedNumber}`;
    };

    const getRawPhoneNumber = (formattedPhone) => {
        // Formatlanmış telefon numarasından sadece rakamları al
        const phoneNumber = formattedPhone.replace(/\D/g, '');

        // Eğer 90 ile başlamıyorsa, 90 ekle
        let rawNumber = phoneNumber;
        if (!phoneNumber.startsWith('90')) {
            rawNumber = '90' + phoneNumber;
        }

        // Maksimum 12 haneli rakam (90 + 10 haneli numara) - fazlasını kes
        if (rawNumber.length > 12) {
            rawNumber = rawNumber.slice(0, 12);
        }

        return rawNumber;
    };

    // Form completion percentage calculation
    const getFormCompletionPercentage = () => {
        const fields = ['phone', 'password', 'confirmPassword'];
        const filledFields = fields.filter(field => data[field] && data[field].trim() !== '');
        return (filledFields.length / fields.length) * 100;
    };

    const completionPercentage = getFormCompletionPercentage();
    const isFormPartiallyFilled = completionPercentage > 0 && completionPercentage < 100;
    const isFormFullyFilled = completionPercentage === 100;

    return (
        <div className="relative border border-border px-14 rounded-md py-8 transition-all duration-500 overflow-hidden">
            {/* Progress Borders - tüm kenarlarda */}
            {/* Top Border - sol üstten sağa */}
            <div
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-brand to-brand/80 transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
            />

            {/* Right Border - üstten aşağı */}
            <div
                className="absolute top-0 right-0 w-1 bg-gradient-to-b from-brand to-brand/80 transition-all duration-500"
                style={{ height: `${completionPercentage}%` }}
            />

            {/* Bottom Border - sağdan sola */}
            <div
                className="absolute bottom-0 right-0 h-1 bg-gradient-to-l from-brand to-brand/80 transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
            />

            {/* Left Border - aşağıdan yukarı */}
            <div
                className="absolute bottom-0 left-0 w-1 bg-gradient-to-t from-brand to-brand/80 transition-all duration-500"
                style={{ height: `${completionPercentage}%` }}
            />

            {/* Background highlight for partially filled form */}
            {isFormPartiallyFilled && (
                <div
                    className="absolute inset-0 bg-brand/2 transition-all duration-500"
                    style={{ width: `${completionPercentage}%` }}
                />
            )}

            {/* Header */}
            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-brand to-brand/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-text mb-2">Hesap Bilgileri</h2>
                <p className="text-text-secondary text-sm">
                    İşletme hesabınız için gerekli bilgileri girin
                </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-8">
                {/* Telefon Numarası */}
                <div className="group">
                    <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                        Telefon Numarası *
                    </label>
                    <AnimatedInput
                        type="tel"
                        placeholder="+90 5XX XXX XX XX"
                        value={data.phone}
                        onChange={(e) => handleInputChange('phone', formatPhoneNumber(e.target.value))}
                        className={`transition-all duration-200 ${errors.phone ? 'border-red-500' : ''}`}
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors.phone}
                        </p>
                    )}
                </div>

                {/* Şifre */}
                <div className="group">
                    <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                        Şifre *
                    </label>
                    <AnimatedInput
                        type="password"
                        placeholder="Şifrenizi girin"
                        value={data.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className={`transition-all duration-200 ${errors.password ? 'border-red-500' : ''}`}
                    />
                    {errors.password && (
                        <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors.password}
                        </p>
                    )}
                </div>

                {/* Şifre Tekrar */}
                <div className="group">
                    <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                        Şifre Tekrar *
                    </label>
                    <AnimatedInput
                        type="password"
                        placeholder="Şifrenizi tekrar girin"
                        value={data.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className={`transition-all duration-200 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                    />
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors.confirmPassword}
                        </p>
                    )}
                </div>
            </div>

            {/* Devam Et Button */}
            <div className="flex justify-center mt-8">
                <button
                    onClick={handleNext}
                    disabled={!isFormFullyFilled}
                    className={`px-12 py-4 rounded-xl font-semibold text-base transition-all duration-300 flex items-center gap-3 ${isFormFullyFilled
                        ? 'bg-gradient-to-r from-brand to-brand/90 text-white hover:from-brand/90 hover:to-brand shadow-lg hover:shadow-xl transform hover:scale-105'
                        : 'bg-bg-surface-secondary text-text-disabled opacity-50 cursor-not-allowed'
                        }`}
                >
                    {isFormFullyFilled && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    )}
                    Devam Et
                </button>
            </div>
        </div>
    );
};

export default ContactInfoStep;
