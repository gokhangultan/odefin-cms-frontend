import React from 'react';

const AddBusinessCard = ({ onAddBusiness }) => {
    return (
        <div
            className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-border border-dashed border-2 hover:border-brand/50 transition-all duration-300 cursor-pointer group"
            onClick={onAddBusiness}
        >
            <div className="text-center">
                {/* İkon */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-brand/10 rounded-full flex items-center justify-center group-hover:bg-brand/20 transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 sm:w-8 sm:h-8 text-brand group-hover:text-brand/80">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                </div>

                {/* Başlık */}
                <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-text mb-2 group-hover:text-brand transition-colors duration-300">
                    Yeni İşletme Ekle
                </h3>

                {/* Açıklama */}
                <p className="text-text-secondary text-xs sm:text-sm mb-3 sm:mb-4 group-hover:text-text transition-colors duration-300">
                    Sisteme yeni bir işletme kaydı ekleyin
                </p>

                {/* Buton */}
                <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-brand/10 text-brand rounded-lg text-xs sm:text-sm font-medium group-hover:bg-brand group-hover:text-white transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    İşletme Ekle
                </div>
            </div>
        </div>
    );
};

export default AddBusinessCard;
