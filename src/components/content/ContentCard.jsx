import React from 'react';
import StatusBadge from '../common/StatusBadge';

const ContentCard = ({
    blogId,
    title,
    image,
    viewCount = 0,
    createdAt,
    publicationStatus,
    categoriesIdRelation,
    slug,
    onClick,
    className = ""
}) => {
    // Tarihi formatla
    const formatDate = (dateString) => {
        if (!dateString) return 'Tarih belirtilmemiş';

        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    // Görüntülenme sayısını formatla
    const formatViewCount = (count) => {
        if (!count) return '0';
        if (count >= 1000000) {
            return (count / 1000000).toFixed(1) + 'M';
        }
        if (count >= 1000) {
            return (count / 1000).toFixed(1) + 'K';
        }
        return count.toString();
    };

    // Publication status için renk mapping'i
    const getPublicationStatusStyle = (status) => {
        switch (status) {
            case 1: // Taslak
                return 'bg-amber-50 text-amber-700 border-amber-200';
            case 2: // Yayınla
                return 'bg-green-50 text-green-700 border-green-200';
            case 3: // Planla
                return 'bg-blue-50 text-blue-700 border-blue-200';
            default:
                return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    const getPublicationStatusText = (status) => {
        switch (status) {
            case 1:
                return 'Taslak';
            case 2:
                return 'Yayınla';
            case 3:
                return 'Planla';
            default:
                return 'Bilinmiyor';
        }
    };

    // Status dot renkleri
    const getStatusDotColor = (status) => {
        switch (status) {
            case 1: // Taslak
                return 'bg-amber-500';
            case 2: // Yayınla
                return 'bg-green-500';
            case 3: // Planla
                return 'bg-blue-500';
            default:
                return 'bg-gray-500';
        }
    };

    return (
        <div
            className={`bg-bg-surface rounded-lg border border-border overflow-hidden hover:shadow-lg hover:border-brand/30 transition-all duration-300 cursor-pointer group ${className}`}
            onClick={() => onClick && onClick(blogId, slug)}
        >
            {/* Resim - 16:9 format */}
            <div className="relative aspect-video overflow-hidden">
                {image ? (
                    <>
                        <img
                            src={image?.startsWith('http') ? image : `https://cdn.odefin.com/${String(image).replace(/^\/+/, '')}`}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Siyah tint overlay */}
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                    </>
                ) : (
                    <div className="w-full h-full bg-bg-surface-secondary flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-text-secondary">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                        </svg>
                    </div>
                )}

                {/* Üst köşe status badge'i */}
                <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm backdrop-blur-sm ${getPublicationStatusStyle(publicationStatus)}`}>
                        <div className={`w-2 h-2 rounded-full mr-2 ${getStatusDotColor(publicationStatus)}`}></div>
                        {getPublicationStatusText(publicationStatus)}
                    </span>
                </div>

                {/* Hover'da göz ikonu */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-black/70 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-white">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* İçerik */}
            <div className="p-4">
                {/* Başlık - 2 satır, sığmazsa ... */}
                <h3 className="text-lg font-semibold text-text mb-2 h-12 flex items-start group-hover:text-brand transition-colors overflow-hidden">
                    <span className="line-clamp-2 leading-6">
                        {title || 'Başlık belirtilmemiş'}
                    </span>
                </h3>

                {/* Alt bilgiler */}
                <div className="space-y-2">
                    {/* Kategori */}
                    <div className="flex items-center">
                        {categoriesIdRelation?.categoryName && (
                            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-brand/10 text-brand rounded-full text-xs font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                                </svg>
                                <span>{categoriesIdRelation.categoryName}</span>
                            </div>
                        )}
                    </div>

                    {/* Tarih ve Görüntülenme */}
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-text-secondary">
                            <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3 text-blue-600">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                            </div>
                            <span className="font-medium">{formatDate(createdAt)}</span>
                        </div>

                        <div className="flex items-center gap-2 text-text-secondary">
                            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3 text-green-600">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <span className="font-medium">{formatViewCount(viewCount)} görüntülenme</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContentCard;
