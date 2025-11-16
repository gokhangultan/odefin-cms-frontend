import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedInput from '../../components/common/AnimatedInput';
import BackButton from '../../components/common/BackButton';
import StatusModal from '../../components/common/StatusModal';
import AuthService from '../../services/AuthService';

const NewUserPage = () => {
    const navigate = useNavigate();

    // Form state'leri
    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        email: '',
        password: '',
        role: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modal, setModal] = useState({
        open: false,
        type: 'success',
        title: '',
        message: ''
    });


    // Form validasyonu
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Ad gereklidir';
        }

        if (!formData.surname.trim()) {
            newErrors.surname = 'Soyad gereklidir';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'E-posta gereklidir';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Geçerli bir e-posta adresi girin';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Şifre gereklidir';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Şifre en az 6 karakter olmalıdır';
        }

        if (!formData.role.trim()) {
            newErrors.role = 'Rol gereklidir';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Form tam dolu mu kontrol et
    const isFormValid = () => {
        return formData.name.trim() &&
            formData.surname.trim() &&
            formData.email.trim() &&
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
            formData.password.trim() &&
            formData.password.length >= 6 &&
            formData.role.trim();
    };

    // Input değişikliklerini handle et
    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));

        // Hata varsa temizle
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    };

    // Form submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError('');

        try {
            console.log('Yeni kullanıcı verisi:', formData);

            // API'ye kullanıcı oluşturma isteği gönder
            const response = await AuthService.createUser({
                name: formData.name,
                surname: formData.surname,
                email: formData.email,
                password: formData.password,
                role: formData.role
            });

            console.log('Kullanıcı oluşturma response:', response);

            // Başarılı modal göster
            setModal({
                open: true,
                type: 'success',
                title: 'Kullanıcı Başarıyla Oluşturuldu',
                message: `${formData.name} ${formData.surname} kullanıcısı başarıyla sisteme eklendi.`
            });

            // Formu temizle
            setFormData({
                name: '',
                surname: '',
                email: '',
                password: '',
                role: ''
            });

        } catch (err) {
            console.error('Kullanıcı ekleme hatası:', err);

            // Hata modal göster
            setModal({
                open: true,
                type: 'error',
                title: 'Kullanıcı Oluşturulamadı',
                message: err.message || 'Kullanıcı eklenirken bir hata oluştu. Lütfen tekrar deneyin.'
            });
        } finally {
            setLoading(false);
        }
    };

    // Geri dön
    const handleCancel = () => {
        navigate('/users');
    };

    // Modal kapat
    const handleCloseModal = () => {
        setModal(prev => ({ ...prev, open: false }));

        // Eğer success modal'ı ise kullanıcı listesine yönlendir
        if (modal.type === 'success') {
            navigate('/users');
        }
    };

    return (
        <div className="w-full ">
            {/* Page Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-text">Yeni Kullanıcı Ekle</h1>
                    <p className="text-text-secondary">
                        Sisteme yeni bir kullanıcı ekleyin
                    </p>
                </div>
                <BackButton to="/users" />
            </div>

            {/* Form */}
            <div className="bg-bg-surface rounded-lg border border-border p-6">
                <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">
                    {/* Ad ve Soyad */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="name">
                                Ad
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <AnimatedInput
                                id="name"
                                type="text"
                                placeholder="Adınızı girin"
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                className={errors.name ? 'border-border-critical focus:border-border-critical' : ''}
                                autoComplete="off"
                            />
                            {errors.name && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.name}</p>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="surname">
                                Soyad
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <AnimatedInput
                                id="surname"
                                type="text"
                                placeholder="Soyadınızı girin"
                                value={formData.surname}
                                onChange={(e) => handleInputChange('surname', e.target.value)}
                                className={errors.surname ? 'border-border-critical focus:border-border-critical' : ''}
                                autoComplete="off"
                            />
                            {errors.surname && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{errors.surname}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* E-posta */}
                    <div>
                        <label className="block text-text font-semibold mb-2" htmlFor="email">
                            E-posta
                            <span className="text-text-critical ml-1">*</span>
                        </label>
                        <AnimatedInput
                            id="email"
                            type="email"
                            placeholder="ornek@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className={errors.email ? 'border-border-critical focus:border-border-critical' : ''}
                            autoComplete="off"
                        />
                        {errors.email && (
                            <div className="flex items-center gap-2 mt-2">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                                <p className="text-text-critical text-sm">{errors.email}</p>
                            </div>
                        )}
                    </div>

                    {/* Şifre */}
                    <div>
                        <label className="block text-text font-semibold mb-2" htmlFor="password">
                            Şifre
                            <span className="text-text-critical ml-1">*</span>
                        </label>
                        <AnimatedInput
                            id="password"
                            type="password"
                            placeholder="En az 6 karakter"
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            className={errors.password ? 'border-border-critical focus:border-border-critical' : ''}
                            autoComplete="new-password"
                        />
                        {errors.password && (
                            <div className="flex items-center gap-2 mt-2">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                                <p className="text-text-critical text-sm">{errors.password}</p>
                            </div>
                        )}
                    </div>

                    {/* Rol */}
                    <div>
                        <label className="block text-text font-semibold mb-2" htmlFor="role">
                            Rol
                            <span className="text-text-critical ml-1">*</span>
                        </label>
                        <AnimatedInput
                            id="role"
                            type="text"
                            placeholder="Rol adını girin (örn: Admin, Editor, User)"
                            value={formData.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                            className={errors.role ? 'border-border-critical focus:border-border-critical' : ''}
                            autoComplete="off"
                        />
                        {errors.role && (
                            <div className="flex items-center gap-2 mt-2">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                                <p className="text-text-critical text-sm">{errors.role}</p>
                            </div>
                        )}
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="p-4 bg-bg-surface-critical/10 border border-border-critical rounded-lg">
                            <div className="flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-text-critical">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                                <p className="text-text-critical text-sm font-medium">{error}</p>
                            </div>
                        </div>
                    )}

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
                                        Ekleniyor...
                                    </>
                                ) : (
                                    'Kullanıcı Ekle'
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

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

export default NewUserPage;