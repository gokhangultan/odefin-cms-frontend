import React, { useEffect, useState } from 'react';
import AuthService from '../../services/AuthService';

const SimpleContactRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchContacts = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await AuthService.getContactRequests({
                    page: 1,
                    limit: 50,
                    search: '',
                    sortBy: 'createdAt',
                    sortOrder: 'DESC',
                });

                const apiData = Array.isArray(response?.data?.data)
                    ? response.data.data
                    : Array.isArray(response?.data)
                        ? response.data
                        : Array.isArray(response)
                            ? response
                            : [];

                setRequests(apiData || []);
            } catch (err) {
                console.error('İletişim talepleri alınamadı:', err);
                setError('İletişim talepleri yüklenemedi');
            } finally {
                setLoading(false);
            }
        };

        fetchContacts();
    }, []);

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3">
                    <svg className="animate-spin w-6 h-6 text-brand" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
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

    if (!requests.length) {
        return (
            <div className="text-center py-12">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-8 h-8 text-blue-600"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                        />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">İletişim Formu Yok</h3>
                <p className="text-text-secondary">Henüz iletişim formundan gelen bir başvuru yok.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text">İletişim Formları</h2>
                <span className="text-sm text-text-secondary">Toplam {requests.length} mesaj</span>
            </div>

            <div className="grid gap-4">
                {requests.map((request) => (
                    <div
                        key={request.contactId || `${request.nameSurname}-${request.createdAt}`}
                        className="bg-bg-surface border border-border rounded-lg p-6 space-y-3"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm text-text-secondary mb-1">Ad Soyad</p>
                                <p className="text-base font-semibold text-text">
                                    {request.nameSurname || '-'}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-text-secondary mb-1">Tarih</p>
                                <p className="text-sm text-text">{formatDate(request.createdAt)}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div>
                                <p className="text-xs text-text-secondary mb-1">E-posta</p>
                                <p className="font-medium text-text break-all">{request.mail || '-'}</p>
                            </div>
                        </div>

                        <div className="mt-3">
                            <p className="text-xs text-text-secondary mb-1">Mesaj</p>
                            <div className="bg-bg-surface-secondary rounded-lg p-4">
                                <p className="text-sm text-text-secondary whitespace-pre-line">
                                    {request.message || '-'}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SimpleContactRequests;


