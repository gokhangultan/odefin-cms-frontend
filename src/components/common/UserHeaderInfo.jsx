import KYBIcon from '../../assets/icons/kyb.svg';
import KYCIcon from '../../assets/icons/kyc.svg';
import StatusBadge from './StatusBadge';
import BackgroundImage from '../../assets/icons/component_effect.svg';
import { useTranslation } from 'react-i18next';
import EditIcon from '../../assets/icons/edit.svg';
import React from 'react';

const UserHeaderInfo = ({ userName, userSurname, countryName, cityName, userId, createdDate, status, onStatusUpdate }) => {
    const { t } = useTranslation();

    return (
        <div
            className="flex flex-col md:flex-row w-full justify-between bg-bg-white rounded-[14px] p-3 md:p-4 mt-4 border border-lightBorder shadow-sm gap-4 md:gap-0"
            style={{
                backgroundImage: `url(${BackgroundImage})`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right top',
            }}
        >
            <div className='flex flex-col md:flex-row items-start md:items-center w-full gap-3 md:gap-10'>
                <div className='flex items-center gap-3'>
                    <div className='w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-400 text-base border border-lightBorder'>
                        {userName.charAt(0)} {userSurname.charAt(0)}
                    </div>
                    <div className='flex flex-col'>
                        <span className='text-text-main text-base md:text-lg font-semibold'>{userName} {userSurname}</span>
                        <span className='text-text-light text-xs md:text-sm'>{countryName}, {cityName}</span>
                    </div>
                </div>
                <div className='flex items-center gap-2 md:ml-10'>
                    <div className='flex flex-col'>
                        <span className='text-text-main text-base md:text-lg font-semibold'>{userId}</span>
                        <span className='text-text-light text-xs md:text-sm'>Kayıt Tarihi: {createdDate}</span>
                    </div>
                </div>
            </div>
            <div className="flex justify-end items-center mt-4 md:mt-0 gap-4">
                <StatusBadge status={status == 1 ? 12 : status == 2 ? 13 : status} width={96} height={36} />
                <div className='flex items-center gap-2'>
                    <button className='bg-white text-text-light px-4 py-2 rounded-md flex items-center gap-2 border border-lightBorder hover:bg-lightBorder w-48 justify-center' onClick={onStatusUpdate}>
                        <img src={EditIcon} alt="edit" className='w-4 h-4' />
                        <span className='text-sm'>Durumu Güncelle</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UserHeaderInfo;