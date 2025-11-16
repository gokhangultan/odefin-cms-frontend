import React from 'react';

// Status mapping'leri
const statusMappings = {
    business: {
        1: { text: "Aktif", class: "bg-green-50 text-green-700 border-green-200" },
        2: { text: "Pasif", class: "bg-red-50 text-red-700 border-red-200" },
        3: { text: "Beklemede", class: "bg-amber-50 text-amber-700 border-amber-200" }
    },
    user: {
        1: { text: "Aktif", class: "bg-green-50 text-green-700 border-green-200" },
        2: { text: "Pasif", class: "bg-red-50 text-red-700 border-red-200" },
        3: { text: "Beklemede", class: "bg-amber-50 text-amber-700 border-amber-200" }
    },
    reservation: {
        1: { text: "Onaylandı", class: "bg-green-50 text-green-700 border-green-200" },
        2: { text: "Beklemede", class: "bg-amber-50 text-amber-700 border-amber-200" },
        3: { text: "İptal Edildi", class: "bg-red-50 text-red-700 border-red-200" },
        4: { text: "Tamamlandı", class: "bg-blue-50 text-blue-700 border-blue-200" }
    }
};

// Status bilgisini al
const getStatusInfo = (status, type = 'business') => {
    return statusMappings[type]?.[status] || {
        text: "Bilinmiyor",
        class: "bg-gray-50 text-gray-700 border-gray-200"
    };
};

// React Component
const StatusBadge = ({ status, type = 'business' }) => {
    const statusInfo = getStatusInfo(status, type);

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium border ${statusInfo.class}`}>
            {statusInfo.text}
        </span>
    );
};

// HTML string döndüren utility fonksiyon (DataTable için)
export const getStatusBadgeHTML = (status, type = 'business') => {
    const statusInfo = getStatusInfo(status, type);
    return `<span class="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium border ${statusInfo.class}">${statusInfo.text}</span>`;
};

export default StatusBadge;