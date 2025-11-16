import React from 'react';
import containerBg from '../../assets/icons/container-background.svg';

export default function StatBoxWide({ icon, clinicName, subtitle, commentCount, rating, leftSideText, rightSideText }) {
    // Icon'u render etmek için yardımcı fonksiyon
    const renderIcon = () => {
        if (typeof icon === 'string') {
            return <img src={icon} className="h-8 w-8" alt="" />;
        } else if (React.isValidElement(icon)) {
            return React.cloneElement(icon, { className: "h-8 w-8" });
        }
        return null;
    };

    // Ekran genişliğine göre backgroundSize ayarla
    const [bgSize, setBgSize] = React.useState('130px');
    React.useEffect(() => {
        function handleResize() {
            setBgSize(window.innerWidth < 640 ? '60px' : '130px');
        }
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="flex flex-col justify-between bg-white rounded-[14px] p-6 w-full sm:w-[370px] h-auto sm:h-[200px] shadow-sm border border-light-border">
            <div
                className="flex items-center gap-6 mb-6 rounded-[16px]"
                style={{
                    backgroundImage: `url(${containerBg})`,
                    backgroundSize: bgSize,
                    backgroundPosition: "center",
                }}
            >
                <div className="bg-white border border-gray-200 rounded-[8.5px] flex items-center justify-center h-[60px] w-[60px]">
                    {renderIcon()}
                </div>
                <div className='flex flex-col items-start justify-center'>
                    <span className='text-lg font-bold text-text-main'>{clinicName}</span>
                    <span className='text-base text-text-light'>{subtitle}</span>
                </div>
            </div>
            <div className="flex justify-between w-full mt-2">
                <div className="flex  items-start justify-center gap-12">
                    <div className="flex flex-col items-start justify-center">
                        <span className="text-lg font-bold text-text-main">{commentCount}</span>
                        <span className="text-base text-text-light">{leftSideText}</span>
                    </div>
                    <div className="flex flex-col items-start justify-center">
                        <span className="text-lg font-bold text-text-main">{rating}</span>
                        <span className="text-base text-text-light">{rightSideText}</span>
                    </div>
                </div>
            </div>
        </div>
    );
} 