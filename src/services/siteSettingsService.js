import apiClient from './apiClient';

const normalizeLinks = (links = []) => {
    const defaults = [
        { id: 'facebook', label: 'Facebook', url: '' },
        { id: 'instagram', label: 'Instagram', url: '' },
        { id: 'linkedin', label: 'LinkedIn', url: '' },
        { id: 'x', label: 'X (Twitter)', url: '' },
        { id: 'email', label: 'İletişim E-postası', url: '' },
        { id: 'phone', label: 'İletişim Telefonu', url: '' },
        { id: 'office', label: 'Ofis Adresi', url: '' },
    ];

    return defaults.map((item) => {
        const match = links.find((link) => link.id === item.id);
        return {
            ...item,
            url: match?.url || '',
            label: match?.label || item.label,
        };
    });
};

export async function fetchSocialLinks() {
    const data = await apiClient.get('/site-settings/social-links');
    return normalizeLinks(data);
}

export async function updateSocialLinks(links) {
    const payload = links.map((link) => ({
        id: link.id,
        label: link.label,
        url: link.url,
    }));
    const data = await apiClient.put('/site-settings/social-links', { links: payload });
    return normalizeLinks(data);
}


