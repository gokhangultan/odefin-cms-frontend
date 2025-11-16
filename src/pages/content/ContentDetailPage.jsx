import React, { useState, useEffect, useMemo, useRef } from 'react';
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

const ContentDetailPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    // Form state'leri
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        content: '',
        publicationStatus: '',
        categoriesId: '',
        authorId: '',
        isPrimary: false,
        metaTitle: '',
        metaDescription: ''
    });

    // Orijinal veriler (değişiklik kontrolü için)
    const [originalData, setOriginalData] = useState({
        title: '',
        slug: '',
        content: '',
        publicationStatus: '',
        categoriesId: '',
        authorId: '',
        isPrimary: false,
        metaTitle: '',
        metaDescription: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [modal, setModal] = useState({
        open: false,
        type: 'success',
        title: '',
        message: ''
    });
    const [deleteModal, setDeleteModal] = useState({
        open: false
    });

    // URL slug edit durumu
    const [isEditingSlug, setIsEditingSlug] = useState(false);

    // Quill editör referansı
    const quillRef = useRef(null);

    // API'den çekilen veriler
    const [statusOptions, setStatusOptions] = useState([]);
    const [loadingStatus, setLoadingStatus] = useState(true);
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [loadingCategory, setLoadingCategory] = useState(true);
    const [authorOptions, setAuthorOptions] = useState([]);
    const [loadingAuthors, setLoadingAuthors] = useState(true);

    // Blog detayını çek ve formu doldur
    const fetchBlogDetail = async () => {
        try {
            setLoading(true);
            setError(null);

            // Önce blog listesinden bu blog'u bul
            const response = await AuthService.getBlogList({
                page: 1,
                limit: 1000, // Tüm blogları çek
                sortBy: 'createdAt',
                sortOrder: 'DESC'
            });

            if (response.data) {
                const foundBlog = response.data.find(b => b.blogId.toString() === id);
                if (foundBlog) {
                    // Formu blog verisi ile doldur
                    const blogData = {
                        title: foundBlog.title || '',
                        slug: foundBlog.slug || '',
                        content: foundBlog.content || '',
                        publicationStatus: foundBlog.publicationStatus?.toString() || '',
                        categoriesId: foundBlog.categoriesId?.toString() || '',
                        authorId: foundBlog.authorId ? foundBlog.authorId.toString() : '',
                        isPrimary:
                            foundBlog.isPrimary === true ||
                            foundBlog.isPrimary === 1 ||
                            foundBlog.isPrimary === '1',
                        metaTitle: foundBlog.metaTitle || '',
                        metaDescription: foundBlog.metaDescription || ''
                    };

                    setFormData(blogData);
                    setOriginalData(blogData); // Orijinal veriyi de kaydet

                    // Resim varsa preview'ı ayarla
                    if (foundBlog.image) {
                        const imagePath = String(foundBlog.image).replace(/^\/+/, '');
                        const imageUrl = foundBlog.image?.startsWith('http')
                            ? foundBlog.image
                            : `https://cdn.odefin.com/${imagePath}`;
                        setImagePreview(imageUrl);
                    }
                } else {
                    setError('Blog bulunamadı');
                }
            }
        } catch (err) {
            console.error('Blog detayı alınamadı:', err);
            setError('Blog detayı yüklenemedi');
        } finally {
            setLoading(false);
        }
    };

    // Yayın durumu verilerini çek
    useEffect(() => {
        const fetchPublicationStatus = async () => {
            try {
                setLoadingStatus(true);
                const response = await AuthService.getPublicationStatusList();

                let statusData = [];
                if (response.data && Array.isArray(response.data)) {
                    statusData = response.data.map(item => ({
                        value: item.publicationStatusId.toString(),
                        label: item.value
                    }));
                } else if (Array.isArray(response)) {
                    statusData = response.map(item => ({
                        value: item.publicationStatusId.toString(),
                        label: item.value
                    }));
                }

                setStatusOptions(statusData);
            } catch (error) {
                console.error('Yayın durumu listesi alınamadı:', error);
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
                if (response?.data && Array.isArray(response.data)) {
                    categoryData = response.data;
                } else if (Array.isArray(response)) {
                    categoryData = response;
                }

                const options = categoryData.map((item) => ({
                    value: item.categoriesId.toString(),
                    label: item.name
                }));

                const orderedOptions = [...options].sort((a, b) => {
                    const indexA = CATEGORY_DISPLAY_ORDER.indexOf(a.label);
                    const indexB = CATEGORY_DISPLAY_ORDER.indexOf(b.label);
                    const safeA = indexA === -1 ? 999 : indexA;
                    const safeB = indexB === -1 ? 999 : indexB;
                    return safeA - safeB;
                });

                setCategoryOptions(orderedOptions);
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
            } catch (error) {
                console.error('Yazar listesi alınamadı:', error);
            } finally {
                setLoadingAuthors(false);
            }
        };

        fetchAuthors();
    }, []);

    useEffect(() => {
        if (id) {
            fetchBlogDetail();
        }
    }, [id]);

    // Input değişikliklerini handle et
    const handleInputChange = React.useCallback((field, value) => {
        setFormData(prev => {
            const newData = {
                ...prev,
                [field]: value
            };

            // URL slug otomatik oluştur (sadece title değişirse)
            if (field === 'title') {
                const slug = value
                    .toLowerCase()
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

    // Geri dön
    const handleCancel = () => {
        navigate('/content');
    };

    // Blog güncelleme işlemi
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('handleSubmit çağrıldı');

        // Validasyon
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Başlık zorunludur';
        if (!formData.slug.trim()) newErrors.slug = 'Slug zorunludur';
        if (!formData.content.trim()) newErrors.content = 'İçerik zorunludur';
        if (!formData.publicationStatus) newErrors.publicationStatus = 'Yayın durumu seçiniz';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            setLoading(true);
            setErrors({});

            // Sadece değişen alanları tespit et
            const changes = {};
            console.log('Form Data:', formData);
            console.log('Original Data:', originalData);

            // Başlık değişti mi?
            if (formData.title !== originalData.title) {
                changes.title = formData.title;
            }

            // Slug değişti mi?
            if (formData.slug !== originalData.slug) {
                changes.slug = formData.slug;
            }

            // İçerik değişti mi?
            if (formData.content !== originalData.content) {
                changes.content = formData.content;
            }

            // Yayın durumu değişti mi?
            if (formData.publicationStatus !== originalData.publicationStatus) {
                changes.publicationStatus = formData.publicationStatus;
            }

            // Kategori değişti mi?
            if (formData.categoriesId !== originalData.categoriesId) {
                changes.categoriesId = formData.categoriesId;
            }

            // Yazar değişti mi?
            if (formData.authorId !== originalData.authorId) {
                changes.authorId = formData.authorId;
            }

            // Primary durumu değişti mi?
            if (formData.isPrimary !== originalData.isPrimary) {
                changes.isPrimary = formData.isPrimary ? '1' : '0';
            }

            // Meta title değişti mi?
            if (formData.metaTitle !== originalData.metaTitle) {
                changes.metaTitle = formData.metaTitle;
            }

            // Meta description değişti mi?
            if (formData.metaDescription !== originalData.metaDescription) {
                changes.metaDescription = formData.metaDescription;
            }

            // Resim değişti mi?
            if (selectedImage) {
                changes.image = selectedImage;
            }

            console.log('Tespit edilen değişiklikler:', changes);

            // Hiçbir değişiklik yoksa uyarı ver
            if (Object.keys(changes).length === 0) {
                setModal({
                    open: true,
                    type: 'warning',
                    title: 'Değişiklik Yok',
                    message: 'Herhangi bir değişiklik yapmadınız.'
                });
                return;
            }

            // FormData oluştur - sadece değişen alanları ekle
            const submitData = new FormData();
            submitData.append('blogId', id);

            // Değişen alanları ekle
            Object.keys(changes).forEach(key => {
                if (key === 'image') {
                    submitData.append('image', changes[key]);
                } else {
                    submitData.append(key, changes[key]);
                }
            });

            // API'ye güncelleme isteği gönder
            console.log('API isteği gönderiliyor...');
            const response = await AuthService.updateBlog(submitData);
            console.log('API yanıtı:', response);

            setModal({
                open: true,
                type: 'success',
                title: 'Blog Güncellendi',
                message: 'Blog başarıyla güncellendi.'
            });

            // Başarılı güncelleme sonrası listeye yönlendir
            setTimeout(() => {
                navigate('/content');
            }, 2000);

        } catch (err) {
            console.error('Blog güncelleme hatası:', err);
            setModal({
                open: true,
                type: 'error',
                title: 'Güncelleme Hatası',
                message: 'Blog güncellenirken bir hata oluştu. Lütfen tekrar deneyin.'
            });
        } finally {
            setLoading(false);
        }
    };

    // Modal kapat
    const handleCloseModal = () => {
        setModal(prev => ({ ...prev, open: false }));
    };

    // Silme modal'ını aç
    const handleDeleteClick = () => {
        setDeleteModal({ open: true });
    };

    // Silme modal'ını kapat
    const handleCloseDeleteModal = () => {
        setDeleteModal({ open: false });
    };

    // Blog silme işlemi
    const handleDeleteConfirm = async () => {
        try {
            setLoading(true);

            // API'ye silme isteği gönder
            const response = await AuthService.deleteBlog(id);
            console.log('Silme API yanıtı:', response);

            setModal({
                open: true,
                type: 'success',
                title: 'Blog Silindi',
                message: 'Blog başarıyla silindi.'
            });

            setDeleteModal({ open: false });

            // Başarılı silme sonrası listeye yönlendir
            setTimeout(() => {
                navigate('/content');
            }, 2000);

        } catch (err) {
            console.error('Blog silme hatası:', err);
            setModal({
                open: true,
                type: 'error',
                title: 'Silme Hatası',
                message: 'Blog silinirken bir hata oluştu. Lütfen tekrar deneyin.'
            });
            setDeleteModal({ open: false });
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="w-full">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-text">Blog Düzenle</h1>
                        <p className="text-text-secondary">Blog verileri yükleniyor...</p>
                    </div>
                    <BackButton to="/content" />
                </div>

                <div className="flex items-center justify-center py-12">
                    <div className="flex items-center gap-3">
                        <svg className="animate-spin w-6 h-6 text-brand" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span className="text-text-secondary">Yükleniyor...</span>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-text">Blog Düzenle</h1>
                        <p className="text-text-secondary">Blog verileri yüklenemedi</p>
                    </div>
                    <BackButton to="/content" />
                </div>

                <div className="text-center py-12">
                    <div className="text-text-critical mb-4">{error}</div>
                    <button
                        onClick={fetchBlogDetail}
                        className="px-4 py-2 bg-brand text-white rounded-lg hover:bg-brand/90 transition-colors"
                    >
                        Tekrar Dene
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Page Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-text">Blog Düzenle</h1>
                    <p className="text-text-secondary">Mevcut blog yazısını düzenleyin</p>
                </div>
                <BackButton to="/content" />
            </div>

            <form className="space-y-8" autoComplete="off" onSubmit={handleSubmit}>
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
                            <div className={`transition-colors ${errors.content ? 'error' : ''}`}>
                                <div className="quill-editor-wrapper">
                                    <ReactQuill
                                        ref={quillRef}
                                        key="quill-editor"
                                        theme="snow"
                                        value={formData.content}
                                        onChange={(value) => handleInputChange('content', value)}
                                        modules={quillModules}
                                        formats={quillFormats}
                                        placeholder="Blog içeriğinizi buraya yazın..."
                                        style={{
                                            minHeight: '300px'
                                        }}
                                        preserveWhitespace={true}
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
                            <label className="block text-text font-semibold text-sm" htmlFor="status">
                                Durum
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <button
                                type="button"
                                onClick={() =>
                                    handleInputChange(
                                        'publicationStatus',
                                        formData.publicationStatus === '2' ? '1' : '2', // 2: Yayında, 1: Taslak
                                    )
                                }
                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-full border transition-all ${
                                    formData.publicationStatus === '2'
                                        ? 'border-emerald-400 bg-emerald-50 text-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.25)]'
                                        : 'border-border bg-bg-surface-secondary text-text-secondary hover:border-emerald-300/70 hover:bg-emerald-50/40'
                                }`}
                            >
                                <span className="text-xs font-medium">
                                    {formData.publicationStatus === '2'
                                        ? 'Blog yayında'
                                        : 'Taslak olarak kaydedilecek'}
                                </span>
                                <span
                                    className={`inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                        formData.publicationStatus === '2' ? 'bg-emerald-500' : 'bg-gray-300'
                                    }`}
                                >
                                    <span
                                        className={`h-4 w-4 rounded-full bg-white shadow transform transition-transform ${
                                            formData.publicationStatus === '2'
                                                ? 'translate-x-4'
                                                : 'translate-x-0.5'
                                        }`}
                                    />
                                </span>
                            </button>
                            {errors.publicationStatus && (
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
                                    <p className="text-text-critical text-sm">{errors.publicationStatus}</p>
                                </div>
                            )}
                        </div>

                        {/* Kategori */}
                        <div className="space-y-2">
                            <label className="block text-text font-semibold text-sm">
                                Kategori
                            </label>
                            <CustomDropdown
                                options={categoryOptions}
                                value={formData.categoriesId}
                                onChange={(value) => handleInputChange('categoriesId', value)}
                                placeholder={loadingCategory ? 'Kategoriler yükleniyor...' : 'Kategori seçiniz'}
                            />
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
                    <div className="flex items-center justify-between">
                        {/* Sol taraf - Silme butonu */}
                        <button
                            type="button"
                            onClick={handleDeleteClick}
                            disabled={loading}
                            className="px-6 py-3 border border-red-300 text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-400 rounded-lg transition-colors font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                            Blog Sil
                        </button>

                        {/* Sağ taraf - İptal ve Güncelle butonları */}
                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="px-6 py-3 border border-border text-text-secondary hover:text-text hover:bg-bg-surface-secondary rounded-lg transition-colors font-medium"
                            >
                                İptal
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className={`
                                    px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-out flex items-center gap-2
                                    ${loading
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
                                        Güncelleniyor...
                                    </>
                                ) : (
                                    'Blog Güncelle'
                                )}
                            </button>
                        </div>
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

            {/* Silme Onay Modal */}
            {deleteModal.open && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-600">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">Blog Sil</h3>
                                <p className="text-sm text-gray-500">Bu işlem geri alınamaz</p>
                            </div>
                        </div>

                        <p className="text-gray-700 mb-6">
                            "<strong>{formData.title}</strong>" başlıklı blog yazısını silmek istediğinizden emin misiniz?
                            Bu işlem geri alınamaz ve blog kalıcı olarak silinecektir.
                        </p>

                        <div className="flex items-center justify-end gap-3">
                            <button
                                onClick={handleCloseDeleteModal}
                                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                            >
                                İptal
                            </button>
                            <button
                                onClick={handleDeleteConfirm}
                                disabled={loading}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Siliniyor...
                                    </>
                                ) : (
                                    'Evet, Sil'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContentDetailPage;
