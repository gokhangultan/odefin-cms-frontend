import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AnimatedInput from '../../components/common/AnimatedInput';
import BackButton from '../../components/common/BackButton';
import StatusModal from '../../components/common/StatusModal';
import AuthService from '../../services/AuthService';

const DetailUserPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    // Form state'leri
    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        email: '',
        role: ''
    });

    // Orijinal veriyi sakla (karşılaştırma için)
    const [originalData, setOriginalData] = useState({
        name: '',
        surname: '',
        email: '',
        role: ''
    });

    // Şifre değiştirme state'leri
    const [passwordData, setPasswordData] = useState({
        newPassword: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});
    const [passwordErrors, setPasswordErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [error, setError] = useState('');
    const [modal, setModal] = useState({
        open: false,
        type: 'success',
        title: '',
        message: ''
    });

  // Avatar state
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');

    // Kullanıcı detaylarını çek
    const fetchUserDetails = async () => {
        setLoading(true);
        setError('');

        try {
            const userData = await AuthService.getUserInfo(id);
            console.log('User Data:', userData); // Debug için

            const userInfo = {
                name: userData.name,
                surname: userData.surname,
                email: userData.email,
                role: userData.role
            };

            setFormData(userInfo);
            setOriginalData(userInfo); // Orijinal veriyi sakla
        } catch (err) {
            console.error('Kullanıcı detayları hatası:', err);
            setError(err.message || 'Kullanıcı detayları yüklenirken hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    // Component mount olduğunda veri çek
    useEffect(() => {
        if (id) {
            fetchUserDetails();
        }
    }, [id]);

    // Form validasyonu
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Ad gereklidir';
        }

        if (!formData.surname.trim()) {
            newErrors.surname = 'Soyad gereklidir';
        }

        // Email artık değiştirilemediği için validasyon yok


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
            formData.role.trim();
    };

    // Form değişiklik var mı kontrol et
    const hasFormChanged = () => {
        return (
            formData.name !== originalData.name ||
            formData.surname !== originalData.surname ||
            formData.role !== originalData.role ||
            !!avatarFile
        );
    };

    // Şifre validasyonu
    const validatePassword = () => {
        const newErrors = {};

        if (!passwordData.newPassword.trim()) {
            newErrors.newPassword = 'Yeni şifre gereklidir';
        } else if (passwordData.newPassword.length < 6) {
            newErrors.newPassword = 'Yeni şifre en az 6 karakter olmalıdır';
        }

        if (!passwordData.confirmPassword.trim()) {
            newErrors.confirmPassword = 'Şifre tekrarı gereklidir';
        } else if (passwordData.newPassword !== passwordData.confirmPassword) {
            newErrors.confirmPassword = 'Şifreler eşleşmiyor';
        }

        setPasswordErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Şifre formu geçerli mi kontrol et
    const isPasswordFormValid = () => {
        return passwordData.newPassword.trim() &&
            passwordData.confirmPassword.trim() &&
            passwordData.newPassword.length >= 6 &&
            passwordData.newPassword === passwordData.confirmPassword;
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

    // Avatar seçimi
    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAvatarFile(file);

        const reader = new FileReader();
        reader.onload = (event) => {
            if (typeof event.target?.result === 'string') {
                setAvatarPreview(event.target.result);
            }
        };
        reader.readAsDataURL(file);
    };

    // Şifre input değişikliklerini handle et
    const handlePasswordChange = (field, value) => {
        setPasswordData(prev => ({
            ...prev,
            [field]: value
        }));

        // Hata varsa temizle
        if (passwordErrors[field]) {
            setPasswordErrors(prev => ({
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
            console.log('Kullanıcı güncelleme verisi:', formData);

            // API'ye kullanıcı güncelleme isteği gönder
            const response = await AuthService.updateUser(id, {
                name: formData.name,
                surname: formData.surname,
                role: formData.role
            });

            console.log('Güncelleme response:', response);

            // Avatar seçildiyse ayrı endpoint ile yükle
            if (avatarFile) {
                try {
                    await AuthService.updateUserAvatar(id, avatarFile);
                } catch (avatarErr) {
                    console.error('Avatar güncelleme hatası:', avatarErr);
                }
            }

            // Başarılı modal göster
            setModal({
                open: true,
                type: 'success',
                title: 'Kullanıcı Başarıyla Güncellendi',
                message: `${formData.name} ${formData.surname} kullanıcısı başarıyla güncellendi.`
            });

            // Orijinal veriyi güncelle (yeni değerlerle)
            setOriginalData({
                name: formData.name,
                surname: formData.surname,
                email: formData.email,
                role: formData.role
            });
            setAvatarFile(null);

        } catch (err) {
            console.error('Kullanıcı güncelleme hatası:', err);

            // Hata modal göster
            setModal({
                open: true,
                type: 'error',
                title: 'Kullanıcı Güncellenemedi',
                message: err.message || 'Kullanıcı güncellenirken bir hata oluştu. Lütfen tekrar deneyin.'
            });
        } finally {
            setLoading(false);
        }
    };

    // Şifre değiştirme submit
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (!validatePassword()) {
            return;
        }

        setPasswordLoading(true);

        try {
            console.log('Şifre değiştirme verisi:', passwordData);

            // API'ye şifre değiştirme isteği gönder
            const response = await AuthService.changePassword(id, {
                password: passwordData.newPassword,
                passwordAgain: passwordData.confirmPassword
            });

            console.log('Şifre değiştirme response:', response);

            // Başarılı modal göster
            setModal({
                open: true,
                type: 'success',
                title: 'Şifre Başarıyla Değiştirildi',
                message: 'Kullanıcı şifresi başarıyla güncellendi.'
            });

            // Şifre formunu temizle
            setPasswordData({
                newPassword: '',
                confirmPassword: ''
            });

        } catch (err) {
            console.error('Şifre değiştirme hatası:', err);

            // Hata modal göster
            setModal({
                open: true,
                type: 'error',
                title: 'Şifre Değiştirilemedi',
                message: err.message || 'Şifre değiştirilirken bir hata oluştu. Lütfen tekrar deneyin.'
            });
        } finally {
            setPasswordLoading(false);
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

    if (loading && !formData.name) {
        return (
            <div className="w-full flex items-center justify-center min-h-[400px]">
                <div className="flex items-center gap-3">
                    <svg className="animate-spin w-6 h-6" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-text-secondary">Kullanıcı detayları yükleniyor...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Page Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-text">Kullanıcı Detayı</h1>
                    <p className="text-text-secondary">
                        Kullanıcı detaylarını görüntüleyin ve düzenleyin
                    </p>
                </div>
                <BackButton to="/users" />
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-red-600">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                        <p className="text-red-600 text-sm font-medium">{error}</p>
                    </div>
                </div>
            )}

            {/* Form */}
            <div className="bg-bg-surface rounded-lg border border-border p-6">
                <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">
                    {/* Avatar */}
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border border-border">
                                {avatarPreview ? (
                                    <img src={avatarPreview} alt="Avatar önizleme" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-xl font-semibold text-gray-500">
                                        {formData.name?.[0] || 'K'}
                                    </span>
                                )}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-text">Profil Resmi</p>
                                <p className="text-xs text-text-secondary mb-2">
                                    Kullanıcının panelde gözükecek avatarını yükleyin.
                                </p>
                                <label className="inline-flex items-center px-3 py-2 border border-border rounded-lg text-xs font-medium text-text hover:bg-bg-surface-secondary cursor-pointer">
                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/jpg"
                                        className="hidden"
                                        onChange={handleAvatarChange}
                                    />
                                    Resim Seç
                                </label>
                            </div>
                        </div>
                    </div>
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
                            <span className="text-text-secondary text-sm ml-1">(Değiştirilemez)</span>
                        </label>
                        <AnimatedInput
                            id="email"
                            type="email"
                            placeholder="ornek@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="bg-gray-50 text-gray-500 cursor-not-allowed"
                            autoComplete="off"
                            disabled
                        />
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
                                disabled={loading || !isFormValid() || !hasFormChanged()}
                                className={`
                                           px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-out flex items-center gap-2
                                           ${loading || !isFormValid() || !hasFormChanged()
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
                                    'Kullanıcıyı Güncelle'
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Şifre Değiştirme Bölümü */}
            <div className="bg-bg-surface rounded-lg border border-border p-6 mt-6">
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-text">Şifre Değiştir</h3>
                    <p className="text-text-secondary text-sm mt-1">
                        Kullanıcının şifresini değiştirmek için aşağıdaki alanları doldurun
                    </p>
                </div>

                <form onSubmit={handlePasswordSubmit} className="space-y-6" autoComplete="off">
                    {/* Yeni Şifre ve Şifre Tekrarı */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="newPassword">
                                Şifre
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <AnimatedInput
                                id="newPassword"
                                type="password"
                                placeholder="Şifrenizi girin"
                                value={passwordData.newPassword}
                                onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                                className={passwordErrors.newPassword ? 'border-border-critical focus:border-border-critical' : ''}
                                autoComplete="new-password"
                            />
                            {passwordErrors.newPassword && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{passwordErrors.newPassword}</p>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-text font-semibold mb-2" htmlFor="confirmPassword">
                                Şifre Tekrarı
                                <span className="text-text-critical ml-1">*</span>
                            </label>
                            <AnimatedInput
                                id="confirmPassword"
                                type="password"
                                placeholder="Şifrenizi tekrar girin"
                                value={passwordData.confirmPassword}
                                onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                                className={passwordErrors.confirmPassword ? 'border-border-critical focus:border-border-critical' : ''}
                                autoComplete="new-password"
                            />
                            {passwordErrors.confirmPassword && (
                                <div className="flex items-center gap-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-text-critical">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                    <p className="text-text-critical text-sm">{passwordErrors.confirmPassword}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Şifre Değiştirme Butonu */}
                    <div className="flex items-center justify-end pt-6 border-t border-border">
                        <button
                            type="submit"
                            disabled={passwordLoading || !isPasswordFormValid()}
                            className={`
                                px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-out flex items-center gap-2
                                ${passwordLoading || !isPasswordFormValid()
                                    ? 'bg-button-bg-disabled text-text-disabled cursor-not-allowed'
                                    : 'bg-amber-500 text-white hover:bg-amber-600 shadow-md hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99]'
                                }
                            `}
                        >
                            {passwordLoading ? (
                                <>
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Değiştiriliyor...
                                </>
                            ) : (
                                'Şifreyi Değiştir'
                            )}
                        </button>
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

export default DetailUserPage;