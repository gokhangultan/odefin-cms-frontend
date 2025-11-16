import { useTranslation } from 'react-i18next';
import { FiClock, FiArrowRight } from 'react-icons/fi';

const CommingSoon = ({ className = '' }) => {
    const { t } = useTranslation();

    return (
        <div className={`relative flex flex-col items-center justify-center p-8 lg:p-12 bg-white rounded-2xl border border-lightBorder overflow-hidden ${className}`}>
            {/* Arka plan deseni */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/20" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
            </div>

            {/* Animasyonlu saat ikonu */}
            <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-6 lg:mb-8 group">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-[spin_8s_linear_infinite]" />
                <div className="absolute inset-2 rounded-full border-2 border-primary/10 animate-[spin_6s_linear_infinite_reverse]" />
                <FiClock className="w-12 h-12 lg:w-16 lg:h-16 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>

            {/* Başlık ve açıklama */}
            <div className="relative text-center mb-6 lg:mb-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-text-main mb-3 lg:mb-4 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                    {t('common.comingSoon.title')}
                </h3>
                <p className="text-sm lg:text-base text-text-light max-w-md">
                    {t('common.comingSoon.description')}
                </p>
            </div>

            {/* Animasyonlu çizgi */}
            <div className="relative w-full max-w-[280px] lg:max-w-[400px] h-1.5 mb-6 lg:mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary to-primary/20 rounded-full" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-[shimmer_2s_infinite] rounded-full" />
            </div>

            {/* Alt mesaj */}
            <div className="relative flex items-center gap-2 text-sm lg:text-base text-text-light group cursor-pointer">
                <span>{t('common.comingSoon.message')}</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </div>

            {/* Dekoratif elementler */}
            <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-primary/5 animate-pulse" />
            <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-primary/5 animate-pulse delay-300" />
        </div>
    );
};

export default CommingSoon;
