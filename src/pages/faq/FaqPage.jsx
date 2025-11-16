import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FAQ_PAGES, fetchFaqList, createFaq, updateFaq, removeFaq } from '../../services/faqService';

const emptyFormState = {
    faqId: null,
    question: '',
    answer: '',
    pages: ['home'],
    orderIndex: 1,
    isActive: true,
};

const badgeClass = (isActive) =>
    isActive
        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
        : 'bg-rose-50 text-rose-600 border border-rose-100';

const FaqPage = () => {
    const [faqs, setFaqs] = useState([]);
    const [formState, setFormState] = useState(emptyFormState);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [pageSize, setPageSize] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        loadFaqs();
    }, []);

    const loadFaqs = async () => {
        try {
            setLoading(true);
            const data = await fetchFaqList();
            setFaqs(Array.isArray(data) ? data : []);
            if (!data?.length) {
                setFormState((prev) => ({ ...prev, orderIndex: 1 }));
            } else if (!editingId) {
                setFormState((prev) => ({ ...prev, orderIndex: data.length + 1 }));
            }
        } catch (error) {
            console.error('FAQ listesi alınamadı:', error);
            toast.error(error.message || 'Soru listesi alınamadı');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (field, value) => {
        setFormState((prev) => ({ ...prev, [field]: value }));
    };

    const togglePageSelection = (pageValue) => {
        setFormState((prev) => {
            const exists = prev.pages.includes(pageValue);
            if (exists) {
                const nextPages = prev.pages.filter((page) => page !== pageValue);
                return { ...prev, pages: nextPages.length ? nextPages : prev.pages };
            }
            return { ...prev, pages: [...prev.pages, pageValue] };
        });
    };

    const handleEdit = (faq) => {
        setEditingId(faq.faqId);
        setFormState({
            faqId: faq.faqId,
            question: faq.question,
            answer: faq.answer,
            pages: faq.pages?.length ? faq.pages : ['home'],
            orderIndex: faq.orderIndex ?? 1,
            isActive: faq.isActive === '1',
        });
    };

    const resetForm = () => {
        setEditingId(null);
        setFormState({
            ...emptyFormState,
            orderIndex: faqs.length + 1,
        });
    };

    const handleDelete = async (faqId) => {
        if (!faqId) return;
        if (!window.confirm('Bu soruyu silmek istediğinize emin misiniz?')) return;
        try {
            await removeFaq(faqId);
            toast.success('Soru silindi');
            await loadFaqs();
            if (editingId === faqId) {
                resetForm();
            }
        } catch (error) {
            console.error('FAQ silme hatası:', error);
            toast.error(error.message || 'Soru silinemedi');
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!formState.question.trim() || !formState.answer.trim()) {
            toast.error('Soru ve cevap zorunludur');
            return;
        }
        if (!formState.pages.length) {
            toast.error('En az bir sayfa seçmelisiniz');
            return;
        }
        setSubmitting(true);
        try {
            const payload = {
                faqId: editingId,
                question: formState.question.trim(),
                answer: formState.answer.trim(),
                pages: formState.pages,
                orderIndex: Number(formState.orderIndex) || 0,
                isActive: formState.isActive,
            };
            if (editingId) {
                await updateFaq(payload);
                toast.success('Soru güncellendi');
            } else {
                await createFaq(payload);
                toast.success('Yeni soru eklendi');
            }
            await loadFaqs();
            resetForm();
        } catch (error) {
            console.error('FAQ kaydetme hatası:', error);
            toast.error(error.message || 'İşlem tamamlanamadı');
        } finally {
            setSubmitting(false);
        }
    };

    const sortedFaqs = useMemo(() => {
        return [...faqs].sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
    }, [faqs]);

    const filteredFaqs = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        if (!term) return sortedFaqs;
        return sortedFaqs.filter((faq) => {
            const question = (faq.question || '').toLowerCase();
            const answer = (faq.answer || '').toLowerCase();
            const pagesText = (faq.pages || []).join(' ').toLowerCase();
            return question.includes(term) || answer.includes(term) || pagesText.includes(term);
        });
    }, [sortedFaqs, searchTerm]);

    const totalPages = Math.max(1, Math.ceil(filteredFaqs.length / pageSize));

    const pagedFaqs = useMemo(() => {
        const safePage = Math.min(currentPage, totalPages);
        const start = (safePage - 1) * pageSize;
        return filteredFaqs.slice(start, start + pageSize);
    }, [filteredFaqs, pageSize, currentPage, totalPages]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, pageSize]);

    return (
        <div className="w-full space-y-6">
            <div>
                <p className="text-sm uppercase tracking-wide text-text-secondary font-semibold mb-1">Site İçeriği</p>
                <h1 className="text-2xl font-bold text-text">FAQ Yönetimi</h1>
                <p className="text-text-secondary mt-1 text-sm">
                    Web sitesinde görünen sıkça sorulan soruları buradan oluşturun ve düzenleyin.
                </p>
            </div>

            <div className="grid xl:grid-cols-[1.45fr_1.1fr] gap-6 items-start">
                {/* Sol taraf: kayıtlı sorular */}
                <div className="bg-white border border-border rounded-2xl p-6 shadow-[0_18px_45px_rgba(23,15,73,0.06)]">
                    <div className="flex flex-col gap-3 mb-4">
                        <div className="flex items-center justify-between gap-3">
                            <h2 className="text-lg font-semibold text-text">Kayıtlı Sorular</h2>
                            <div className="flex items-center gap-2">
                                <div className="hidden md:flex items-center gap-2 text-xs text-text-secondary">
                                    <span>Sayfa başı</span>
                                    <select
                                        className="border border-border bg-bg-surface-secondary rounded-lg px-2 py-1 text-xs focus:border-brand focus:ring-1 focus:ring-brand/30 outline-none"
                                        value={pageSize}
                                        onChange={(e) => setPageSize(Number(e.target.value) || 10)}
                                    >
                                        {[5, 10, 20].map((size) => (
                                            <option key={size} value={size}>
                                                {size}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <button
                                    type="button"
                                    onClick={loadFaqs}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-secondary hover:border-brand/60 hover:text-brand hover:bg-bg-surface-secondary/80 transition disabled:opacity-50"
                                    disabled={loading}
                                    title="Listeyi yenile"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M4 4v6h6M20 20v-6h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M5 13a7 7 0 0 0 11.95 3.95L20 14M19 11A7 7 0 0 0 7.05 7.05L4 10"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-secondary/60">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M15.5 15.5 20 20"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                        <circle
                                            cx="11"
                                            cy="11"
                                            r="5.25"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            fill="none"
                                        />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Başlık, yanıt veya sayfa bazlı arayın..."
                                    className="w-full bg-bg-surface-secondary border border-border rounded-xl pl-9 pr-3 py-2.5 text-xs md:text-sm focus:border-brand focus:ring-1 focus:ring-brand/30 outline-none placeholder:text-text-secondary/50"
                                />
                            </div>
                            <div className="md:hidden">
                                <select
                                    className="border border-border bg-bg-surface-secondary rounded-lg px-2 py-2 text-xs focus:border-brand focus:ring-1 focus:ring-brand/30 outline-none"
                                    value={pageSize}
                                    onChange={(e) => setPageSize(Number(e.target.value) || 10)}
                                >
                                    {[5, 10, 20].map((size) => (
                                        <option key={size} value={size}>
                                            {size}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-10 text-center text-text-secondary text-sm">Veriler yükleniyor...</div>
                    ) : !faqs.length ? (
                        <div className="py-16 text-center text-text-secondary text-sm border border-dashed border-border/70 rounded-2xl bg-bg-surface-secondary/40">
                            Henüz kayıtlı soru yok. İlk sorunuzu sağdaki formdan ekleyin.
                        </div>
                    ) : !filteredFaqs.length ? (
                        <div className="py-10 text-center text-text-secondary text-sm border border-dashed border-border/70 rounded-2xl bg-bg-surface-secondary/40">
                            Aramanızla eşleşen soru bulunamadı.
                        </div>
                    ) : (
                        <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
                            {pagedFaqs.map((faq) => (
                                <div
                                    key={faq.faqId}
                                    className="border border-border rounded-xl p-4 hover:border-brand/50 hover:shadow-md hover:shadow-brand/5 transition-all bg-bg-surface-secondary/40"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="space-y-1.5">
                                            <p className="text-xs font-medium text-text-secondary/70">
                                                #{faq.orderIndex ?? '--'} • {faq.pages?.join(', ') || 'Sayfa seçilmemiş'}
                                            </p>
                                            <h3 className="text-sm font-semibold text-text leading-snug">
                                                {faq.question}
                                            </h3>
                                        </div>
                                        <span
                                            className={`text-[11px] font-semibold px-3 py-1 rounded-full whitespace-nowrap ${badgeClass(
                                                faq.isActive === '1',
                                            )}`}
                                        >
                                            {faq.isActive === '1' ? 'Yayında' : 'Pasif'}
                                        </span>
                                    </div>
                                    <p className="text-sm text-text-secondary mt-3 leading-relaxed line-clamp-3">
                                        {faq.answer}
                                    </p>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex flex-wrap gap-1.5">
                                            {(faq.pages || []).map((page) => (
                                                <span
                                                    key={`${faq.faqId}-${page}`}
                                                    className="text-[11px] uppercase tracking-wide bg-white text-text-secondary px-2 py-0.5 rounded-full border border-border/80"
                                                >
                                                    {page}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(faq)}
                                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-secondary hover:border-brand/70 hover:text-brand hover:bg-bg-surface-secondary/80 transition"
                                                title="Düzenle"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 24 24"
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                >
                                                    <path
                                                        d="M4 20h4l9.5-9.5a1.5 1.5 0 0 0-4.5-4.5L4 15v5z"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(faq.faqId)}
                                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-rose-500 hover:border-rose-500 hover:bg-rose-50 transition"
                                                title="Sil"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 24 24"
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                >
                                                    <path
                                                        d="M6 7h12M10 11v6M14 11v6M9 7l1-2h4l1 2M8 7v12a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div className="flex items-center justify-between pt-2 text-[11px] text-text-secondary">
                                <span>
                                    Toplam {filteredFaqs.length} kayıt • Sayfa {currentPage} / {totalPages}
                                </span>
                                <div className="inline-flex items-center gap-1 rounded-full border border-border bg-bg-surface-secondary/70 px-1 py-0.5 text-xs">
                                    <button
                                        type="button"
                                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="h-7 w-7 inline-flex items-center justify-center rounded-full disabled:opacity-40 hover:bg-white"
                                    >
                                        ‹
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="h-7 w-7 inline-flex items-center justify-center rounded-full disabled:opacity-40 hover:bg-white"
                                    >
                                        ›
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sağ taraf: form */}
                <div className="bg-white border border-border rounded-2xl p-6 shadow-[0_18px_45px_rgba(23,15,73,0.06)]">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-semibold text-text">
                                {editingId ? 'Soruyu Güncelle' : 'Yeni Soru Ekle'}
                            </h2>
                            <p className="text-sm text-text-secondary">
                                {editingId ? 'Seçilen kaydı güncelliyorsunuz' : 'Aşağıdaki formu doldurun'}
                            </p>
                        </div>
                        {editingId && (
                            <button type="button" onClick={resetForm} className="text-sm text-text-secondary hover:text-text">
                                İptal
                            </button>
                        )}
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                Soru Başlığı
                            </label>
                            <p className="text-[11px] text-text-secondary">
                                Kullanıcıların listede ilk göreceği kısa ve net başlık.
                            </p>
                            <input
                                type="text"
                                className="bg-bg-surface-secondary border border-border rounded-xl px-4 py-3 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none transition-all placeholder:text-text-secondary/40"
                                placeholder="POS kurulumu ne kadar sürer?"
                                value={formState.question}
                                onChange={(e) => handleInputChange('question', e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text tracking-wide uppercase">Yanıt</label>
                            <p className="text-[11px] text-text-secondary">
                                Kullanıcıya süreçleri adım adım anlatan net ve sakin bir açıklama yazın.
                            </p>
                            <textarea
                                className="bg-bg-surface-secondary border border-border rounded-xl px-4 py-3 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none h-32 resize-none leading-relaxed placeholder:text-text-secondary/40"
                                placeholder="Başvuru sonrası entegrasyon süreçlerini açıklayın..."
                                value={formState.answer}
                                onChange={(e) => handleInputChange('answer', e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                Hangi sayfalarda gösterilsin?
                            </label>
                            <p className="text-[11px] text-text-secondary">
                                Soru birden fazla sayfada aynı anda gösterilebilir. En az bir sayfa seçin.
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                {FAQ_PAGES.map((page) => (
                                    <label
                                        key={page.value}
                                        className={`flex items-center gap-2 border rounded-xl px-3 py-2 text-xs font-medium cursor-pointer transition ${
                                            formState.pages.includes(page.value)
                                                ? 'border-brand bg-brand/6 text-brand shadow-[0_8px_24px_rgba(36,128,185,0.18)]'
                                                : 'border-border text-text-secondary hover:border-brand/40 hover:bg-bg-surface-secondary/60'
                                        }`}
                                    >
                                        <input
                                            type="checkbox"
                                            className="accent-brand"
                                            checked={formState.pages.includes(page.value)}
                                            onChange={() => togglePageSelection(page.value)}
                                        />
                                        {page.label}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text tracking-wide uppercase">
                                    Gösterim Sırası
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    className="w-full bg-bg-surface-secondary border border-border rounded-xl px-4 py-3.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/25 outline-none"
                                    value={formState.orderIndex}
                                    onChange={(e) => handleInputChange('orderIndex', e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text tracking-wide uppercase flex items-center justify-between">
                                    <span>Durum</span>
                                    <span className="text-[11px] font-normal text-text-secondary">
                                        {formState.isActive ? 'Yayında' : 'Pasif'}
                                    </span>
                                </label>
                                <button
                                    type="button"
                                    onClick={() => handleInputChange('isActive', !formState.isActive)}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-full border transition-all ${
                                        formState.isActive
                                            ? 'border-emerald-400 bg-emerald-50 text-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.25)]'
                                            : 'border-border bg-bg-surface-secondary text-text-secondary hover:border-emerald-300/70 hover:bg-emerald-50/40'
                                    }`}
                                >
                                    <span className="text-xs font-medium">
                                        {formState.isActive ? 'Soru yayında' : 'Soru pasif'}
                                    </span>
                                    <span
                                        className={`inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                            formState.isActive ? 'bg-emerald-500' : 'bg-gray-300'
                                        }`}
                                    >
                                        <span
                                            className={`h-4 w-4 rounded-full bg-white shadow transform transition-transform ${
                                                formState.isActive ? 'translate-x-4' : 'translate-x-0.5'
                                            }`}
                                        />
                                    </span>
                                </button>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-brand text-white py-3 rounded-xl font-semibold text-sm hover:bg-brand/90 active:scale-[0.99] transition-transform shadow-[0_14px_30px_rgba(36,128,185,0.38)] disabled:opacity-60 disabled:shadow-none"
                            >
                                {submitting ? 'Kaydediliyor...' : editingId ? 'Soruyu Güncelle' : 'Soruyu Kaydet'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default FaqPage;


