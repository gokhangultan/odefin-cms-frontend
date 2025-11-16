import React from 'react';

const CampaignsPage = () => {
    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text mb-2">Kampanyalar</h1>
                <p className="text-text-secondary">Kampanyalarınızı yönetin</p>
            </div>

            <div className="bg-bg-surface rounded-lg border border-border p-6">
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-bg-surface-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-text-secondary">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-text mb-2">Kampanya Yönetimi</h3>
                    <p className="text-text-secondary mb-4">Bu bölüm yakında aktif olacak</p>
                </div>
            </div>
        </div>
    );
};

export default CampaignsPage;
