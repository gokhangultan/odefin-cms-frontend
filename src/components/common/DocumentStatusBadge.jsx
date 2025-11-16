import React from 'react';
import { useTranslation } from 'react-i18next';

const DocumentStatusBadge = ({ status, width, height }) => {
    const { t } = useTranslation();

    const STATUS_MAP = {
        4: { label: "Evrak Bekliyor", bg: '#FFF8DD', color: '#DFA000', border: '1.5px solid #fdeab1' },
        5: { label: "Evrak Onaylandı", bg: '#EAFFF1', color: '#17C653', border: '1.5px solid #c0f4d1' },
        6: { label: "Evrak Reddedildi", bg: '#FEE4E2', color: '#D92D20', border: '1.5px solid #FDA29B' },
        7: { label: "Eklenmedi", bg: '#E4E6EF', color: '#6B7280', border: '1.5px solid #E4E6EF' },
    };

    const info = STATUS_MAP[status] || { label: status, bg: '#E4E6EF', color: '#6B7280', border: '1.5px solid #E4E6EF' };
    return (
        <span
            style={{
                padding: '2px 8px',
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 600,
                background: info.bg,
                color: info.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: width || 70,
                minHeight: height || undefined,
                height: height || undefined,
                textAlign: 'center',
                border: info.border,
            }}
        >
            {info.label}
        </span>
    );
};

export default DocumentStatusBadge; 