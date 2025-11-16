import React from 'react';
import logo from '../assets/icons/odefinlogo.svg';
import Breadcrumb from '../components/common/Breadcrumb';

const Header = ({ onMenuClick }) => {
    // Günün tarihini al
    const getCurrentDate = () => {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return now.toLocaleDateString('tr-TR', options);
    };

    return (
        <header className="flex flex-col items-center w-full bg-bg-surface rounded-lg">
            {/* İçerik satırı */}
            <div className="flex items-center justify-between w-full px-4 sm:px-6 md:px-8 py-4 bg-bg-surface max-w-[1200px]">
                {/* Sol: Hamburger Menü (Mobil/Tablet) */}
                <button
                    onClick={onMenuClick}
                    className="xl:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-bg-surface-secondary hover:bg-bg-surface-tertiary transition-colors"
                    aria-label="Menüyü Aç"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-text">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </button>

                {/* Breadcrumb */}
                <div className="hidden md:flex">
                    <Breadcrumb />
                </div>

                {/* Sağ: Tarih (Tüm cihazlarda) */}
                <div className="flex items-center gap-2 py-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-text-secondary">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5" />
                    </svg>
                    <div className="text-right">
                        <div className="text-sm font-medium text-text hidden sm:block">{getCurrentDate()}</div>
                        <div className="text-xs text-text-secondary sm:hidden">
                            {new Date().toLocaleDateString('tr-TR', {
                                day: 'numeric',
                                month: 'short'
                            })}
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full h-px bg-border" />
        </header>
    );
};

export default Header;