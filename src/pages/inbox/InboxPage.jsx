import React, { useState } from 'react';
import DemoRequests from './DemoRequests';
import ContactRequests from './ContactRequests';
import SimpleContactRequests from './SimpleContactRequests';

const InboxPage = () => {
    const [activeTab, setActiveTab] = useState('applications');

    const tabs = [
        {
            id: 'applications',
            label: 'Başvuru Formları',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
            )
        },
        {
            id: 'contact',
            label: 'İletişim Formları',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75H18a2.25 2.25 0 012.25 2.25v8.25A2.25 2.25 0 0118 19.5H6a2.25 2.25 0 01-2.25-2.25V9A2.25 2.25 0 016 6.75h2.25M15.75 6.75A2.25 2.25 0 0013.5 4.5h-3A2.25 2.25 0 008.25 6.75M15.75 6.75H12m-3.75 6h7.5" />
                </svg>
            )
        }
    ];

    const renderTabContent = () => {
        if (activeTab === 'applications') {
            return <ContactRequests />;
        }

        if (activeTab === 'contact') {
            return <SimpleContactRequests />;
        }

        return <ContactRequests />;
    };

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text mb-2">Gelen Kutusu</h1>
                <p className="text-text-secondary">Mesajlarınızı yönetin</p>
            </div>

            {/* Tab Navigation */}
            <div className="bg-bg-surface rounded-lg border border-border mb-6">
                <div className="flex border-b border-border">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                                flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative
                                ${activeTab === tab.id
                                    ? 'text-brand border-b-2 border-brand bg-brand/5'
                                    : 'text-text-secondary hover:text-text hover:bg-bg-surface-secondary'
                                }
                            `}
                        >
                            {tab.icon}
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="p-6">
                    {renderTabContent()}
                </div>
            </div>
        </div>
    );
};

export default InboxPage;
