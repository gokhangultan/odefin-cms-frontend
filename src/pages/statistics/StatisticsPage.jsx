import React, { useState, useEffect } from 'react';
import statisticsService from '../../services/statisticsService';
import StatCard from '../../components/common/StatCard';

const StatisticsPage = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [popularBlogs, setPopularBlogs] = useState([]);
    const [timeline, setTimeline] = useState({ blogs: [], contacts: [] });

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        setLoading(true);
        try {
            // İstatistik overview
            const overviewData = await statisticsService.getStatisticsOverview();
            console.log('Overview data:', overviewData);
            if (overviewData) {
                // Response yapısı: { overview: {...}, blogsByCategory: [...] }
                setStats(overviewData.overview || overviewData);
            }

            // Popüler bloglar
            const popularData = await statisticsService.getPopularBlogs();
            console.log('Popular blogs:', popularData);
            if (popularData && Array.isArray(popularData)) {
                setPopularBlogs(popularData);
            }

            // Timeline
            const timelineData = await statisticsService.getTimeline();
            console.log('Timeline data:', timelineData);
            if (timelineData) {
                setTimeline({
                    blogs: timelineData.blogs || [],
                    contacts: timelineData.contacts || []
                });
            }
        } catch (error) {
            console.error('İstatistikler yüklenemedi:', error);
        } finally {
            setLoading(false);
        }
    };

    const currentDate = new Date().toLocaleDateString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">İstatistikler</h1>
                    <p className="text-gray-600 mt-1">
                        Sistem genelinde detaylı istatistikleri görüntüleyin
                    </p>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm">{currentDate}</span>
                </div>
            </div>

            {/* Top Statistics Cards */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalBlogs || 0}</p>
                            <p className="text-sm font-medium text-gray-700 mb-1">Toplam Blog</p>
                            <p className="text-xs text-gray-500">Tüm zamanlar</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.publishedBlogs || 0}</p>
                            <p className="text-sm font-medium text-gray-700 mb-1">Yayınlanan Blog</p>
                            <p className="text-xs text-gray-500">Aktif içerikler</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalUsers || 0}</p>
                            <p className="text-sm font-medium text-gray-700 mb-1">Toplam Kullanıcı</p>
                            <p className="text-xs text-gray-500">Aktif kullanıcılar</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.recentBlogs || 0}</p>
                            <p className="text-sm font-medium text-gray-700 mb-1">Son 7 Gün</p>
                            <p className="text-xs text-gray-500">Yeni bloglar</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content - Two Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* En Popüler Bloglar */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">En Popüler Bloglar</h2>
                    <div className="space-y-4">
                        {popularBlogs.slice(0, 5).map((blog, index) => (
                            <div key={blog.blogId} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                {/* Rank Number */}
                                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                                    {index + 1}
                                </div>
                                
                                {/* Blog Info */}
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-gray-900 truncate mb-1">
                                        {blog.title}
                                    </h4>
                                    <p className="text-xs text-gray-500 truncate">
                                        {blog.slug}
                                    </p>
                                </div>

                                {/* View Count */}
                                <div className="flex-shrink-0 text-right">
                                    <p className="text-lg font-bold text-blue-600">
                                        {blog.viewCount || 0}
                                    </p>
                                    <p className="text-xs text-gray-500">görüntüleme</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Son 30 Gün Aktiviteleri */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Son 30 Gün Aktiviteleri</h2>
                    
                    {/* Blog Oluşturmaları */}
                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            Blog Oluşturmaları
                        </h3>
                        <div className="space-y-2">
                            {timeline.blogs.slice(0, 5).map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors">
                                    <span className="text-sm text-gray-600">{item.date}</span>
                                    <span className="text-sm font-medium text-blue-600">{item.count} blog</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* İletişim Talepleri */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                            İletişim Talepleri
                        </h3>
                        <div className="space-y-2">
                            {timeline.contacts.slice(0, 5).map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors">
                                    <span className="text-sm text-gray-600">{item.date}</span>
                                    <span className="text-sm font-medium text-orange-600">{item.count} mesaj</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Statistics Cards */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.draftBlogs || 0}</p>
                            <p className="text-sm font-medium text-gray-700">Taslak Blog</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalCategories || 0}</p>
                            <p className="text-sm font-medium text-gray-700">Kategoriler</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalContacts || 0}</p>
                            <p className="text-sm font-medium text-gray-700">İletişim Mesajları</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StatisticsPage;
