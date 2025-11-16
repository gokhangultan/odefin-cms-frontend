import { useTranslation } from 'react-i18next';
import { FiAlertTriangle } from 'react-icons/fi';

const ConfirmationModal = ({
    open,
    onClose,
    onConfirm,
    title,
    message,
    confirmButtonText,
    cancelButtonText,
    loading = false
}) => {
    const { t } = useTranslation();

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col relative">
                <div className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                        <FiAlertTriangle className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {title || t('common.confirmation.title')}
                    </h3>
                    <p className="text-sm text-gray-500">
                        {message || t('common.confirmation.message')}
                    </p>
                </div>
                <div className="flex items-center justify-center gap-3 px-6 py-4 bg-gray-50 rounded-b-2xl">
                    <button
                        onClick={onClose}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-100 transition"
                    >
                        {cancelButtonText || t('common.cancel')}
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="w-full px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? t('common.loading') : (confirmButtonText || t('common.confirm'))}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal; 