import { useNavigate } from 'react-router-dom';
import LeftArrowIcon from '../../assets/icons/left_arrow.svg';
import { useTranslation } from 'react-i18next';

const BackButton = ({ to }) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleBack = () => {
        if (to) {
            navigate(to);
        } else {
            navigate(-1);
        }
    }

    return (
        <div onClick={handleBack} className="bg-bg-white rounded border border-1 border-lightBorder flex justify-center items-center gap-1 p-2 w-28 h-10 cursor-pointer">
            <img src={LeftArrowIcon} alt="left_arrow" className="w-4 h-4" />
            <button className='text-sm' onClick={handleBack}>{t('identity.backButton')}</button>
        </div>
    )
}

export default BackButton;