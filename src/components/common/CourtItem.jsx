import React from 'react';
import outdoorIcon from '../../assets/icons/outdoor.svg';
import indoorIcon from '../../assets/icons/indoor.svg';
import EditIcon from '../../assets/icons/edit.svg';

const CourtItem = ({ court, index, onClick }) => {
    return (
        <div
            className="bg-white rounded-[12px] border border-border-secondary py-3 px-4 flex justify-between items-center cursor-pointer hover:border-brand/30 transition-colors"
            onClick={onClick}
        >
            {/* Left Side */}
            <div className='flex flex-col gap-1'>
                <span className="text-text-main text-base font-semibold">{court.courtName || `Saha ${index + 1}`}</span>
                <span className="text-text-secondary text-sm">{court.floorTypeName || 'Yüzey bilgisi yok'}</span>
            </div>
            {/* Right Side */}
            <div className='flex items-center gap-4'>
                <div className='flex flex-col gap-1'>
                    <div className='flex items-center gap-1'>
                        <img className='w-5 h-5' src={court.venueType === 1 ? indoorIcon : outdoorIcon} alt="" />
                        <span className='text-text text-sm'>{court.venueTypeName}</span>
                    </div>
                    <span className='text-sm text-text-secondary'>60dk / {court.price}₺</span>
                </div>
                <div className=''>
                    <span className={`px-4 py-2 rounded-full text-xs font-medium ${court.status === 1
                        ? 'bg-bg-surface-success text-text-success'
                        : 'bg-bg-surface-tertiary text-text'
                        }`}>
                        {court.status === 1 ? 'Aktif' : 'Pasif'}
                    </span>
                </div>
                <img src={EditIcon} alt="edit" className='w-4 h-4' />
            </div>
        </div>
    );
};

export default CourtItem;
