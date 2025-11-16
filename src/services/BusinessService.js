import apiClient from './apiClient';

const BusinessService = {
    // İşletme oluşturma
    createBusiness: async (formData) => {
        try {
            // FormData oluştur
            const data = new FormData();

            // Temel bilgiler
            data.append('phone', formData.phone);
            data.append('password', formData.password);
            data.append('name', formData.name);
            data.append('surname', formData.surname);
            data.append('companyName', formData.companyName);
            data.append('districtId', formData.districtId);
            data.append('fieldCount', formData.fieldCount);
            data.append('workingStart', formData.workingStart);
            data.append('workingEnd', formData.workingEnd);

            // Profil fotoğrafı (ilk resim)
            if (formData.profileImage) {
                data.append('images', formData.profileImage);
            }

            // Galeri fotoğrafları (2-5 arası)
            if (formData.businessImages && formData.businessImages.length > 0) {
                formData.businessImages.forEach((image, index) => {
                    if (image) {
                        data.append('images', image);
                    }
                });
            }

            const response = await apiClient.post('/business/create', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            return response.data;
        } catch (error) {
            console.error('İşletme oluşturma hatası:', error);
            throw error;
        }
    },

    // İşletme listesi
    getBusinesses: async (params = {}) => {
        try {
            const response = await apiClient.get('/business', { params });
            return response.data;
        } catch (error) {
            console.error('İşletme listesi alma hatası:', error);
            throw error;
        }
    },

    // İşletme detayı
    getBusinessById: async (id) => {
        try {
            const response = await apiClient.get(`/business/${id}`);
            return response.data;
        } catch (error) {
            console.error('İşletme detayı alma hatası:', error);
            throw error;
        }
    },

    // İşletme güncelleme
    updateBusiness: async (id, formData) => {
        try {
            const data = new FormData();

            // Temel bilgiler
            data.append('phone', formData.phone);
            data.append('name', formData.name);
            data.append('surname', formData.surname);
            data.append('companyName', formData.companyName);
            data.append('districtId', formData.districtId);
            data.append('fieldCount', formData.fieldCount);
            data.append('workingStart', formData.workingStart);
            data.append('workingEnd', formData.workingEnd);

            // Profil fotoğrafı
            if (formData.profileImage) {
                data.append('images', formData.profileImage);
            }

            // Galeri fotoğrafları
            if (formData.businessImages && formData.businessImages.length > 0) {
                formData.businessImages.forEach((image, index) => {
                    if (image) {
                        data.append('images', image);
                    }
                });
            }

            const response = await apiClient.put(`/business/${id}`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            return response.data;
        } catch (error) {
            console.error('İşletme güncelleme hatası:', error);
            throw error;
        }
    },

    // İşletme silme
    deleteBusiness: async (id) => {
        try {
            const response = await apiClient.delete(`/business/${id}`);
            return response.data;
        } catch (error) {
            console.error('İşletme silme hatası:', error);
            throw error;
        }
    },

    // İşletme istatistikleri
    getBusinessStats: async () => {
        try {
            const response = await apiClient.post('/business/stats', {});
            return response;
        } catch (error) {
            console.error('İşletme istatistikleri alma hatası:', error);
            throw error;
        }
    },

    // İşletme listesi (datatable için)
    getBusinessList: async (params) => {
        try {
            const response = await apiClient.post('/business/list', params);
            return response;
        } catch (error) {
            console.error('İşletme listesi alma hatası:', error);
            throw error;
        }
    }
};

export default BusinessService;
