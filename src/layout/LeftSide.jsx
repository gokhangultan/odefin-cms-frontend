import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useAuth from '../hooks/useAuth';
import AuthService from '../services/AuthService';
import logo from '../assets/icons/odefinlogo.svg';
import HomeIcon from '../assets/icons/home.svg';
import ContentIcon from '../assets/icons/content.svg';
import UserIcon from '../assets/icons/person.svg';
import StatisticsIcon from '../assets/icons/statistics.svg';
import PagesIcon from '../assets/icons/pages.svg';
import ContractIcon from '../assets/icons/document.svg';
import PackagesIcon from '../assets/icons/package.svg';
import CampaignsIcon from '../assets/icons/megaphone.svg';
import ReferralsIcon from '../assets/icons/toolbox.svg';
import InboxIcon from '../assets/icons/inbox.svg';
import trFlag from '../assets/icons/tr.svg';
import enFlag from '../assets/icons/en.svg';

const LeftSide = ({ open, setOpen }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const { logout, userDetails, fetchUserDetails } = useAuth();

    const [inboxSummary, setInboxSummary] = React.useState({ applications: 0, contacts: 0 });

    // Kullanıcı bilgilerini fetch et
    useEffect(() => {
        if (!userDetails) {
            fetchUserDetails();
        }
    }, [userDetails, fetchUserDetails]);

    // Gelen kutusu özet bilgisi
    useEffect(() => {
        const loadInboxSummary = async () => {
            try {
                const summary = await AuthService.getInboxSummary();
                setInboxSummary(summary);
            } catch (error) {
                console.error('Gelen kutusu özet bilgisi alınamadı:', error);
            }
        };

        loadInboxSummary();
    }, []);

    // Kullanıcı bilgileri
    const resolveAvatar = (avatarPath) => {
        if (!avatarPath) return null;
        const clean = String(avatarPath).replace(/^https?:\/\/cdn\.odefin\.com\//, '').replace(/^\/+/, '');
        return `https://cdn.odefin.com/${clean}`;
    };

    const user = userDetails ? {
        name: `${userDetails.name} ${userDetails.surname}`,
        role: userDetails.role,
        avatar: resolveAvatar(userDetails.avatar)
    } : {
        name: 'Yükleniyor...',
        role: '',
        avatar: null
    };

    // Menü öğeleri
    const menu = [
        { key: 'dashboard', label: 'Genel Bakış', icon: <img src={HomeIcon} alt="Ana Sayfa" className="w-4 h-4" />, to: '/dashboard' },
        { key: 'content', label: 'Blog Yönetimi', icon: <img src={ContentIcon} alt="İçerik & Medya" className="w-4 h-4" />, to: '/content' },
        { key: 'users', label: 'Kullanıcı Yönetimi', icon: <img src={UserIcon} alt="Kullanıcı Yönetimi" className="w-4 h-4" />, to: '/users' },
        { key: 'statistics', label: 'İstatistikler', icon: <img src={StatisticsIcon} alt="İstatistikler" className="w-4 h-4" />, to: '/statistics' },
        { key: 'pages', label: 'Sayfalar', icon: <img src={PagesIcon} alt="Sayfalar" className="w-4 h-4" />, to: '/pages' },
        { key: 'contracts', label: 'Sözleşmeler', icon: <img src={ContractIcon} alt="Sözleşmeler" className="w-4 h-4" />, to: '/contracts' },
        {
            key: 'faq',
            label: 'FAQ Yönetimi',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-text" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9a3.25 3.25 0 116.5 0c0 1.657-1.25 2.25-1.25 3.5m-1.5 3h.008v.008h-.008V15.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 8V5.818C6 4.277 7.277 3 8.818 3h6.364C16.723 3 18 4.277 18 5.818V8M4.5 21h15a1.5 1.5 0 001.5-1.5V10.5A1.5 1.5 0 0019.5 9h-15A1.5 1.5 0 003 10.5v9A1.5 1.5 0 004.5 21z" />
                </svg>
            ),
            to: '/faq'
        },
        {
            key: 'social-links',
            label: 'Sosyal & İletişim',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-text" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75h15m-9 4.5h9m-15 4.5H12" />
                </svg>
            ),
            to: '/settings/social-links'
        },
        { key: 'inbox', label: 'Gelen Kutusu', icon: <img src={InboxIcon} alt="Gelen Kutusu" className="w-4 h-4" />, to: '/inbox' },
    ];

    // Aktiflik kontrol fonksiyonu
    const isMenuActive = (item) => {
        const path = location.pathname;
        switch (item.key) {
            case 'dashboard':
                return path === '/dashboard';
            case 'content':
                return path.startsWith('/content');
            case 'users':
                return path.startsWith('/users');
            case 'statistics':
                return path.startsWith('/statistics');
            case 'pages':
                return path.startsWith('/pages');
            case 'faq':
                return path.startsWith('/faq');
            case 'contracts':
                return path.startsWith('/contracts');
            case 'social-links':
                return path.startsWith('/settings/social-links');
            case 'packages':
                return path.startsWith('/packages');
            case 'campaigns':
                return path.startsWith('/campaigns');
            case 'referrals':
                return path.startsWith('/referrals');
            case 'inbox':
                return path.startsWith('/inbox');
            default:
                return false;
        }
    };

    const menuContent = (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-8 mt-4 xl:mt-0">
                <img src={logo} alt="logo" className="w-32" />
                <button
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-bg-surface-secondary xl:hidden hover:bg-bg-surface-tertiary transition"
                    onClick={() => setOpen(false)}
                    aria-label="Menüyü Kapat"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-text-secondary">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <nav className="flex flex-col gap-1">
                {menu.map((item) => (
                    <button
                        key={item.key}
                        onClick={() => { navigate(item.to); setOpen(false); }}
                        className={`flex items-center gap-2 px-2 py-2 rounded-lg transition text-left text-sm ${isMenuActive(item)
                            ? 'bg-brand/10 text-text'
                            : 'text-text hover:bg-bg-surface-secondary'
                            }`}
                    >
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                        {item.key === 'inbox' && (inboxSummary.applications + inboxSummary.contacts) > 0 && (
                            <span className="ml-auto inline-flex items-center justify-center px-2 min-w-[28px] h-5 text-[11px] font-semibold rounded-full bg-brand text-white">
                                {inboxSummary.applications + inboxSummary.contacts}
                            </span>
                        )}
                    </button>
                ))}
            </nav>

            {/* Alt Menü - Ayarlar ve Çıkış */}
            <div className="mt-auto">
                <div className="border-t border-border pt-4">
                    {/* Ayarlar */}
                    <button
                        onClick={() => { navigate('/settings/social-links'); setOpen(false); }}
                        className={`flex items-center gap-3 px-2 py-3 w-full text-left rounded-lg transition ${
                            location.pathname.startsWith('/settings')
                                ? 'bg-brand/10 text-text-heading'
                                : 'text-text hover:bg-bg-surface-secondary'
                        }`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.213-1.281z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-sm font-medium">Ayarlar</span>
                    </button>

                    {/* Çıkış */}
                    <button
                        onClick={() => { logout(); setOpen(false); }}
                        className="flex items-center gap-3 px-2 py-3 w-full text-left text-text hover:bg-bg-surface-secondary rounded-lg transition"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                        </svg>
                        <span className="text-sm font-medium">Çıkış</span>
                    </button>
                </div>

                {/* Kullanıcı Bilgileri */}
                <div className="mt-4">
                    <div className="border-t border-border pt-4">
                        <div className="flex items-center gap-3 px-2">
                            {/* Avatar */}
                            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white flex items-center justify-center bg-black flex-shrink-0">
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-brand/20 flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">
                                            {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                        </span>
                                    </div>
                                )}
                            </div>
                            {/* Kullanıcı Bilgileri */}
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold text-text truncate">{user.name}</div>
                                <div className="text-xs text-text-secondary truncate">{user.role}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dil Değiştirme - Sadece Mobilde */}

            </div>
        </div>
    );

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 z-30 bg-black/20 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'} xl:hidden`}
                onClick={() => setOpen(false)}
            />
            {/* Sidebar */}
            <aside
                className={`fixed inset-0 z-40 bg-bg-surface flex flex-col px-6 py-8 transition-transform duration-300 border-r border-border
                ${open ? 'translate-x-0' : '-translate-x-full'} xl:translate-x-0 xl:sticky xl:top-0 xl:h-screen xl:w-72 xl:max-w-sm xl:bg-bg`}
            >
                {menuContent}
            </aside>
        </>
    );
};

export default LeftSide;
