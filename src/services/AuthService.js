// services/AuthService.js
import apiClient from './apiClient';

const AuthService = {
    // E-posta ve şifre ile giriş
    login: async ({ email, password }) => {
        const body = { email, password };
        const response = await apiClient.post('/auth/login', body);
        return response;
    },

    // OTP doğrulama
    verifyOtp: async ({ otpCode }) => {
        const response = await apiClient.post('/auth/verify/otp', { otpCode });
        return response;
    },

    // Kullanıcı detaylarını al (token doğrulama)
    getUserDetails: async () => {
        const response = await apiClient.post('/auth/user-details');
        return response;
    },

    getUserList: async ({ page = 1, limit = 100, search = "", sortBy = "createdAt", sortOrder = "DESC" } = {}) => {
        const body = {
            page,
            limit,
            search,
            sortBy,
            sortOrder
        };
        const response = await apiClient.post('/user/user-list', body);
        return response;
    },

    createUser: async ({ name, surname, email, password, role }) => {
        const body = {
            name,
            surname,
            email,
            password,
            role
        };
        const response = await apiClient.post('/user/create-user', body);
        return response;
    },

    getUserInfo: async (userId) => {
        const body = {
            userId: parseInt(userId)
        };
        const response = await apiClient.post('/user/get-user-info', body);
        return response;
    },

    updateUser: async (userId, { name, surname, role }) => {
        const body = {
            userId: parseInt(userId),
            name,
            surname,
            role
        };
        const response = await apiClient.put('/user/update-user', body);
        return response;
    },

    // Kullanıcı avatarını güncelle
    updateUserAvatar: async (userId, file) => {
        const formData = new FormData();
        formData.append('userId', parseInt(userId));
        formData.append('file', file);
        const response = await apiClient.post('/user/update-user-avatar', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    },

    changePassword: async (userId, { password, passwordAgain }) => {
        const body = {
            userId: parseInt(userId),
            password,
            paswordAgain: passwordAgain // API'de "paswordAgain" olarak yazılmış
        };
        const response = await apiClient.put('/user/change-password', body);
        return response;
    },

    deleteUser: async (userId) => {
        const body = {
            userId: parseInt(userId)
        };
        const response = await apiClient.delete('/user/delete-user', { data: body });
        return response;
    },

    // Yayın durumu listesini getir
    getPublicationStatusList: async () => {
        const response = await apiClient.post('/content/publication-status-list');
        return response;
    },

    // Kategori listesini getir
    getCategoryList: async () => {
        const response = await apiClient.post('/content/category-list');
        return response;
    },

    // Blog oluştur
    createBlog: async (formData) => {
        const response = await apiClient.post('/content/create-blog', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response;
    },

    // Blog listesini getir
    getBlogList: async ({ page = 1, limit = 20, search = "", sortBy = "createdAt", sortOrder = "DESC" } = {}) => {
        const body = {
            page,
            limit,
            search,
            sortBy,
            sortOrder
        };
        const response = await apiClient.post('/content/list-blogs', body);
        return response;
    },

    // Blog güncelle
    updateBlog: async (formData) => {
        const response = await apiClient.post('/content/update-blog', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    },

    // Blog sil
    deleteBlog: async (blogId) => {
        const body = {
            blogId: blogId
        };
        const response = await apiClient.post('/content/delete-blog', body);
        return response;
    },

    // Sözleşme listesi
    getContractList: async ({ page = 1, limit = 20, search = "", showOnlyActive = false } = {}) => {
        const body = {
            page,
            limit,
            search,
            showOnlyActive
        };
        const response = await apiClient.post('/content/contracts/list', body);
        return response;
    },

    // Sözleşme oluştur
    createContract: async (formData) => {
        const response = await apiClient.post('/content/contracts/create', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response;
    },

    // Sözleşme güncelle
    updateContract: async (formData) => {
        const response = await apiClient.post('/content/contracts/update', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
        });
        return response;
    },

    // Sözleşme sil
    deleteContract: async (contractId) => {
        const body = { contractId };
        const response = await apiClient.post('/content/contracts/delete', body);
        return response;
    },

    // İletişim taleplerini çek
    getContactRequests: async ({ page = 1, limit = 20, search = "", sortBy = "createdAt", sortOrder = "DESC" } = {}) => {
        const body = { page, limit, search, sortBy, sortOrder };
        const response = await apiClient.post('/inbox/contact-list', body);
        return response;
    },

    // Demo taleplerini çek
    getDemoRequests: async ({ page = 1, limit = 20, search = "", sortBy = "createdAt", sortOrder = "DESC" } = {}) => {
        const body = { page, limit, search, sortBy, sortOrder };
        const response = await apiClient.post('/inbox/request-list', body);
        return response;
    },

    // Gelen kutusu özet bilgisi (başvuru + iletişim sayıları)
    getInboxSummary: async () => {
        const baseBody = { page: 1, limit: 1, search: "", sortBy: "createdAt", sortOrder: "DESC" };

        const [applications, contacts] = await Promise.all([
            apiClient.post('/inbox/request-list', baseBody),
            apiClient.post('/inbox/contact-list', baseBody),
        ]);

        const appTotal =
            applications?.data?.pagination?.total ??
            applications?.data?.data?.pagination?.total ??
            0;

        const contactTotal =
            contacts?.data?.pagination?.total ??
            contacts?.data?.data?.pagination?.total ??
            0;

        return {
            applications: appTotal || 0,
            contacts: contactTotal || 0,
        };
    },

    // İstatistikleri çek
    getStatisticsOverview: async () => {
        const response = await apiClient.post('/statistics/overview');
        return response;
    },

    // Sayfa SEO ayarlarını getir
    getPageSeoConfig: async () => {
        const response = await apiClient.get('/seo/pages');
        return response;
    },

    // Sayfa SEO ayarını kaydet
    savePageSeoConfig: async ({ path, meta }) => {
        const body = { path, meta };
        const response = await apiClient.post('/seo/pages/save', body);
        return response;
    },
};

export default AuthService;
