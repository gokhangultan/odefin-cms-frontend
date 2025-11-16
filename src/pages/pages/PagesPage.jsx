import React, { useEffect, useMemo, useState } from 'react';
import AuthService from '../../services/AuthService';

const STATIC_PAGES = [
    {
        key: 'home',
        title: 'Ana Sayfa',
        path: '/',
        description: 'Odefin websitesi ana sayfası',
        icon: '🏠',
        color: 'bg-blue-500',
    },
    {
        key: 'hakkimizda',
        title: 'Hakkımızda',
        path: '/hakkimizda',
        description: 'Odefin şirket bilgileri ve vizyonu',
        icon: 'ℹ️',
        color: 'bg-indigo-500',
    },
    {
        key: 'hizmetler',
        title: 'Hizmetler',
        path: '/hizmetler',
        description: 'Odefin POS ve ödeme çözümleri',
        icon: '⚡',
        color: 'bg-purple-500',
    },
    {
        key: 'iletisim',
        title: 'İletişim',
        path: '/iletisim',
        description: 'İletişim formu ve iletişim kanalları',
        icon: '📧',
        color: 'bg-red-500',
    },
];

const emptySeo = {
    title: '',
    description: '',
    ogTitle: '',
    ogDescription: '',
    metaKeywords: '',
};

const PagesPage = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [seoConfig, setSeoConfig] = useState({});
    const [selectedPath, setSelectedPath] = useState(STATIC_PAGES[0].path);
    const [formState, setFormState] = useState(emptySeo);

    const selectedPage = useMemo(
        () => STATIC_PAGES.find((p) => p.path === selectedPath) || STATIC_PAGES[0],
        [selectedPath],
    );

    useEffect(() => {
        const fetchSeo = async () => {
            try {
                setLoading(true);
                const response = await AuthService.getPageSeoConfig();
                // apiClient interceptor'ı doğrudan "data" alanını döndürüyor
                const data = response || {};
                setSeoConfig(data);

                const currentForSelected = data[selectedPath] || emptySeo;
                setFormState({
                    title: currentForSelected.title || '',
                    description: currentForSelected.description || '',
                    ogTitle: currentForSelected.ogTitle || '',
                    ogDescription: currentForSelected.ogDescription || '',
                    metaKeywords: currentForSelected.metaKeywords || '',
                });
            } catch (error) {
                console.error('Sayfa SEO ayarları alınamadı:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSeo();
    }, [selectedPath]);

    const handleSelectPage = (path) => {
        setSelectedPath(path);
        const current = seoConfig[path] || emptySeo;
        setFormState({
            title: current.title || '',
            description: current.description || '',
            ogTitle: current.ogTitle || '',
            ogDescription: current.ogDescription || '',
            metaKeywords: current.metaKeywords || '',
        });
    };

    const handleChange = (field, value) => {
        setFormState((prev) => ({ ...prev, [field]: value }));
    };

    const handleSave = async (event) => {
        event.preventDefault();
        if (!selectedPath) return;
        setSaving(true);
        try {
            const payload = {
                path: selectedPath,
                meta: formState,
            };
            const response = await AuthService.savePageSeoConfig(payload);
            // apiClient interceptor'ı "data" alanını döndürdüğü için response = { path, meta }
            const savedPath = response?.path || selectedPath;
            const savedMeta = response?.meta || formState;
            setSeoConfig((prev) => ({
                ...prev,
                [savedPath]: savedMeta,
            }));
        } catch (error) {
            console.error('Sayfa SEO ayarları kaydedilemedi:', error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="w-full space-y-6">
            {/* Header */}
            <div>
                <p className="text-sm uppercase tracking-wide text-text-secondary font-semibold mb-1">Site Ayarları</p>
                <h1 className="text-2xl font-bold text-text">Sayfa SEO Ayarları</h1>
                <p className="text-text-secondary mt-1 text-sm">
                    Odefin websitesindeki sayfalar için title, description ve sosyal paylaşım (OG) metalarını buradan yönetin.
                </p>
            </div>

            <div className="grid xl:grid-cols-[1.2fr_1.1fr] gap-6 items-start">
                {/* Sol: Sayfa listesi */}
                <div className="bg-white border border-border rounded-2xl p-6 shadow-[0_18px_45px_rgba(23,15,73,0.06)]">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-text">Website Sayfaları</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                        {STATIC_PAGES.map((page) => {
                            const isActive = selectedPath === page.path;
                            const hasSeo = !!seoConfig[page.path];
                            return (
                                <button
                                    key={page.path}
                                    type="button"
                                    onClick={() => handleSelectPage(page.path)}
                                    className={`flex items-start gap-3 rounded-xl border px-3 py-3 text-left transition-all ${
                                        isActive
                                            ? 'border-brand bg-brand/5 shadow-[0_10px_25px_rgba(36,128,185,0.18)]'
                                            : hasSeo
                                                ? 'border-border bg-bg-surface-secondary/60 hover:border-brand/40 hover:bg-bg-surface-secondary'
                                                : 'border-dashed border-border/70 bg-bg-surface-secondary/40 hover:border-brand/40'
                                    } ${hasSeo ? '' : 'opacity-80'}`}
                                >
                                    <div
                                        className={`${page.color} w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${
                                            hasSeo ? '' : 'grayscale'
                                        }`}
                                    >
                                        {page.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <p className="font-semibold text-sm text-text truncate">{page.title}</p>
                                            {hasSeo ? (
                                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                                                    SEO tanımlı
                                                </span>
                                            ) : (
                                                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-bg-surface-secondary text-text-secondary border border-border/70">
                                                    SEO ayarı bekleniyor
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[11px] text-text-secondary line-clamp-2">{page.description}</p>
                                        <p className="mt-1 text-[11px] text-text-secondary/70">{page.path}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Sağ: SEO formu */}
                <div className="bg-white border border-border rounded-2xl p-6 shadow-[0_18px_45px_rgba(23,15,73,0.06)]">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-semibold text-text">SEO Ayarları</h2>
                            <p className="text-sm text-text-secondary">
                                {selectedPage.title} ({selectedPage.path}) sayfası için meta bilgileri düzenleyin.
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-10 text-center text-text-secondary text-sm">Veriler yükleniyor...</div>
                    ) : (
                        <form className="space-y-5" onSubmit={handleSave}>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                    Title (Meta Title)
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-bg-surface-secondary border border-border rounded-xl px-4 py-2.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none placeholder:text-text-secondary/40"
                                    placeholder="Sayfa başlığı - Odefin"
                                    value={formState.title}
                                    onChange={(e) => handleChange('title', e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                    Description (Meta Description)
                                </label>
                                <textarea
                                    className="w-full bg-bg-surface-secondary border border-border rounded-xl px-4 py-2.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none h-20 resize-none leading-relaxed placeholder:text-text-secondary/40"
                                    placeholder="Arama motorlarında ve önizlemelerde görünen açıklama metni..."
                                    value={formState.description}
                                    onChange={(e) => handleChange('description', e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                    OG Title (Sosyal Medya Başlığı)
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-bg-surface-secondary border border-border rounded-xl px-4 py-2.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none placeholder:text-text-secondary/40"
                                    placeholder="Sosyal medyada görünecek başlık"
                                    value={formState.ogTitle}
                                    onChange={(e) => handleChange('ogTitle', e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                    OG Description (Sosyal Medya Açıklaması)
                                </label>
                                <textarea
                                    className="w-full bg-bg-surface-secondary border border-border rounded-xl px-4 py-2.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none h-20 resize-none leading-relaxed placeholder:text-text-secondary/40"
                                    placeholder="Sosyal medya paylaşımında görünecek açıklama metni..."
                                    value={formState.ogDescription}
                                    onChange={(e) => handleChange('ogDescription', e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                    Meta Keywords
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-bg-surface-secondary border border-border rounded-xl px-4 py-2.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none placeholder:text-text-secondary/40"
                                    placeholder="odefin, sanal pos, fiziki pos, ödeme çözümleri"
                                    value={formState.metaKeywords}
                                    onChange={(e) => handleChange('metaKeywords', e.target.value)}
                                />
                                <p className="text-[11px] text-text-secondary mt-1">
                                    Anahtar kelimeleri virgül ile ayırın. (Google artık keywords etiketini kullanmasa da bazı
                                    araçlar için faydalı olabilir.)
                                </p>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="w-full bg-brand text-white py-3 rounded-xl font-semibold text-sm hover:bg-brand/90 active:scale-[0.99] transition-transform shadow-[0_14px_30px_rgba(36,128,185,0.38)] disabled:opacity-60 disabled:shadow-none"
                                >
                                    {saving ? 'Kaydediliyor...' : 'SEO Ayarlarını Kaydet'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PagesPage;
