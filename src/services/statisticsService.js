import apiClient from './apiClient';

class StatisticsService {
    async getStatisticsOverview() {
        try {
            const response = await apiClient.post('/statistics/overview');
            return response; // apiClient interceptor zaten data döndürüyor
        } catch (error) {
            console.error('İstatistik overview alınamadı:', error);
            throw error;
        }
    }

    async getPopularBlogs() {
        try {
            const response = await apiClient.post('/statistics/popular-blogs');
            return response; // apiClient interceptor zaten data döndürüyor
        } catch (error) {
            console.error('Popüler bloglar alınamadı:', error);
            throw error;
        }
    }

    async getRecentBlogs() {
        try {
            const response = await apiClient.post('/statistics/recent-blogs');
            return response; // apiClient interceptor zaten data döndürüyor
        } catch (error) {
            console.error('Son bloglar alınamadı:', error);
            throw error;
        }
    }

    async getTimeline() {
        try {
            const response = await apiClient.post('/statistics/timeline');
            return response; // apiClient interceptor zaten data döndürüyor
        } catch (error) {
            console.error('Timeline alınamadı:', error);
            throw error;
        }
    }
}

export default new StatisticsService();

