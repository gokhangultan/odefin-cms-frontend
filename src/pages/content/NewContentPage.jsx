import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './NewContentPage.css';
import AnimatedInput from '../../components/common/AnimatedInput';
import BackButton from '../../components/common/BackButton';
import StatusModal from '../../components/common/StatusModal';
import CustomDropdown from '../../components/common/CustomDropdown';
import AuthService from '../../services/AuthService';

const CATEGORY_DISPLAY_ORDER = ['Ödeme Teknolojileri', 'E-Ticaret', 'Fintech', 'İş Dünyası'];
const CATEGORY_LABELS = {
    1: 'Ödeme Teknolojileri',
    2: 'E-Ticaret',
    3: 'Fintech',
    4: 'İş Dünyası',
};

const NewContentPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    // Form state'leri
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        content: '',
        status: '',
        categoryId: '',
        authorId: '',
        isPrimary: false,
        metaTitle: '',
        metaDescription: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [modal, setModal] = useState({
        open: false,
        type: 'success',
        title: '',
        message: ''
    });

    // URL slug edit durumu
    const [isEditingSlug, setIsEditingSlug] = useState(false);

    // API'den çekilen veriler
    const [statusOptions, setStatusOptions] = useState([]);
    const [loadingStatus, setLoadingStatus] = useState(true);
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [loadingCategory, setLoadingCategory] = useState(true);
    const [authorOptions, setAuthorOptions] = useState([]);
    const [loadingAuthors, setLoadingAuthors] = useState(true);


    // Yayın durumu verilerini çek
    useEffect(() => {
        const fetchPublicationStatus = async () => {
            try {
                setLoadingStatus(true);
                const response = await AuthService.getPublicationStatusList();

                // Debug için response yapısını kontrol et
                console.log('Full Response:', response);
                console.log('Response Data:', response.data);
                console.log('Is Array:', Array.isArray(response.data));

                // Response yapısını kontrol et
                let statusData = [];
                if (response.data && Array.isArray(response.data)) {
                    statusData = response.data.map(item => ({
                        value: item.publicationStatusId.toString(),
                        label: item.value
                    }));
                } else if (Array.isArray(response)) {
                    // Eğer response direkt array ise
                    statusData = response.map(item => ({
                        value: item.publicationStatusId.toString(),
                        label: item.value
                    }));
                } else {
                    console.error('Beklenmeyen response yapısı:', response);
                    throw new Error('Beklenmeyen response yapısı');
                }

                console.log('Status Data:', statusData);
                setStatusOptions(statusData);

                // İlk seçeneği varsayılan olarak seç
                if (statusData.length > 0) {
                    setFormData(prev => ({
                        ...prev,
                        status: statusData[0].value
                    }));
                }
            } catch (error) {
                console.error('Yayın durumu listesi alınamadı:', error);
                setModal({
                    open: true,
                    type: 'error',
                    title: 'Hata',
                    message: 'Yayın durumu listesi yüklenemedi. Lütfen sayfayı yenileyin.'
                });
            } finally {
                setLoadingStatus(false);
            }
        };

        fetchPublicationStatus();
    }, []);

    // Kategori verilerini çek
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoadingCategory(true);
                const response = await AuthService.getCategoryList();

                let categoryData = [];
                if (Array.isArray(response?.data)) {
                    categoryData = response.data;
                } else if (Array.isArray(response)) {
                    categoryData = response;
                }

                const options = categoryData.map((item) => {
                    const id = parseInt(item.categoriesId, 10);
                    return {
                        value: item.categoriesId.toString(),
                        // CMS'teki isim farklı olsa bile, sitedeki kategori isimleriyle eşitle
                        label: CATEGORY_LABELS[id] || item.name,
                    };
                });

                const orderedOptions = [...options].sort((a, b) => {
                    const indexA = CATEGORY_DISPLAY_ORDER.indexOf(a.label);
                    const indexB = CATEGORY_DISPLAY_ORDER.indexOf(b.label);
                    const safeA = indexA === -1 ? 999 : indexA;
                    const safeB = indexB === -1 ? 999 : indexB;
                    return safeA - safeB;
                });

                setCategoryOptions(orderedOptions);

                if (orderedOptions.length > 0) {
                    setFormData(prev => ({
                        ...prev,
                        categoryId: orderedOptions[0].value
                    }));
                }
            } catch (error) {
                console.error('Kategori listesi alınamadı:', error);
            } finally {
                setLoadingCategory(false);
            }
        };

        fetchCategories();
    }, []);

    // Yazar listesini çek
    useEffect(() => {
        const fetchAuthors = async () => {
            try {
                setLoadingAuthors(true);
                const response = await AuthService.getUserList({ page: 1, limit: 100 });

                let userData = [];
                if (Array.isArray(response?.data?.data)) {
                    userData = response.data.data;
                } else if (Array.isArray(response?.data)) {
                    userData = response.data;
                } else if (Array.isArray(response)) {
                    userData = response;
                }

                const options = userData.map((user) => ({
                    value: (user.userId || user.id)?.toString(),
                    label: `${user.name || ''} ${user.surname || ''}`.trim() || user.email,
                }));

                setAuthorOptions(options);

                if (options.length > 0) {
                    setFormData((prev) => ({
                        ...prev,
                        authorId: options[0].value,
                    }));
                }
            } catch (error) {
                console.error('Yazar listesi alınamadı:', error);
            } finally {
                setLoadingAuthors(false);
            }
        };

        fetchAuthors();
    }, []);

    // Form validasyonu
    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Blog başlığı gereklidir';
        }

        if (!formData.slug.trim()) {
            newErrors.slug = 'URL slug gereklidir';
        } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
            newErrors.slug = 'URL slug sadece küçük harf, rakam ve tire içerebilir';
        }

        // HTML içeriği kontrol et (ReactQuill HTML döndürür)
        const contentText = formData.content.replace(/<[^>]*>/g, '').trim();
        if (!contentText) {
            newErrors.content = 'İçerik gereklidir';
        }


        if (!formData.metaTitle.trim()) {
            newErrors.metaTitle = 'Meta başlık gereklidir';
        }

        if (!formData.metaDescription.trim()) {
            newErrors.metaDescription = 'Meta açıklama gereklidir';
        }

        if (!formData.categoryId) {
            newErrors.categoryId = 'Kategori seçimi gereklidir';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Form tam dolu mu kontrol et
    const isFormValid = () => {
        const contentText = formData.content.replace(/<[^>]*>/g, '').trim();
        return formData.title.trim() &&
            formData.slug.trim() &&
            /^[a-z0-9-]+$/.test(formData.slug) &&
            contentText &&
            formData.metaTitle.trim() &&
            formData.metaDescription.trim() &&
            formData.categoryId &&
            selectedImage;
    };

    // Input değişikliklerini handle et
    const handleInputChange = React.useCallback((field, value) => {
        setFormData(prev => {
            const newData = {
                ...prev,
                [field]: value
            };

            // URL slug otomatik oluştur
            if (field === 'title') {
                const slug = value
                    .toLowerCase()
                    // Türkçe karakterleri İngilizce karşılıklarına çevir
                    .replace(/ğ/g, 'g')
                    .replace(/ü/g, 'u')
                    .replace(/ş/g, 's')
                    .replace(/ı/g, 'i')
                    .replace(/ö/g, 'o')
                    .replace(/ç/g, 'c')
                    .replace(/[^a-z0-9\s-]/g, '')
                    .replace(/\s+/g, '-')
                    .replace(/-+/g, '-')
                    .trim();
                newData.slug = slug;
            }



            return newData;
        });

        // Hata varsa temizle
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    }, [errors]);





    // Quill editör referansı
    const quillRef = useRef(null);

    // ReactQuill editör konfigürasyonu
    const quillModules = useMemo(() => ({
        toolbar: {
            container: [
                [{ header: [2, 3, 4, 5, 6, false] }],
                ['bold', 'italic', 'underline', 'strike'],
                [{ list: 'ordered' }, { list: 'bullet' }],
                [{ color: [] }],
                ['blockquote', 'code-block'],
                ['image'],
                ['clean']
            ],
            handlers: {
                image: function() {
                    const input = document.createElement('input');
                    input.setAttribute('type', 'file');
                    input.setAttribute('accept', 'image/*');
                    input.click();

                    input.onchange = () => {
                        const file = input.files[0];
                        if (file) {
                            // Dosya boyutu kontrolü (5MB limit)
                            if (file.size > 5 * 1024 * 1024) {
                                setModal({
                                    open: true,
                                    type: 'error',
                                    title: 'Dosya Çok Büyük',
                                    message: 'Resim dosyası 5MB\'dan küçük olmalıdır.'
                                });
                                return;
                            }

                            // Dosya tipi kontrolü - sadece PNG ve JPG
                            if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
                                setModal({
                                    open: true,
                                    type: 'error',
                                    title: 'Geçersiz Dosya Tipi',
                                    message: 'Sadece PNG ve JPG formatları desteklenir.'
                                });
                                return;
                            }

                            // Resmi base64 formatına çevir ve editöre ekle
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                const quill = quillRef.current.getEditor();
                                const range = quill.getSelection();
                                const index = range ? range.index : quill.getLength();
                                
                                const imageHtml = `<img src="${e.target.result}" class="editor-image" />`;
                                
                                // Resmi imlecin bulunduğu yere ekle
                                quill.clipboard.dangerouslyPasteHTML(index, imageHtml);
                            };
                            reader.readAsDataURL(file);
                        }
                    };
                }
            }
        }
    }), []);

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
            'image',
        ],
        []
    );



    // Resim seçimi
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreview(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Form submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            console.log('Blog oluşturma verisi:', formData);
            console.log('Seçilen resim:', selectedImage);

            // FormData oluştur
            const formDataToSend = new FormData();
            formDataToSend.append('title', formData.title);
            formDataToSend.append('slug', formData.slug);
            formDataToSend.append('content', formData.content);
            formDataToSend.append('publicationStatus', formData.status);
            formDataToSend.append('categoriesId', formData.categoryId);
            if (formData.authorId) {
                formDataToSend.append('authorId', formData.authorId);
            }
            formDataToSend.append('isPrimary', formData.isPrimary ? '1' : '0');
            formDataToSend.append('metaTitle', formData.metaTitle);
            formDataToSend.append('metaDescription', formData.metaDescription);

            // Eğer resim seçildiyse ekle
            if (selectedImage) {
                formDataToSend.append('file', selectedImage);
            }

            console.log('FormData to Send:', formDataToSend);

            // API çağrısı
            const response = await AuthService.createBlog(formDataToSend);
            console.log('API Response:', response);

            // Başarılı modal göster
            setModal({
                open: true,
                type: 'success',
                title: 'Blog Başarıyla Oluşturuldu',
                message: `${formData.title} başlıklı blog başarıyla oluşturuldu.`
            });

        } catch (err) {
            console.error('Blog oluşturma hatası:', err);

            // Hata modal göster
            setModal({
                open: true,
                type: 'error',
                title: 'Blog Oluşturulamadı',
                message: err.message || 'Blog oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.'
            });
        } finally {
            setLoading(false);
        }
    };

    // Geri dön
    const handleCancel = () => {
        navigate('/content');
    };

    // Modal kapat
    const handleCloseModal = () => {
        setModal(prev => ({ ...prev, open: false }));
        if (modal.type === 'success') {
            navigate('/content');
        }
    };

    return (
        <div className="w-full">
            {/* Page Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-text">
                        {isEditMode ? 'Blog Düzenle' : 'Yeni Blog Oluştur'}
                    </h1>
                    <p className="text-text-secondary">
                        {isEditMode ? 'Mevcut blog yazısını düzenleyin' : 'Yeni bir blog yazısı oluşturun ve yayınlayın'}
                    </p>
                </div>
                <BackButton to="/content" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-8" autoComplete="off">
                {/* Blog Bilgileri */}
                <div className="bg-bg-surface rounded-lg border border-border p-6">
                    <h3 className="text-lg font-semibold text-text mb-6">Blog Bilgileri</h3>

                    <div className="space-y-6">
                        {/* Blog Başlığı */}
                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="title">
                                Blog Başlığı
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <AnimatedInput
                                id="title"
                                type="text"
                                placeholder="Blog başlığını girin"
                                value={formData.title}
                                onChange={(e) => handleInputChange('title', e.target.value)}
                                className={errors.title ? 'border-border-critical focus:border-border-critical' : ''}
                                autoComplete="off"
                            />
                            {errors.title && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.title}</p>
                                </div>
                            )}
                        </div>

                        {/* URL Slug */}
                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="slug">
                                URL Slug
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            {isEditingSlug ? (
                                <AnimatedInput
                                    id="slug"
                                    type="text"
                                    placeholder="url-slug-ornegi"
                                    value={formData.slug}
                                    onChange={(e) => handleInputChange('slug', e.target.value)}
                                    onBlur={() => setIsEditingSlug(false)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setIsEditingSlug(false);
                                        }
                                        if (e.key === 'Escape') {
                                            setIsEditingSlug(false);
                                        }
                                    }}
                                    className={errors.slug ? 'border-border-critical focus:border-border-critical' : ''}
                                    autoComplete="off"
                                    autoFocus
                                />
                            ) : (
                                <div
                                    className={`w-full px-4 py-3 border border-border rounded-lg cursor-pointer hover:border-brand/50 transition-colors bg-bg-surface ${errors.slug ? 'border-border-critical' : ''}`}
                                    onClick={() => setIsEditingSlug(true)}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className={`${formData.slug ? 'text-text' : 'text-text-secondary'}`}>
                                            {formData.slug || 'url-slug-ornegi'}
                                        </span>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-secondary">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                        </svg>
                                    </div>
                                </div>
                            )}
                            {errors.slug && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.slug}</p>
                                </div>
                            )}
                        </div>

                        {/* İçerik */}
                        <div>
                            <label className="block text-text font-semibold mb-2">
                                İçerik
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <div className={`transition-colors ${errors.content ? 'error' : ''
                                }`}>

                                <div className="quill-editor-wrapper">
                                    <ReactQuill
                                        ref={quillRef}
                                        theme="snow"
                                        value={formData.content}
                                        onChange={(value) => handleInputChange('content', value)}
                                        modules={quillModules}
                                        formats={quillFormats}
                                        placeholder="Blog içeriğinizi buraya yazın..."
                                        style={{
                                            minHeight: '300px'
                                        }}
                                    />
                                </div>
                            </div>
                            {errors.content && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.content}</p>
                                </div>
                            )}
                        </div>

                        {/* Ana Resim */}
                        <div>
                            <label className="block text-text font-semibold mb-2">
                                Ana Resim
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-brand/50 transition-colors">
                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/jpg"
                                    onChange={handleImageChange}
                                    className="hidden"
                                    id="image-upload"
                                />
                                <label htmlFor="image-upload" className="cursor-pointer">
                                    {imagePreview ? (
                                        <div className="space-y-4">
                                            <img
                                                src={imagePreview}
                                                alt="Önizleme"
                                                className="max-h-48 mx-auto rounded-lg"
                                            />
                                            <p className="text-sm text-text-secondary">Resmi değiştirmek için tıklayın</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className="w-16 h-16 bg-brand/10 rounded-lg flex items-center justify-center mx-auto">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-brand">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-text font-medium">Resim yüklemek için tıklayın</p>
                                                <p className="text-text-secondary text-sm">PNG ve JPG formatları desteklenir</p>
                                            </div>
                                        </div>
                                    )}
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                        {/* Yayın Ayarları */}
                <div className="bg-bg-surface rounded-lg border border-border p-6">
                    <h3 className="text-lg font-semibold text-text mb-6">Yayın Ayarları</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Durum */}
                        <div className="space-y-2">
                            <label className="block text-text font-semibold text-sm">
                                Durum
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <button
                                type="button"
                                onClick={() =>
                                    handleInputChange(
                                        'status',
                                        formData.status === '2' ? '1' : '2', // 2: Yayında, 1: Taslak
                                    )
                                }
                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-full border transition-all ${
                                    formData.status === '2'
                                        ? 'border-emerald-400 bg-emerald-50 text-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.25)]'
                                        : 'border-border bg-bg-surface-secondary text-text-secondary hover:border-emerald-300/70 hover:bg-emerald-50/40'
                                }`}
                            >
                                <span className="text-xs font-medium">
                                    {formData.status === '2' ? 'Blog yayında' : 'Taslak olarak kaydedilecek'}
                                </span>
                                <span
                                    className={`inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                        formData.status === '2' ? 'bg-emerald-500' : 'bg-gray-300'
                                    }`}
                                >
                                    <span
                                        className={`h-4 w-4 rounded-full bg-white shadow transform transition-transform ${
                                            formData.status === '2' ? 'translate-x-4' : 'translate-x-0.5'
                                        }`}
                                    />
                                </span>
                            </button>
                            {errors.status && (
                                <div className="flex items-center gap-2 mt-1.5">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="w-4 h-4 text-text-critical"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                                        />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.status}</p>
                                </div>
                            )}
                        </div>

                        {/* Kategori */}
                        <div className="space-y-2">
                            <label className="block text-text font-semibold text-sm">
                                Kategori
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <CustomDropdown
                                options={categoryOptions}
                                value={formData.categoryId}
                                onChange={(value) => handleInputChange('categoryId', value)}
                                placeholder={loadingCategory ? 'Kategoriler yükleniyor...' : 'Kategori seçiniz'}
                                className={errors.categoryId ? 'border-border-critical' : ''}
                            />
                            {errors.categoryId && (
                                <div className="flex items-center gap-2 mt-1.5">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="w-4 h-4 text-text-critical"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                                        />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.categoryId}</p>
                                </div>
                            )}
                        </div>

                        {/* Yazar */}
                        <div className="space-y-2">
                            <label className="block text-text font-semibold text-sm">
                                Yazar
                            </label>
                            <CustomDropdown
                                options={authorOptions}
                                value={formData.authorId}
                                onChange={(value) => handleInputChange('authorId', value)}
                                placeholder={loadingAuthors ? 'Yazarlar yükleniyor...' : 'Yazar seçiniz'}
                            />
                        </div>

                        {/* Primary Blog */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text tracking-wide uppercase flex items-center justify-between">
                                <span>Öne Çıkan Blog</span>
                                <span className="text-[11px] font-normal text-text-secondary">
                                    {formData.isPrimary ? 'Blog sayfasının en üstünde gösterilecek' : 'Standart liste blogu'}
                                </span>
                            </label>
                            <button
                                type="button"
                                onClick={() => handleInputChange('isPrimary', !formData.isPrimary)}
                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-full border transition-all ${
                                    formData.isPrimary
                                        ? 'border-brand bg-brand/10 text-brand shadow-[0_10px_25px_rgba(36,128,185,0.25)]'
                                        : 'border-border bg-bg-surface-secondary text-text-secondary hover:border-brand/50 hover:bg-brand/5'
                                }`}
                            >
                                <span className="text-xs font-medium">
                                    {formData.isPrimary ? 'Primary blog aktif' : 'Primary blog olarak işaretle'}
                                </span>
                                <span
                                    className={`inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                        formData.isPrimary ? 'bg-brand' : 'bg-gray-300'
                                    }`}
                                >
                                    <span
                                        className={`h-4 w-4 rounded-full bg-white shadow transform transition-transform ${
                                            formData.isPrimary ? 'translate-x-4' : 'translate-x-0.5'
                                        }`}
                                    />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* SEO Ayarları */}
                <div className="bg-bg-surface rounded-lg border border-border p-6">
                    <h3 className="text-lg font-semibold text-text mb-6">SEO Ayarları</h3>

                    <div className="space-y-6">
                        {/* Meta Başlık */}
                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="metaTitle">
                                Meta Başlık
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <AnimatedInput
                                id="metaTitle"
                                type="text"
                                placeholder="SEO için meta başlık girin"
                                value={formData.metaTitle}
                                onChange={(e) => handleInputChange('metaTitle', e.target.value)}
                                className={errors.metaTitle ? 'border-border-critical focus:border-border-critical' : ''}
                                autoComplete="off"
                            />
                            {errors.metaTitle && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.metaTitle}</p>
                                </div>
                            )}
                        </div>

                        {/* Meta Açıklama */}
                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="metaDescription">
                                Meta Açıklama
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <textarea
                                id="metaDescription"
                                placeholder="SEO için meta açıklama girin..."
                                value={formData.metaDescription}
                                onChange={(e) => handleInputChange('metaDescription', e.target.value)}
                                className={`w-full h-24 px-4 py-3 border rounded-lg resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.metaDescription ? 'border-border-critical focus:border-border-critical' : 'border-border focus:border-brand'
                                    }`}
                                autoComplete="off"
                            />
                            {errors.metaDescription && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.metaDescription}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Form Actions - STICKY */}
                <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg z-50 -mx-6 px-6 -mb-6 pb-6 pt-4">
                    <div className="flex items-center justify-end gap-4">
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="px-6 py-3 border border-border text-text-secondary hover:text-text hover:bg-bg-surface-secondary rounded-lg transition-colors font-medium"
                        >
                            İptal
                        </button>
                        <button
                            type="submit"
                            disabled={loading || !isFormValid()}
                            className={`
                                px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-out flex items-center gap-2
                                ${loading || !isFormValid()
                                    ? 'bg-button-bg-disabled text-text-disabled cursor-not-allowed'
                                    : 'bg-brand text-white hover:bg-brand/90 shadow-md hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99]'
                                }
                            `}
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Oluşturuluyor...
                                </>
                            ) : (
                                isEditMode ? 'Blog Güncelle' : 'Blog Oluştur'
                            )}
                        </button>
                    </div>
                </div>
            </form>

            {/* Status Modal */}
            <StatusModal
                open={modal.open}
                onClose={handleCloseModal}
                type={modal.type}
                title={modal.title}
                message={modal.message}
                autoClose={modal.type === 'success'}
                autoCloseTime={3000}
            />
        </div>
    );
};

export default NewContentPage;