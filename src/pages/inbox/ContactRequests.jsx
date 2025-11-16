import React, { useState, useEffect } from 'react';
import AuthService from '../../services/AuthService';

const parseApplicationPayload = (raw) => {
    if (!raw) return null;
    try {
        const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (data && typeof data === 'object') {
            return data;
        }
    } catch (e) {
        console.warn('Başvuru verisi parse edilemedi:', e);
    }
    return null;
};

const RequestStepTabs = ({ payload }) => {
    const [activeTab, setActiveTab] = useState('personal');

    if (!payload) {
        return (
            <div className="bg-bg-surface-secondary rounded-lg p-4">
                <p className="text-text-secondary text-sm leading-relaxed">
                    Bu başvuru için detaylı form verisi bulunamadı.
                </p>
            </div>
        );
    }

    const { personal = {}, company = {}, product = {}, passwordMeta = {} } = payload;

    const tabs = [
        { id: 'personal', label: 'Kişisel Bilgiler', description: 'Sizi yakından tanıyalım' },
        { id: 'company', label: 'Şirket Bilgileri', description: 'Şirket bilgilerinizi görün' },
        { id: 'product', label: 'Ürün Bilgileri', description: 'İlgilendiği ürün ve ciro bilgileri' },
        { id: 'consent', label: 'Onaylar', description: 'KVKK ve ticari ileti izinleri' },
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-2 border-b border-border pb-2 mb-2">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-1.5 text-xs rounded-full border text-left transition-colors ${
                            activeTab === tab.id
                                ? 'bg-brand text-white border-brand'
                                : 'bg-bg-surface text-text-secondary border-border hover:bg-bg-surface-secondary'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <p className="text-xs text-text-secondary mb-3">
                {tabs.find((t) => t.id === activeTab)?.description}
            </p>

            {activeTab === 'personal' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Ad Soyad</p>
                        <p className="font-medium text-text">{`${personal.firstName || ''} ${personal.lastName || ''}`.trim() || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">E-posta</p>
                        <p className="font-medium text-text break-all">{personal.email || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Telefon</p>
                        <p className="font-medium text-text">{personal.phone || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Web Sitesi</p>
                        <p className="font-medium text-text break-all">{personal.website || '-'}</p>
                    </div>
                </div>
            )}

            {activeTab === 'company' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Şirket Tipi</p>
                        <p className="font-medium text-text">{company.companyType || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Şirket Ünvanı</p>
                        <p className="font-medium text-text break-all">{company.companyTitle || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Şehir / İlçe</p>
                        <p className="font-medium text-text">
                            {[company.city, company.district].filter(Boolean).join(' / ') || '-'}
                        </p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Mahalle</p>
                        <p className="font-medium text-text">{company.neighborhood || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Vergi Dairesi</p>
                        <p className="font-medium text-text">{company.taxOffice || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Vergi No</p>
                        <p className="font-medium text-text">{company.taxNumber || '-'}</p>
                    </div>
                    <div className="md:col-span-2">
                        <p className="text-text-secondary text-xs mb-1">Adres</p>
                        <p className="font-medium text-text whitespace-pre-line">{company.address || '-'}</p>
                    </div>
                </div>
            )}

            {activeTab === 'product' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                        <p className="text-text-secondary text-xs mb-1">İlgilendiği Ürün</p>
                        <p className="font-medium text-text">{product.productInterest || '-'}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-xs mb-1">Aylık Ciro</p>
                        <p className="font-medium text-text">{product.monthlyTurnover || '-'}</p>
                    </div>
                </div>
            )}

            {activeTab === 'consent' && (
                <div className="grid grid-cols-1 gap-3 text-sm">
                    <div className="flex items-center justify-between bg-bg-surface-secondary rounded-lg px-4 py-3">
                        <div>
                            <p className="font-medium text-text text-sm">KVKK & Gizlilik</p>
                            <p className="text-xs text-text-secondary">Kişisel verilerin işlenmesine onay</p>
                        </div>
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                                passwordMeta.hasKvkkConsent
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-red-100 text-red-700'
                            }`}
                        >
                            {passwordMeta.hasKvkkConsent ? 'Onaylı' : 'Onaysız'}
                        </span>
                    </div>
                    <div className="flex items-center justify-between bg-bg-surface-secondary rounded-lg px-4 py-3">
                        <div>
                            <p className="font-medium text-text text-sm">Ticari İleti</p>
                            <p className="text-xs text-text-secondary">Kampanya ve bilgilendirme iletileri</p>
                        </div>
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                                passwordMeta.hasCampaignConsent
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-gray-100 text-gray-600'
                            }`}
                        >
                            {passwordMeta.hasCampaignConsent ? 'Onaylı' : 'Onaysız'}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

const ContactRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedItems, setExpandedItems] = useState(new Set());

    useEffect(() => {
        // Başvuru (çok adımlı iletişim) taleplerini çek
        const fetchContactRequests = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await AuthService.getDemoRequests({
                    page: 1,
                    limit: 50,
                    search: "",
                    sortBy: "createdAt",
                    sortOrder: "DESC"
                });

                console.log('Başvuru talepleri API yanıtı:', response);

                const apiData = Array.isArray(response?.data)
                    ? response.data
                    : Array.isArray(response)
                        ? response
                        : [];

                if (apiData && apiData.length > 0) {
                    const processedRequests = apiData.map((item) => ({
                        ...item,
                        applicationPayload: parseApplicationPayload(item.message),
                    }));
                    setRequests(processedRequests);
                } else {
                    setRequests([]);
                }
            } catch (err) {
                console.error('Başvuru talepleri alınamadı:', err);
                setError('Başvuru talepleri yüklenemedi');
            } finally {
                setLoading(false);
            }
        };

        fetchContactRequests();
    }, []);


    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const toggleExpanded = (requestId) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(requestId)) {
            newExpanded.delete(requestId);
        } else {
            newExpanded.add(requestId);
        }
        setExpandedItems(newExpanded);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3">
                    <svg className="animate-spin w-6 h-6 text-brand" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-text-secondary">İletişim talepleri yükleniyor...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-text-critical mb-4">{error}</div>
                <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-brand text-white rounded-lg hover:bg-brand/90 transition-colors"
                >
                    Tekrar Dene
                </button>
            </div>
        );
    }

    if (requests.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-green-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">Başvuru Bulunmuyor</h3>
                <p className="text-text-secondary">Henüz başvuru formundan gelen bir başvuru yok.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text">İletişim Başvuruları</h2>
                <span className="text-sm text-text-secondary">
                    Toplam {requests.length} talep
                </span>
            </div>

            <div className="grid gap-4">
                {requests.map((request) => (
                    <div
                        key={request.requestId || request.contactId}
                        className="bg-bg-surface border border-border rounded-lg hover:shadow-md transition-shadow"
                    >
                        {/* Accordion Header */}
                        <button
                            onClick={() => toggleExpanded(request.requestId || request.contactId)}
                            className="w-full p-6 text-left flex items-center justify-between hover:bg-bg-surface-secondary transition-colors"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-lg font-semibold text-text">
                                        {request.nameSurname || `${request.name || ''} ${request.surname || ''}`.trim() || 'İsimsiz Başvuru'}
                                    </h3>
                                </div>
                                <div className="text-sm text-text-secondary space-y-1">
                                    <p><strong>E-posta:</strong> {request.mail}</p>
                                    <p><strong>Tarih:</strong> {formatDate(request.createdAt)}</p>
                                    {request.deletedAt && (
                                        <p><strong>Silinme Tarihi:</strong> {formatDate(request.deletedAt)}</p>
                                    )}
                                </div>
                            </div>
                            <div className="ml-4">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className={`w-6 h-6 text-text-secondary transition-transform ${expandedItems.has(request.contactId) ? 'rotate-180' : ''
                                        }`}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </div>
                        </button>

                        {/* Accordion Content */}
                        {expandedItems.has(request.requestId || request.contactId) && (
                            <div className="px-6 pb-6 border-t border-border">
                                <div className="pt-4">
                                    <h4 className="font-medium text-text mb-3">Başvuru Detayları</h4>
                                    <RequestStepTabs payload={request.applicationPayload} />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ContactRequests;
