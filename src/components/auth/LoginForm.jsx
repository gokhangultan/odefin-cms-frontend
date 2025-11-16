import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import logo from '../../assets/icons/odefinlogo.svg';
import AnimatedInput from '../common/AnimatedInput';

const LoginForm = ({ email, setEmail, password, setPassword, handleSubmit, loading, error }) => {
    const { t } = useTranslation();

    // Validasyon state'leri
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [isFormValid, setIsFormValid] = useState(false);
    const [emailTouched, setEmailTouched] = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);

    // E-posta validasyonu
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            return 'E-posta adresi gereklidir';
        }
        if (!emailRegex.test(email)) {
            return 'Geçerli bir e-posta adresi girin';
        }
        return '';
    };

    // Şifre validasyonu
    const validatePassword = (password) => {
        if (!password) {
            return 'Şifre gereklidir';
        }
        if (password.length < 6) {
            return 'Şifre en az 6 karakter olmalıdır';
        }
        return '';
    };

    // Form validasyonu - sadece touched olan alanlar için hata göster
    useEffect(() => {
        const emailErr = emailTouched ? validateEmail(email) : '';
        const passwordErr = passwordTouched ? validatePassword(password) : '';

        setEmailError(emailErr);
        setPasswordError(passwordErr);
        setIsFormValid(!validateEmail(email) && !validatePassword(password) && email && password);
    }, [email, password, emailTouched, passwordTouched]);


    return (
        <div className="flex flex-col justify-center h-full px-2 md:px-12 py-10 w-full max-w-full xl:max-w-1/2 xl:w-1/2">
            <img src={logo} alt="logo" className="w-80 mb-10 " />
            <div className="mb-8 text-left">
                <h3 className="text-2xl font-bold text-text mb-2">İçerik Yönetim Paneli</h3>
                <span className="text-text-secondary">İçerik Yönetim Paneline Hoş Geldiniz</span>
            </div>
            <form onSubmit={(e) => {
                setEmailTouched(true);
                setPasswordTouched(true);
                handleSubmit(e);
            }} className="w-full">
                {/* E-posta Alanı */}
                <div className="mb-4">
                    <label className="block text-text font-semibold mb-1 text-left" htmlFor="email">
                        E-posta
                        <span className="text-text-critical ml-1">*</span>
                    </label>
                    <AnimatedInput
                        id="email"
                        type="email"
                        placeholder="ornek@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setEmailTouched(true)}
                        autoComplete="email"
                        className={`${emailError ? 'border-border-critical focus:border-border-critical' : ''}`}
                    />
                    {emailError && (
                        <div className="flex items-center gap-2 mt-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                            <p className="text-text-critical text-sm">{emailError}</p>
                        </div>
                    )}
                </div>

                {/* Şifre Alanı */}
                <div className="mb-6">
                    <label className="block text-text font-semibold mb-1 text-left" htmlFor="password">
                        Şifre
                        <span className="text-text-critical ml-1">*</span>
                    </label>
                    <AnimatedInput
                        id="password"
                        type="password"
                        placeholder="En az 6 karakter"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onBlur={() => setPasswordTouched(true)}
                        autoComplete="current-password"
                        className={`${passwordError ? 'border-border-critical focus:border-border-critical' : ''}`}
                    />
                    {passwordError && (
                        <div className="flex items-center gap-2 mt-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                            <p className="text-text-critical text-sm">{passwordError}</p>
                        </div>
                    )}
                </div>

                {/* Genel Hata Mesajı */}
                {error && (
                    <div className="mb-4 p-3 bg-bg-surface-critical/10 border border-border-critical rounded-lg">
                        <div className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-text-critical">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                            <p className="text-text-critical text-sm font-medium">{error}</p>
                        </div>
                    </div>
                )}

                {/* Giriş Butonu */}
                <button
                    type="submit"
                    className={`
                        w-full py-3 rounded-lg font-semibold transition-all duration-300 ease-out
                        ${isFormValid && !loading
                            ? 'bg-button-bg-rest hover:bg-button-bg-rest/90 text-text-inverse shadow-md hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99]'
                            : 'bg-button-bg-disabled text-text-disabled cursor-not-allowed'
                        }
                    `}
                    disabled={!isFormValid || loading}
                >
                    {loading ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Giriş yapılıyor...
                        </span>
                    ) : (
                        'Giriş Yap'
                    )}
                </button>
            </form>
        </div>
    );
};

export default LoginForm; 