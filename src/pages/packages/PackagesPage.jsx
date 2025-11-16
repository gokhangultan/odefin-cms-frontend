import React from 'react';

const PackagesPage = () => {
    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text mb-2">Paketler</h1>
                <p className="text-text-secondary">Abonelik paketlerini yönetin</p>
            </div>

            <div className="bg-bg-surface rounded-lg border border-border p-6">
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-bg-surface-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-text-secondary">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-text mb-2">Paket Yönetimi</h3>
                    <p className="text-text-secondary mb-4">Bu bölüm yakında aktif olacak</p>
                </div>
            </div>
        </div>
    );
};

export default PackagesPage;
