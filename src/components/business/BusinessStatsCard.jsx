import React from 'react';
import ProgressBar from '../common/ProgessBar';

const BusinessStatsCard = ({
    title = "Toplam İşletme Sayısı",
    totalCount = 654,
    activeCount = 520,
    inactiveCount = 134,
    activeColor = "#8B4513",
    inactiveColor = "#FF8C00"
}) => {
    // Yüzdeleri hesapla
    const activePercentage = totalCount > 0 ? (activeCount / totalCount) * 100 : 0;
    const inactivePercentage = totalCount > 0 ? (inactiveCount / totalCount) * 100 : 0;

    return (
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-border">
            {/* Başlık */}
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-text mb-2 sm:mb-3">{title}</h3>

            {/* Toplam sayı */}
            <div className="text-2xl sm:text-3xl font-bold text-text mb-3 sm:mb-4">{totalCount.toLocaleString()}</div>

            {/* Progress bar */}
            <div className="mb-4">
                <div className="flex w-full h-3 rounded-full overflow-hidden">
                    {/* Aktif işletmeler */}
                    <div
                        className="h-full transition-all duration-500"
                        style={{
                            width: `${activePercentage}%`,
                            backgroundColor: activeColor
                        }}
                    />
                    {/* Pasif işletmeler */}
                    <div
                        className="h-full transition-all duration-500"
                        style={{
                            width: `${inactivePercentage}%`,
                            backgroundColor: inactiveColor
                        }}
                    />
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                    <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: activeColor }}
                    />
                    <span className="text-text-secondary">Aktif İşletme</span>
                </div>
                <div className="flex items-center gap-2">
                    <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: inactiveColor }}
                    />
                    <span className="text-text-secondary">Pasif İşletme</span>
                </div>
            </div>
        </div>
    );
};

export default BusinessStatsCard;
