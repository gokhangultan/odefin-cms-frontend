import { FiDownload, FiEye } from "react-icons/fi";
import { useCallback, useState } from "react";
import { useGlobal } from "../../hooks/useGlobal";
import Loading from "../common/Loading";
import { useTranslation } from "react-i18next";

const ImageViewer = ({ imagePath, width, height, title = "Kimlik Ön Yüz" }) => {
    const [isImageVisible, setIsImageVisible] = useState(false);
    const [imageData, setImageData] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const { getFile } = useGlobal();
    const { t } = useTranslation();

    const formatBase64 = (base64, mimeType) => {
        if (!base64) return '';
        return base64.startsWith('data:') ? base64 : `data:${mimeType};base64,${base64}`;
    };

    const handleView = async () => {
        try {
            setError(null);
            setIsLoading(true);
            const response = await getFile(imagePath);

            if (!response || !response.base64 || !response.mimeType) {
                throw new Error(t('identity.imageViewer.invalidFormat'));
            }

            setImageData({
                ...response,
                base64: formatBase64(response.base64, response.mimeType)
            });
            setIsImageVisible(true);
        } catch (error) {
            console.error('Görüntüleme hatası:', error);
            setError(error.message || t('identity.imageViewer.viewError'));
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = useCallback(async () => {
        try {
            setError(null);
            setIsLoading(true);
            if (!imageData) {
                const response = await getFile(imagePath);

                if (!response || !response.base64 || !response.mimeType) {
                    throw new Error(t('identity.imageViewer.invalidFormat'));
                }

                setImageData({
                    ...response,
                    base64: formatBase64(response.base64, response.mimeType)
                });
            }

            const link = document.createElement('a');
            link.href = imageData.base64;
            const filename = title.replace(/\s+/g, '_').toLowerCase() + '.' + imageData.mimeType.split('/')[1];
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('İndirme hatası:', error);
            setError(error.message || t('identity.imageViewer.downloadError'));
        } finally {
            setIsLoading(false);
        }
    }, [imagePath, title, imageData, getFile, t]);

    return (
        <div
            className="bg-white rounded-lg shadow p-6 border border-lightBorder flex flex-col w-full h-[400px]"
            style={{ width: width || '100%', height: height || '400px' }}
        >
            <div className="flex items-center justify-between border-b border-lightBorder pb-4 mb-4">
                <h5 className="text-base font-semibold text-text-main">{title}</h5>
                {isImageVisible && (
                    <button
                        onClick={handleDownload}
                        disabled={isLoading}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-text-light text-sm font-medium hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? <Loading height="h-4" /> : t('identity.imageViewer.download')}
                        <FiDownload className="w-4 h-4" />
                    </button>
                )}
            </div>
            <div className="flex-1 relative">
                {error ? (
                    <div className="absolute inset-0 flex items-center justify-center text-center text-red-500 p-4">
                        <div>
                            <p>{error}</p>
                            <button
                                onClick={() => setError(null)}
                                className="mt-2 text-sm text-primary hover:underline"
                            >
                                {t('identity.imageViewer.tryAgain')}
                            </button>
                        </div>
                    </div>
                ) : !isImageVisible ? (
                    <div
                        onClick={handleView}
                        className="absolute inset-0 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary/50 transition-all duration-300 cursor-pointer group"
                    >
                        <div className="h-full flex flex-col items-center justify-center gap-4">
                            {isLoading ? (
                                <Loading height="h-6" />
                            ) : (
                                <>
                                    <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <FiEye className="w-10 h-10 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-lg font-medium text-gray-700 group-hover:text-primary transition-colors duration-300">
                                            {t('identity.imageViewer.viewImage')}
                                        </p>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {title}
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="absolute inset-0">
                        {isLoading ? (
                            <Loading height="h-full" />
                        ) : (
                            <img
                                src={imageData?.base64}
                                alt={title}
                                className="rounded-lg object-contain w-full h-full"
                            />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageViewer;