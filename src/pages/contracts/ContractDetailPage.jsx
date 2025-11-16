import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import BackButton from '../../components/common/BackButton';
import StatusModal from '../../components/common/StatusModal';
import AuthService from '../../services/AuthService';
import '../content/NewContentPage.css';

const ContractDetailPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [formData, setFormData] = useState({
        contractId: id,
        title: '',
        slug: '',
        content: '',
        isActive: true,
    });
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [errors, setErrors] = useState({});
    const [modal, setModal] = useState({
        open: false,
        type: 'success',
        title: '',
        message: '',
    });
    const quillRef = useRef(null);

    const quillModules = useMemo(
        () => ({
            toolbar: {
                container: [
                    [{ header: [2, 3, 4, 5, false] }],
                    ['bold', 'italic', 'underline', 'strike'],
                    [{ list: 'ordered' }, { list: 'bullet' }],
                    [{ color: [] }],
                    ['blockquote', 'code-block'],
                    ['clean'],
                ],
            },
        }),
        []
    );

    const quillFormats = useMemo(
        () => [
            'header',
            'bold',
            'italic',
            'underline',
            'strike',
            'list',
            'bullet',
            'color',
            'blockquote',
            'code-block',
        ],
        []
    );

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));

        if (errors[field]) {
            setErrors((prev) => ({
                ...prev,
                [field]: '',
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Sözleşme başlığı gereklidir';
        if (!formData.slug.trim()) newErrors.slug = 'Slug gereklidir';
        if (!formData.content || formData.content.trim() === '' || formData.content === '<p><br></p>') {
            newErrors.content = 'Sözleşme içeriği gereklidir';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    useEffect(() => {
        const fetchDetail = async () => {
            if (!id) return;
            setInitialLoading(true);
            try {
                const response = await AuthService.getContractList({
                    page: 1,
                    limit: 1,
                    search: '',
                    showOnlyActive: false,
                });

                let list = [];
                if (Array.isArray(response?.data?.data)) {
                    list = response.data.data;
                } else if (Array.isArray(response?.data)) {
                    list = response.data;
                } else if (Array.isArray(response)) {
                    list = response;
                }

                const found = list.find((c) => String(c.contractId) === String(id));
                if (found) {
                    setFormData({
                        contractId: found.contractId,
                        title: found.title || '',
                        slug: found.slug || '',
                        content: found.content || '',
                        isActive: found.isActive === 1 || found.isActive === '1',
                    });
                } else {
                    setModal({
                        open: true,
                        type: 'error',
                        title: 'Sözleşme Bulunamadı',
                        message: 'Sözleşme detayları alınamadı.',
                    });
                }
            } catch (err) {
                console.error('Sözleşme detayı hatası:', err);
                setModal({
                    open: true,
                    type: 'error',
                    title: 'Sözleşme Detayı Alınamadı',
                    message: err.message || 'Sözleşme detayı alınırken bir hata oluştu.',
                });
            } finally {
                setInitialLoading(false);
            }
        };

        fetchDetail();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setLoading(true);
        try {
            const data = new FormData();
            data.append('contractId', formData.contractId);
            data.append('title', formData.title);
            data.append('slug', formData.slug);
            data.append('content', formData.content);
            data.append('isActive', formData.isActive ? '1' : '0');

            const response = await AuthService.updateContract(data);
            console.log('Sözleşme güncelleme response:', response);

            setModal({
                open: true,
                type: 'success',
                title: 'Sözleşme Güncellendi',
                message: 'Sözleşme başarıyla güncellendi.',
            });
        } catch (err) {
            console.error('Sözleşme güncelleme hatası:', err);
            setModal({
                open: true,
                type: 'error',
                title: 'Sözleşme Güncellenemedi',
                message: err.message || 'Sözleşme güncellenirken bir hata oluştu.',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCloseModal = () => {
        setModal((prev) => ({ ...prev, open: false }));
        if (modal.type === 'success') {
            navigate('/contracts');
        }
    };

    if (initialLoading) {
        return (
            <div className="w-full flex items-center justify-center min-h-[300px]">
                <div className="flex items-center gap-3">
                    <svg className="animate-spin w-6 h-6" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                    </svg>
                    <span className="text-text-secondary">Sözleşme detayı yükleniyor...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-text">Sözleşme Detayı</h1>
                    <p className="text-text-secondary mt-1">
                        Sözleşme başlığını ve içeriğini düzenleyin
                    </p>
                </div>
                <BackButton to="/contracts" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-8" autoComplete="off">
                <div className="bg-bg-surface rounded-lg border border-border p-6 space-y-6">
                    <div>
                        <label className="block text-text font-semibold mb-2" htmlFor="title">
                            Sözleşme Başlığı
                            <span className="text-text-critical ml-1">*</span>
                        </label>
                        <input
                            id="title"
                            type="text"
                            value={formData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            className={`w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand bg-bg-surface-secondary ${
                                errors.title ? 'border-border-critical' : 'border-border'
                            }`}
                        />
                        {errors.title && (
                            <p className="text-text-critical text-xs mt-1">{errors.title}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-text font-semibold mb-2" htmlFor="slug">
                            Slug
                            <span className="text-text-critical ml-1">*</span>
                        </label>
                        <input
                            id="slug"
                            type="text"
                            value={formData.slug}
                            onChange={(e) => handleInputChange('slug', e.target.value)}
                            className={`w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand bg-bg-surface-secondary ${
                                errors.slug ? 'border-border-critical' : 'border-border'
                            }`}
                        />
                        {errors.slug && (
                            <p className="text-text-critical text-xs mt-1">{errors.slug}</p>
                        )}
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="block text-text font-semibold">
                                Sözleşme İçeriği
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                        </div>
                        <div className={`border rounded-lg ${errors.content ? 'border-border-critical' : 'border-border'} bg-bg-surface-secondary overflow-hidden`}>
                            <ReactQuill
                                ref={quillRef}
                                theme="snow"
                                value={formData.content}
                                onChange={(value) => handleInputChange('content', value)}
                                modules={quillModules}
                                formats={quillFormats}
                                className="h-[320px]"
                            />
                        </div>
                        {errors.content && (
                            <p className="text-text-critical text-xs mt-1">{errors.content}</p>
                        )}
                    </div>

                    <div className="flex items-center gap-3 mt-4">
                        <label className="inline-flex items-center cursor-pointer">
                            <div className={`w-10 h-6 flex items-center rounded-full p-1 transition-all ${formData.isActive ? 'bg-brand' : 'bg-gray-300'}`}>
                                <div
                                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                                        formData.isActive ? 'translate-x-4' : 'translate-x-0'
                                    }`}
                                />
                            </div>
                            <span className="ml-3 text-sm text-text">
                                {formData.isActive ? 'Aktif sözleşme' : 'Pasif sözleşme'}
                            </span>
                            <input
                                type="checkbox"
                                className="hidden"
                                checked={formData.isActive}
                                onChange={(e) => handleInputChange('isActive', e.target.checked)}
                            />
                        </label>
                    </div>
                </div>

                {/* Sticky action bar */}
                <div className="sticky bottom-0 left-0 right-0 bg-bg-surface rounded-b-lg border-t border-border shadow-lg z-40 -mx-6 px-6 -mb-6 pb-4 pt-3 flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/contracts')}
                        className="px-6 py-3 border border-border text-text-secondary hover:text-text hover:bg-bg-surface-secondary rounded-lg transition-colors font-medium"
                    >
                        İptal
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-out flex items-center gap-2 ${
                            loading
                                ? 'bg-button-bg-disabled text-text-disabled cursor-not-allowed'
                                : 'bg-brand text-white hover:bg-brand/90 shadow-md hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99]'
                        }`}
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    ></path>
                                </svg>
                                Güncelleniyor...
                            </>
                        ) : (
                            'Sözleşmeyi Güncelle'
                        )}
                    </button>
                </div>
            </form>

            <StatusModal
                open={modal.open}
                onClose={handleCloseModal}
                type={modal.type}
                title={modal.title}
                message={modal.message}
                autoClose={modal.type === 'success'}
                autoCloseTime={2500}
            />
        </div>
    );
};

export default ContractDetailPage;


