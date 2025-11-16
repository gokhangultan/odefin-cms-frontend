import React, { useState, useEffect } from 'react';
import StatCard from '../../components/common/StatCard';
import contentIcon from '../../assets/icons/content.svg';
import { useNavigate } from 'react-router-dom';
import { EmptyContent } from '../../components/content/EmptyContent';
import ContentCard from '../../components/content/ContentCard';
import AuthService from '../../services/AuthService';

const ContentPage = () => {
    const navigate = useNavigate();

    // State'ler
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
    const [searchText, setSearchText] = useState('');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
    });
    const [error, setError] = useState(null);
    const [stats, setStats] = useState({
        totalBlogs: 0,
        publishedBlogs: 0,
        draftBlogs: 0
    });
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState('DESC');

    // İstatistikleri çek
    const fetchStats = async () => {
        try {
            const response = await AuthService.getStatisticsOverview?.();
            if (response && response.overview) {
                setStats({
                    totalBlogs: response.overview.totalBlogs || 0,
                    publishedBlogs: response.overview.publishedBlogs || 0,
                    draftBlogs: response.overview.draftBlogs || 0
                });
            }
        } catch (error) {
            console.error('İstatistikler alınamadı:', error);
        }
    };

    // Blog listesini çek
    const fetchBlogs = async (page = 1, limit = 20, search = '', sort = sortBy, order = sortOrder) => {
        try {
            setLoading(true);
            setError(null);
            const response = await AuthService.getBlogList({
                page,
                limit,
                search,
                sortBy: sort,
                sortOrder: order
            });

            console.log('Blog listesi response:', response);

            if (response.data) {
                setBlogs(response.data);
                setPagination(response.pagination);
            }
        } catch (err) {
            console.error('Blog listesi alınamadı:', err);
            setError('Blog listesi yüklenemedi');
        } finally {
            setLoading(false);
        }
    };

    // Component mount olduğunda verileri çek
    useEffect(() => {
        fetchBlogs();
        fetchStats();
    }, []);

    // Search debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchText !== undefined) {
                fetchBlogs(1, pagination.limit, searchText, sortBy, sortOrder);
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [searchText]);

    // Sort değiştiğinde yeniden fetch
    useEffect(() => {
        fetchBlogs(pagination.page, pagination.limit, searchText, sortBy, sortOrder);
    }, [sortBy, sortOrder]);

    const handleContentClick = (blogId, slug) => {
        console.log('İçerik tıklandı:', blogId, slug);
        // Detay sayfasına yönlendir
        navigate(`/content/detail/${blogId}`);
    };

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text mb-2">Blog Yönetimi</h1>
                <p className="text-text-secondary">Bloglarınızı yönetin, yeni bloglar oluşturun, blogları düzenleyin, blogları silin.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                {/* İstatistik Kartları */}
                <StatCard
                    iconSrc={contentIcon}
                    title="Toplam Blog Sayısı"
                    value={stats.totalBlogs.toString()}
                    subtitle={`Toplam ${stats.totalBlogs} blog`}
                />

                <StatCard
                    iconSrc={contentIcon}
                    title="Yayınlanan Blog"
                    value={stats.publishedBlogs.toString()}
                    subtitle={`${stats.publishedBlogs} yayınlanan blog`}
                />

                <StatCard
                    iconSrc={contentIcon}
                    title="Taslak Blog"
                    value={stats.draftBlogs.toString()}
                    subtitle={`${stats.draftBlogs} taslak blog`}
                />
            </div>

            {/* Ana İçerik Alanı */}
            <div className="bg-bg-surface rounded-lg border border-border">
                <div className="p-6 border-b border-border">
                    <div className="flex items-center justify-between mb-4">
                        {/* Sol taraf - View Toggle */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded-md transition-colors ${
                                    viewMode === 'grid' 
                                        ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                                        : 'bg-white text-gray-400 border border-gray-200 hover:bg-gray-50'
                                }`}
                                title="Grid Görünümü"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                            </button>
                            <button
                                onClick={() => setViewMode('table')}
                                className={`p-2 rounded-md transition-colors ${
                                    viewMode === 'table' 
                                        ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                                        : 'bg-white text-gray-400 border border-gray-200 hover:bg-gray-50'
                                }`}
                                title="Tablo Görünümü"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>

                        {/* Sağ taraf - Yeni İçerik Ekle */}
                        <button 
                            className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand/90 transition-colors" 
                            onClick={() => navigate('/content/new')}
                        >
                            Yeni İçerik Ekle
                        </button>
                    </div>

                    {/* Search Bar ve Sıralama */}
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Search */}
                            <div className="relative md:col-span-2">
                                <input
                                    type="text"
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    placeholder="Ara..."
                                    className="w-full px-4 py-2 pl-10 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                {searchText && (
                                    <button
                                        onClick={() => setSearchText('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                )}
                            </div>

                            {/* Sort - Sadece Table'da göster */}
                            {viewMode === 'table' && (
                                <div className="flex gap-2">
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    >
                                        <option value="createdAt">Oluşturma Tarihi</option>
                                        <option value="updatedAt">Güncelleme Tarihi</option>
                                        <option value="title">Başlık</option>
                                        <option value="slug">Slug</option>
                                    </select>
                                    <button
                                        onClick={() => setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC')}
                                        className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                        title={sortOrder === 'ASC' ? 'Artan Sıralama' : 'Azalan Sıralama'}
                                    >
                                        <svg className={`w-5 h-5 text-gray-600 transition-transform ${sortOrder === 'ASC' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Aktif Filtre Göstergesi */}
                        {searchText && (
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">Aktif filtre:</span>
                                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <span>"{searchText}"</span>
                                    <button
                                        onClick={() => setSearchText('')}
                                        className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"
                                    >
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                <span className="text-sm text-gray-500">({blogs.length} sonuç)</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-6">
                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="flex items-center gap-3">
                                <svg className="animate-spin w-6 h-6 text-brand" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span className="text-text-secondary">Bloglar yükleniyor...</span>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="text-center py-12">
                            <div className="text-text-critical mb-4">{error}</div>
                            <button
                                onClick={() => fetchBlogs()}
                                className="px-4 py-2 bg-brand text-white rounded-lg hover:bg-brand/90 transition-colors"
                            >
                                Tekrar Dene
                            </button>
                        </div>
                    ) : blogs.length > 0 ? (
                        <>
                            {viewMode === 'grid' ? (
                                /* Grid View */
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {blogs.map((blog) => (
                                        <ContentCard
                                            key={blog.blogId}
                                            blogId={blog.blogId}
                                            title={blog.title}
                                            image={blog.image}
                                            viewCount={0}
                                            createdAt={blog.createdAt}
                                            publicationStatus={blog.publicationStatus}
                                            categoriesIdRelation={blog.categoriesIdRelation}
                                            slug={blog.slug}
                                            onClick={handleContentClick}
                                        />
                                    ))}
                                </div>
                            ) : (
                                /* Table View */
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Başlık</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {blogs.map((blog) => (
                                                <tr key={blog.blogId} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-4 py-4">
                                                        <div className="font-medium text-gray-900 max-w-[200px] truncate" title={blog.title}>
                                                            {blog.title}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="text-gray-600 text-sm max-w-[150px] truncate" title={blog.slug}>
                                                            {blog.slug}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="text-gray-600 text-sm">
                                                            {blog.categoryName || '—'}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                                            blog.publicationStatus === 2 
                                                                ? 'bg-green-100 text-green-800' 
                                                                : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                            {blog.publicationStatus === 2 ? 'Aktif' : 'Taslak'}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-4 text-gray-600 text-sm">
                                                        {new Date(blog.createdAt).toLocaleDateString('tr-TR')}
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <button
                                                            onClick={() => handleContentClick(blog.blogId, blog.slug)}
                                                            className="text-blue-600 hover:text-blue-800 transition-colors"
                                                            title="Görüntüle"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                            </svg>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {/* Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
                                    {/* Sol taraf - Sayfa bilgisi */}
                                    <div className="text-sm text-gray-600">
                                        <span className="font-medium">{pagination.total}</span> blog içinden{' '}
                                        <span className="font-medium">
                                            {((pagination.page - 1) * pagination.limit) + 1}
                                        </span>
                                        {' '}-{' '}
                                        <span className="font-medium">
                                            {Math.min(pagination.page * pagination.limit, pagination.total)}
                                        </span>
                                        {' '}arası gösteriliyor
                                    </div>

                                    {/* Sağ taraf - Pagination butonları */}
                                    <div className="flex items-center gap-2">
                                        {/* İlk Sayfa */}
                                        <button
                                            onClick={() => fetchBlogs(1, pagination.limit, searchText, sortBy, sortOrder)}
                                            disabled={pagination.page === 1}
                                            className="h-8 px-2 text-sm border rounded-md border-gray-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 hover:bg-gray-50"
                                            title="İlk Sayfa"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                                            </svg>
                                        </button>

                                        {/* Önceki Sayfa */}
                                        <button
                                            onClick={() => fetchBlogs(pagination.page - 1, pagination.limit, searchText, sortBy, sortOrder)}
                                            disabled={!pagination.hasPrev}
                                            className="h-8 px-2 text-sm border rounded-md border-gray-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 hover:bg-gray-50"
                                            title="Önceki Sayfa"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                            </svg>
                                        </button>

                                        {/* Sayfa Numaraları */}
                                        {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
                                            const pageNum = i + 1;
                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => fetchBlogs(pageNum, pagination.limit, searchText, sortBy, sortOrder)}
                                                    className={`h-8 min-w-[32px] px-2 text-sm border rounded-md transition-colors ${
                                                        pagination.page === pageNum
                                                            ? 'bg-blue-50 border-blue-200 text-blue-600 font-medium'
                                                            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                                    }`}
                                                >
                                                    {pageNum}
                                                </button>
                                            );
                                        })}

                                        {/* Sonraki Sayfa */}
                                        <button
                                            onClick={() => fetchBlogs(pagination.page + 1, pagination.limit, searchText, sortBy, sortOrder)}
                                            disabled={!pagination.hasNext}
                                            className="h-8 px-2 text-sm border rounded-md border-gray-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 hover:bg-gray-50"
                                            title="Sonraki Sayfa"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>

                                        {/* Son Sayfa */}
                                        <button
                                            onClick={() => fetchBlogs(pagination.totalPages, pagination.limit, searchText, sortBy, sortOrder)}
                                            disabled={pagination.page === pagination.totalPages}
                                            className="h-8 px-2 text-sm border rounded-md border-gray-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 hover:bg-gray-50"
                                            title="Son Sayfa"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <EmptyContent />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContentPage;
