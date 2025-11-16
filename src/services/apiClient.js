// services/apiClient.js
import axios from 'axios';

// OS platformunu belirle
const getOsId = () => {
    const userAgent = navigator.userAgent.toLowerCase();

    if (userAgent.includes('windows')) return 1;
    if (userAgent.includes('mac')) return 2;
    if (userAgent.includes('android')) return 3;
    if (userAgent.includes('iphone') || userAgent.includes('ipad')) return 4;

    return 0; // bilinmeyen
};

// ✅ En güncel token'ı saklamak için değişken (RAM içinde tutulur)
let latestToken = null;

// ✅ localStorage'dan token'ı al ve güncelle
const initializeToken = () => {
    const tokenFromStorage = localStorage.getItem('token');
    if (tokenFromStorage) {
        latestToken = tokenFromStorage;
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${tokenFromStorage}`;
    }
};

// ✅ Bu fonksiyonla token güncellenir
export const updateApiToken = (token) => {
    latestToken = token;
    if (token) {
        // Axios instance'ını güncelle
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        // Token'ı temizle
        delete apiClient.defaults.headers.common['Authorization'];
    }
};

// Axios örneği oluştur
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://odefin-cms-api.gentle-wind-0c3c.workers.dev/api/v1/web/admin',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'x-client-id': '2',
        'x-os-id': '3'
    },
});

// ✅ Uygulama başladığında localStorage'dan token'ı al
initializeToken();

// ✅ Request Interceptor: her isteğe header ekler
apiClient.interceptors.request.use((config) => {
    config.headers['x-client-id'] = '2';
    config.headers['x-os-id'] = getOsId().toString();

    // Her istekte en güncel token'ı kullan
    if (latestToken) {
        config.headers['Authorization'] = `Bearer ${latestToken}`;
    }

    return config;
});

// ✅ Response Interceptor: response yapısını sadeleştirir
apiClient.interceptors.response.use(
    (response) => {
        const { status, message, data } = response.data;

        if (status === false) {
            throw new Error(message || 'Bilinmeyen bir hata oluştu.');
        }

        return data; // sadece "data" dön
    },
    (error) => {
        const errorMessage =
            error?.response?.data?.message || 'Sunucuya erişilemiyor.';
        return Promise.reject(new Error(errorMessage));
    }
);

export default apiClient;
