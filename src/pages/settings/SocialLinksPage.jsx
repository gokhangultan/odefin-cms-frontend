import { useEffect, useMemo, useState } from 'react';
import { fetchSocialLinks, updateSocialLinks } from '../../services/siteSettingsService';

const SOCIAL_LINK_META = [
    { id: 'facebook', label: 'Facebook', helper: 'https://facebook.com/marka-adiniz' },
    { id: 'instagram', label: 'Instagram', helper: 'https://instagram.com/marka-adiniz' },
    { id: 'linkedin', label: 'LinkedIn', helper: 'https://linkedin.com/company/marka-adiniz' },
    { id: 'x', label: 'X (Twitter)', helper: 'https://x.com/marka-adiniz' },
    { id: 'email', label: 'İletişim E-postası', helper: 'info@odefin.com.tr' },
    { id: 'phone', label: 'İletişim Telefonu', helper: '(312) 911 20 74' },
    { id: 'office', label: 'Ofis Adresi', helper: 'Çankaya / Ankara' },
];

const mergeLinks = (incoming = []) => {
    return SOCIAL_LINK_META.map((item) => {
        const match = incoming.find((link) => link.id === item.id);
        return {
            ...item,
            url: match?.url || '',
            label: match?.label || item.label,
        };
    });
};

const SocialLinksPage = () => {
    const [links, setLinks] = useState(() => mergeLinks());
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [statusType, setStatusType] = useState('default');

    useEffect(() => {
        let isMounted = true;
        const loadLinks = async () => {
            try {
                setLoading(true);
                const data = await fetchSocialLinks();
                if (isMounted) {
                    setLinks(mergeLinks(data));
                }
            } catch (error) {
                if (isMounted) {
                    setStatusType('error');
                    setStatusMessage(error.message || 'Linkler alınamadı.');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadLinks();
        return () => {
            isMounted = false;
        };
    }, []);

    const handleChange = (id, value) => {
        setLinks((prev) =>
            prev.map((link) => (link.id === id ? { ...link, url: value } : link)),
        );
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setStatusMessage('');
        setStatusType('default');
        try {
            const updated = await updateSocialLinks(links);
            setLinks(mergeLinks(updated));
            setStatusType('success');
            setStatusMessage('Sosyal medya linkleri güncellendi.');
        } catch (error) {
            setStatusType('error');
            setStatusMessage(error.message || 'Güncelleme sırasında bir hata oluştu.');
        } finally {
            setSaving(false);
        }
    };

    const isDisabled = useMemo(() => loading || saving, [loading, saving]);

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <p className="text-sm text-text-secondary uppercase tracking-wide">Site Ayarları</p>
                    <h1 className="text-2xl font-semibold text-text-heading">Sosyal Medya Linkleri</h1>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
                <p className="text-sm text-text-secondary mb-6">
                    Footer bölümünde görünen sosyal medya ikonlarının yönlendirmelerini buradan güncelleyebilirsiniz.
                </p>

                {statusMessage && (
                    <div
                        className={`mb-4 rounded-xl px-4 py-3 text-sm ${statusType === 'success'
                            ? 'bg-green-50 text-green-700 border border-green-100'
                            : statusType === 'error'
                                ? 'bg-red-50 text-red-700 border border-red-100'
                                : 'bg-bg-surface-secondary text-text-secondary border border-border'
                            }`}
                    >
                        {statusMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {links.map((link) => {
                        const isContactField = ['email', 'phone', 'office'].includes(link.id);

                        return (
                            <div key={link.id} className="flex flex-col gap-2">
                                <div className="flex items-center justify-between">
                                    <label htmlFor={link.id} className="text-sm font-medium text-text-heading flex items-center gap-2">
                                        {link.label}
                                    </label>
                                    <span className="text-xs text-text-secondary">{link.helper}</span>
                                </div>
                                <input
                                    id={link.id}
                                    type={isContactField ? 'text' : 'url'}
                                    value={link.url}
                                    onChange={(event) => handleChange(link.id, event.target.value)}
                                    placeholder={link.helper}
                                    className="border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 disabled:opacity-60"
                                    disabled={isDisabled}
                                    required={!isContactField}
                                />
                            </div>
                        );
                    })}

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={isDisabled}
                            className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-xl text-white bg-brand hover:bg-brand/90 transition disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {saving ? 'Kaydediliyor...' : 'Linkleri Kaydet'}
                        </button>
                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="text-sm font-medium text-brand"
                            disabled={saving}
                        >
                            Yenile
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SocialLinksPage;


