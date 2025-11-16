import React from 'react';

const StatCard = ({
    iconSrc,
    title,
    value,
    subtitle,
    className = ""
}) => {
    return (
        <div className={`bg-bg-surface rounded-lg border border-border p-6 ${className}`}>
            <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center">
                    <img
                        src={iconSrc}
                        alt={title}
                        className="w-6 h-6"
                    />
                </div>
                <span className="text-2xl font-bold text-text">{value}</span>
            </div>
            <h3 className="text-sm font-medium text-text-secondary mb-1">{title}</h3>
            <p className="text-xs text-text-secondary">{subtitle}</p>
        </div>
    );
};

export default StatCard;
