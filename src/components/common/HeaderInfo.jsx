import KYBIcon from '../../assets/icons/kyb.svg';
import KYCIcon from '../../assets/icons/kyc.svg';
import StatusBadge from './StatusBadge';
import BackgroundImage from '../../assets/icons/component_effect.svg';
import { useTranslation } from 'react-i18next';
import EditIcon from '../../assets/icons/edit.svg';
import StatusUpdateModal from './StatusUpdateModal';
import React from 'react';

const HeaderInfo = ({ companyLogo, companyName, provinceName, districtName, companyId, foundationDate, status, onStatusUpdate }) => {
    const { t } = useTranslation();
    const [modalOpen, setModalOpen] = React.useState(false);

    const handleOpenModal = () => setModalOpen(true);
    const handleCloseModal = () => setModalOpen(false);
    const handleSaveStatus = (newStatus) => {
        if (onStatusUpdate) onStatusUpdate(newStatus);
        setModalOpen(false);
    };

    return (
        <>
            <div
                className="flex flex-col md:flex-row w-full justify-between bg-bg-white rounded-[14px] p-3 md:p-4 mt-4 border border-lightBorder shadow-sm gap-4 md:gap-0"
                style={{
                    backgroundImage: `url(${BackgroundImage})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right top',
                }}
            >
                <div className='flex flex-col md:flex-row items-start md:items-center w-full gap-3 md:gap-10'>
                    <div className='flex items-center gap-2'>
                        <img src={companyLogo} alt="companylogo" className='w-8 h-8 md:w-10 md:h-10 object-contain border border-lightBorder rounded-full p-1' />
                        <div className='flex flex-col'>
                            <span className='text-text-main text-base md:text-lg font-semibold'>{companyName}</span>
                            <span className='text-text-light text-xs md:text-sm'>{provinceName}, {districtName}</span>
                        </div>
                    </div>
                    <div className='flex items-center gap-2 md:ml-10'>
                        <div className='flex flex-col'>
                            <span className='text-text-main text-base md:text-lg font-semibold'>{companyId}</span>
                            <span className='text-text-light text-xs md:text-sm'>Kuruluş Tarihi: {foundationDate}</span>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end items-center mt-4 md:mt-0 gap-4">
                    <StatusBadge status={status} width={96} height={36} />
                    <div className='flex items-center gap-2'>
                        <button className='bg-white text-text-light px-4 py-2 rounded-md flex items-center gap-2 border border-lightBorder hover:bg-lightBorder w-48 justify-center' onClick={handleOpenModal}>
                            <img src={EditIcon} alt="edit" className='w-4 h-4' />
                            <span className='text-sm'>Durumu Güncelle</span>
                        </button>
                    </div>
                </div>
            </div>
            <StatusUpdateModal
                open={modalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveStatus}
                companyName={companyName}
                foundationDate={foundationDate}
                status={status}
                companyLogo={companyLogo}
            />
        </>
    )
}

export default HeaderInfo;