import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

const Breadcrumb = () => {
    const location = useLocation();
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    // Route path'ine göre breadcrumb verilerini oluştur
    const getBreadcrumbData = (pathname) => {
        const pathSegments = pathname.split('/').filter(segment => segment !== '');

        const breadcrumbMap = {
            'dashboard': { label: 'Genel Bakış' },
            'content': { label: 'İçerik & Medya' },
            'users': { label: 'Kullanıcı Yönetimi' },
            'statistics': { label: 'İstatistikler' },
            'pages': { label: 'Sayfalar' },
            'packages': { label: 'Paketler' },
            'campaigns': { label: 'Kampanyalar' },
            'referrals': { label: 'Referanslar' },
            'inbox': { label: 'Gelen Kutusu' }
        };

        const breadcrumbs = [];

        // Ana sayfa için
        if (pathSegments.length === 0 || pathSegments[0] === 'dashboard') {
            breadcrumbs.push({
                label: 'Genel Bakış',
                path: '/dashboard',
                isActive: true
            });
        } else {
            // Ana sayfa linki
            breadcrumbs.push({
                label: 'Genel Bakış',
                path: '/dashboard',
                isActive: false
            });

            // Diğer sayfalar
            pathSegments.forEach((segment, index) => {
                const isLast = index === pathSegments.length - 1;
                const breadcrumbData = breadcrumbMap[segment];

                if (breadcrumbData) {
                    breadcrumbs.push({
                        label: breadcrumbData.label,
                        path: `/${pathSegments.slice(0, index + 1).join('/')}`,
                        isActive: isLast
                    });
                }
            });
        }

        return breadcrumbs;
    };

    const breadcrumbs = getBreadcrumbData(location.pathname);

    if (breadcrumbs.length <= 1) {
        return null; // Sadece ana sayfa varsa breadcrumb gösterme
    }

    // Mobilde breadcrumb gösterme
    if (isMobile) {
        return null;
    }

    return (
        <nav className="flex items-center space-x-2 text-sm" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
                {breadcrumbs.map((breadcrumb, index) => (
                    <li key={index} className="flex items-center">
                        {index > 0 && (
                            <svg
                                className="w-4 h-4 text-text-secondary mx-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        )}

                        {breadcrumb.isActive ? (
                            <span className="text-text font-medium">
                                {breadcrumb.label}
                            </span>
                        ) : (
                            <Link
                                to={breadcrumb.path}
                                className="text-text-secondary hover:text-brand transition-colors duration-200"
                            >
                                {breadcrumb.label}
                            </Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumb;
