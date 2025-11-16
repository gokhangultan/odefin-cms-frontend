import React from 'react';
import containerBg from '../../assets/icons/container-background.svg';

export default function StatBox({ icon, title, value, rightText = null, width, height }) {
    console.log("StatBox value:", value, "type:", typeof value);

    // Icon'u render etmek için yardımcı fonksiyon
    const renderIcon = () => {
        if (typeof icon === 'string') {
            return <img src={icon} className="h-10 w-10" alt="" />;
        } else if (React.isValidElement(icon)) {
            return React.cloneElement(icon, { className: "h-10 w-10" });
        }
        return null;
    };

    // Ekran genişliğine göre background ayarları
    const [bgStyle, setBgStyle] = React.useState({
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundImage: `url(${containerBg})`,
    });
    const [mobile, setMobile] = React.useState(false);
    React.useEffect(() => {
        function handleResize() {
            if (window.innerWidth < 640) {
                setBgStyle({});
                setMobile(true);
            } else {
                setBgStyle({
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundImage: `url(${containerBg})`,
                });
                setMobile(false);
            }
        }
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const containerClasses = `flex ${mobile ? 'flex-row' : 'flex-col'} justify-start items-center bg-white rounded-[14px] ${mobile ? 'p-4 h-[90px]' : 'p-4'} shadow-sm border border-light-border ${width || 'w-full sm:w-[210px]'} ${height || (!mobile ? 'h-auto sm:h-[200px]' : '')}`;

    return (
        <div
            className={containerClasses}
            style={bgStyle}
        >
            {/* Mobilde: ikon ve value/title ortada */}
            {mobile ? (
                <div className="flex flex-row justify-center items-center gap-4 w-full">
                    <div className="flex-shrink-0 flex items-center justify-center">{renderIcon()}</div>
                    <div className="flex flex-col items-center justify-center gap-1">
                        <span className="text-lg font-semibold">{value ?? '-'}</span>
                        <span className="text-xs text-gray-500">{title}</span>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center sm:items-start justify-center gap-2 sm:gap-6 w-full text-center sm:text-left">
                    <div className="flex items-center gap-2">
                        {renderIcon()}
                        {rightText && (
                            <p className="text-base text-text-main font-bold flex-1 truncate max-w-[120px] sm:max-w-[160px]">
                                {rightText}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col justify-center items-center sm:items-start gap-1 sm:gap-2 w-full pl-2">
                        <p className="text-lg sm:text-xl font-semibold w-full">{value ?? '-'}</p>
                        <p className="text-xs sm:text-sm text-gray-500 w-full">{title}</p>
                    </div>
                </div>
            )}
        </div>
    );
} 