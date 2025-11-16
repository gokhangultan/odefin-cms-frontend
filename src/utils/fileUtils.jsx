import apiClient from '../services/apiClient';

/**
 * filePath ile getFile fonksiyonunu kullanarak dosya tipine göre base64 veya blob döner.
 * @param {string} filePath
 * @param {function} getFile - useGlobal'dan alınan getFile fonksiyonu
 * @returns {Promise<{ mimeType: string, data: string }>} // data: base64 veya blob url
 */
export const fetchFileDirect = async (filePath, getFile) => {
    const response = await getFile(filePath);
    // response: { base64: '...', mimeType: 'image/png' } veya { base64: '...', mimeType: 'application/pdf' }
    if (!response || !response.base64 || !response.mimeType) {
        throw new Error('Dosya alınamadı');
    }
    return {
        mimeType: response.mimeType,
        data: response.base64.startsWith('data:')
            ? response.base64
            : `data:${response.mimeType};base64,${response.base64}`
    };
};

// Kullanım örneği:
// const { mimeType, data } = await fetchFileDirect(filePath, getFile);
// if (mimeType.startsWith('image/')) <img src={data} />
// else if (mimeType === 'application/pdf') <embed src={data} type="application/pdf" />
