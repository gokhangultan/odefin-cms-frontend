import React, { useState, useEffect } from 'react';
import AuthService from '../../services/AuthService';

const DemoRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedItems, setExpandedItems] = useState(new Set());

    // Demo talepleri için örnek veri (API'den gelecek)
    const sampleRequests = [
        {
            requestId: 1,
            name: "Ahmet",
            surname: "Yılmaz",
            mail: "ahmet@example.com",
            message: "Ürününüz hakkında detaylı bilgi almak istiyorum. Demo talep ediyorum.",
            createdAt: "2024-01-15T10:30:00Z",
            deletedAt: null
        },
        {
            requestId: 2,
            name: "Ayşe",
            surname: "Demir",
            mail: "ayse@company.com",
            message: "Ekip olarak ürününüzü incelemek istiyoruz. Demo randevusu alabilir miyiz?",
            createdAt: "2024-01-14T14:20:00Z",
            deletedAt: null
        },
        {
            requestId: 3,
            name: "Mehmet",
            surname: "Kaya",
            mail: "mehmet@startup.com",
            message: "Yeni projemiz için çözüm arıyoruz. Demo talep ediyorum.",
            createdAt: "2024-01-13T09:15:00Z",
            deletedAt: null
        }
    ];

    useEffect(() => {
        // API'den demo talepleri çek
        const fetchDemoRequests = async () => {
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

                console.log('Demo talepleri API yanıtı:', response);

                // API direkt array döndürüyor, response.data değil
                let apiData = null;
                if (Array.isArray(response.data)) {
                    apiData = response.data;
                } else if (Array.isArray(response)) {
                    apiData = response;
                } else {
                    console.warn('API\'den beklenmeyen veri formatı:', response);
                    setRequests([]);
                    return;
                }

                if (apiData && apiData.length > 0) {
                    // API'den gelen veriyi direkt kullan
                    const processedRequests = apiData;
                    setRequests(processedRequests);
                } else {
                    setRequests([]);
                }
            } catch (err) {
                console.error('Demo talepleri alınamadı:', err);
                setError('Demo talepleri yüklenemedi');

                // Hata durumunda örnek veriyi göster (geliştirme aşamasında)
                setRequests(sampleRequests);
            } finally {
                setLoading(false);
            }
        };

        fetchDemoRequests();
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
                    <span className="text-text-secondary">Demo talepleri yükleniyor...</span>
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
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">Demo Talebi Yok</h3>
                <p className="text-text-secondary">Henüz demo talebi bulunmuyor</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text">Demo Talepleri</h2>
                <span className="text-sm text-text-secondary">
                    Toplam {requests.length} talep
                </span>
            </div>

            <div className="grid gap-4">
                {requests.map((request) => (
                    <div
                        key={request.requestId}
                        className="bg-bg-surface border border-border rounded-lg hover:shadow-md transition-shadow"
                    >
                        {/* Accordion Header */}
                        <button
                            onClick={() => toggleExpanded(request.requestId)}
                            className="w-full p-6 text-left flex items-center justify-between hover:bg-bg-surface-secondary transition-colors"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-lg font-semibold text-text">{request.name} {request.surname}</h3>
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
                                    className={`w-6 h-6 text-text-secondary transition-transform ${expandedItems.has(request.requestId) ? 'rotate-180' : ''
                                        }`}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </div>
                        </button>

                        {/* Accordion Content */}
                        {expandedItems.has(request.requestId) && (
                            <div className="px-6 pb-6 border-t border-border">
                                <div className="pt-4">
                                    <h4 className="font-medium text-text mb-3">Demo Talep Detayları:</h4>
                                    <div className="bg-bg-surface-secondary rounded-lg p-4">
                                        <p className="text-text-secondary text-sm leading-relaxed">
                                            {request.message}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DemoRequests;
