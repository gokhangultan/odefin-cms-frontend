import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import TrFlag from '../../assets/icons/tr.svg';
import EnFlag from '../../assets/icons/en.svg';
import GlobeIcon from '../../assets/icons/languages.svg';

const LANGS = [
    { code: 'tr', label: 'TR', icon: <img src={TrFlag} alt="tr" className="w-5 h-5" /> },
    { code: 'en', label: 'EN', icon: <img src={EnFlag} alt="en" className="w-5 h-5" /> },
];

const LanguageSwitcher = ({ className = '' }) => {
    const { i18n } = useTranslation();
    const [menuOpen, setMenuOpen] = useState(false);

    // Menü dışında bir yere tıklanınca menüyü kapat
    useEffect(() => {
        if (!menuOpen) return;
        const close = () => setMenuOpen(false);
        window.addEventListener('click', close);
        return () => window.removeEventListener('click', close);
    }, [menuOpen]);

    const handleChangeLanguage = (lang) => {
        i18n.changeLanguage(lang);
        localStorage.setItem('lang', lang);
        setMenuOpen(false);
    };

    return (
        <div className={`relative w-12 h-12 ${className}`}>
            <button
                type="button"
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 shadow transition w-12 h-12"
                onClick={e => { e.stopPropagation(); setMenuOpen(v => !v); }}
                aria-label="Change language"
            >
                <img className='w-8 h-8' src={GlobeIcon} alt="globe" />
            </button>
            {/* TR butonu sağ üstte */}
            <button
                onClick={e => { e.stopPropagation(); handleChangeLanguage('tr'); }}
                className={`absolute transition-all duration-300 w-9 h-9 p-1 rounded-full flex items-center justify-center shadow bg-white border-2 border-primary text-lg font-bold
                    ${i18n.language === 'tr' ? 'bg-primary text-white' : ''}
                    ${menuOpen ? 'opacity-100 scale-100 pointer-events-auto -top-5 -right-10' : 'opacity-0 scale-75 pointer-events-none top-0 right-0'}
                `}
                style={{ zIndex: 10 }}
            >
                {LANGS.find(l => l.code === 'tr')?.icon}
            </button>
            {/* EN butonu sağ altta */}
            <button
                onClick={e => { e.stopPropagation(); handleChangeLanguage('en'); }}
                className={`absolute transition-all duration-300 w-9 h-9 p-1 rounded-full flex items-center justify-center shadow bg-white border-2 border-primary text-lg font-bold
                    ${i18n.language === 'en' ? 'bg-primary text-white' : ''}
                    ${menuOpen ? 'opacity-100 scale-100 pointer-events-auto -bottom-5 -right-10' : 'opacity-0 scale-75 pointer-events-none top-0 right-0'}
                `}
                style={{ zIndex: 10 }}
            >
                {LANGS.find(l => l.code === 'en')?.icon}
            </button>
        </div>
    );
};

export default LanguageSwitcher; 