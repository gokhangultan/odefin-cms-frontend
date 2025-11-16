import React from 'react';

const MobileCardView = ({ data, columns, onActionClick }) => {
    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-8 px-4">
                <div className="bg-gray-50 rounded-full p-3 mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                </div>
                <div className="text-center">
                    <h3 className="text-base font-medium text-gray-900 mb-1">Veri Bulunamadı</h3>
                    <p className="text-xs text-gray-500">Aradığınız kriterlere uygun kayıt bulunamamıştır.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-3 p-4">
            {data.map((row, index) => (
                <div key={index} className="bg-white rounded-lg border border-border p-4 shadow-sm">
                    <div className="space-y-3">
                        {columns.map((column, colIndex) => {
                            // Action column'u en sona koy
                            if (column.className && column.className.includes('dt-view-col')) {
                                return null;
                            }

                            const value = row[column.data];
                            let displayValue = value;

                            // Render fonksiyonu varsa kullan
                            if (column.render && typeof column.render === 'function') {
                                displayValue = column.render(value, 'display', row);
                            }

                            return (
                                <div key={colIndex} className="flex justify-between items-start">
                                    <span className="text-xs font-medium text-text-secondary flex-shrink-0 mr-2">
                                        {column.title}:
                                    </span>
                                    <div className="text-right flex-1 min-w-0">
                                        {column.render && typeof column.render === 'function' ? (
                                            <div
                                                dangerouslySetInnerHTML={{ __html: displayValue }}
                                                className="text-sm text-text"
                                            />
                                        ) : (
                                            <span className="text-sm text-text break-words">
                                                {displayValue}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {/* Action Button */}
                        {columns.find(col => col.className && col.className.includes('dt-view-col')) && (
                            <div className="flex justify-end pt-2 border-t border-border">
                                <button
                                    onClick={() => onActionClick && onActionClick(row.id)}
                                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-text-secondary hover:text-brand transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Detayları Görüntüle
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MobileCardView;
