import apiClient from './apiClient';

export const FAQ_PAGES = [
    { value: 'home', label: 'Ana Sayfa' },
    { value: 'hakkimizda', label: 'Hakkımızda' },
    { value: 'hizmetler', label: 'Hizmetlerimiz' },
    { value: 'iletisim', label: 'İletişim' },
    { value: 'blog', label: 'Blog' },
];

export async function fetchFaqList() {
    return apiClient.post('/faq/list', {});
}

export async function createFaq(payload) {
    return apiClient.post('/faq/create', payload);
}

export async function updateFaq(payload) {
    return apiClient.put('/faq/update', payload);
}

export async function removeFaq(faqId) {
    return apiClient.delete('/faq/delete', { data: { faqId } });
}

