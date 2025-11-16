import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AnimatedInput from '../../components/common/AnimatedInput';
import BackButton from '../../components/common/BackButton';
import StatusModal from '../../components/common/StatusModal';
import AuthService from '../../services/AuthService';

const DetailUserPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('details'); // 'details' or 'password'

    // Form state'leri
    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        email: '',
        role: ''
    });

    const [originalData, setOriginalData] = useState({});
    
    // Şifre state
    const [passwordData, setPasswordData] = useState({
        newPassword: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});
    const [passwordErrors, setPasswordErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [modal, setModal] = useState({
        open: false,
        type: 'success',
        title: '',
        message: ''
    });

    useEffect(() => {
        fetchUserDetails();
    }, [id]);

    const fetchUserDetails = async () => {
        setLoading(true);
        try {
            const response = await AuthService.getUserInfo(id);
            if (response) {
                const userData = {
                    name: response.name || '',
                    surname: response.surname || '',
                    email: response.email || response.mail || '',
                    role: response.role || ''
                };
                setFormData(userData);
                setOriginalData(userData);
            }
        } catch (error) {
            console.error('Kullanıcı detayları alınamadı:', error);
            setModal({
                open: true,
                type: 'error',
                title: 'Hata',
                message: 'Kullanıcı bilgileri yüklenemedi'
            });
        } finally {
            setLoading(false);
        }
    };

    const hasFormChanged = () => {
        return JSON.stringify(formData) !== JSON.stringify(originalData);
    };

    const isFormValid = () => {
        return formData.name.trim() &&
            formData.surname.trim() &&
            formData.email.trim() &&
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
            formData.role.trim();
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handlePasswordChange = (field, value) => {
        setPasswordData(prev => ({ ...prev, [field]: value }));
        if (passwordErrors[field]) {
            setPasswordErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFormValid() || !hasFormChanged()) return;

        setLoading(true);
        try {
            await AuthService.updateUser(id, {
                name: formData.name,
                surname: formData.surname,
                role: formData.role
            });

            setModal({
                open: true,
                type: 'success',
                title: 'Kullanıcı Başarıyla Güncellendi',
                message: 'Kullanıcı bilgileri güncellendi'
            });
            setOriginalData(formData);
        } catch (error) {
            setModal({
                open: true,
                type: 'error',
                title: 'Kullanıcı Güncellenemedi',
                message: error.message || 'Bir hata oluştu'
            });
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setPasswordErrors({ confirmPassword: 'Şifreler eşleşmiyor' });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setPasswordErrors({ newPassword: 'Şifre en az 6 karakter olmalıdır' });
            return;
        }

        setPasswordLoading(true);
        try {
            await AuthService.changePassword(id, {
                password: passwordData.newPassword,
                passwordAgain: passwordData.confirmPassword
            });

            setModal({
                open: true,
                type: 'success',
                title: 'Şifre Başarıyla Değiştirildi',
                message: 'Kullanıcının şifresi güncellendi'
            });

            setPasswordData({
                newPassword: '',
                confirmPassword: ''
            });
        } catch (error) {
            setModal({
                open: true,
                type: 'error',
                title: 'Şifre Değiştirilemedi',
                message: error.message || 'Bir hata oluştu'
            });
        } finally {
            setPasswordLoading(false);
        }
    };

    const handleDelete = async () => {
        setDeleteLoading(true);
        try {
            await AuthService.deleteUser?.(id) || await fetch(`/user/delete-user`, {
                method: 'DELETE',
                body: JSON.stringify({ userId: parseInt(id) })
            });

            setShowDeleteModal(false);
            setModal({
                open: true,
                type: 'success',
                title: 'Kullanıcı Silindi',
                message: 'Kullanıcı başarıyla silindi'
            });

            setTimeout(() => navigate('/users'), 1500);
        } catch (error) {
            setModal({
                open: true,
                type: 'error',
                title: 'Kullanıcı Silinemedi',
                message: error.message || 'Bir hata oluştu'
            });
        } finally {
            setDeleteLoading(false);
        }
    };

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-text">Kullanıcı Düzenle</h1>
                    <p className="text-text-secondary">Kullanıcı bilgilerini düzenleyin</p>
                </div>
                <BackButton to="/users" />
            </div>

            {/* Tab Navigation */}
            <div className="bg-white rounded-lg border border-gray-200 mb-6">
                <div className="flex border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('details')}
                        className={`px-6 py-4 font-medium transition-colors relative ${
                            activeTab === 'details'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Kullanıcı Bilgileri
                        </div>
                    </button>
                    <button
                        onClick={() => setActiveTab('password')}
                        className={`px-6 py-4 font-medium transition-colors relative ${
                            activeTab === 'password'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            Şifre Değiştir
                        </div>
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                {activeTab === 'details' ? (
                    /* Kullanıcı Bilgileri Tab */
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <AnimatedInput
                                label="Ad"
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                required
                                error={errors.name}
                            />
                            <AnimatedInput
                                label="Soyad"
                                type="text"
                                value={formData.surname}
                                onChange={(e) => handleInputChange('surname', e.target.value)}
                                required
                                error={errors.surname}
                            />
                        </div>

                        <AnimatedInput
                            label="E-posta"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            required
                            disabled
                            error={errors.email}
                        />

                        <AnimatedInput
                            label="Rol"
                            type="text"
                            value={formData.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                            required
                            placeholder="Örn: Admin, Editor, Yazar"
                            error={errors.role}
                        />

                        {/* STICKY ACTION BUTTONS */}
                        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 -mx-6 px-6 -mb-6 pb-6 pt-4">
                            <div className="flex items-center justify-between">
                                {/* Sol - Kullanıcıyı Sil */}
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteModal(true)}
                                    className="px-6 py-3 border border-red-300 text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-400 rounded-lg transition-colors font-medium flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Kullanıcıyı Sil
                                </button>

                                {/* Sağ - İptal ve Güncelle */}
                                <div className="flex items-center gap-4">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/users')}
                                        className="px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                                    >
                                        İptal
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading || !isFormValid() || !hasFormChanged()}
                                        className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                                            loading || !isFormValid() || !hasFormChanged()
                                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                                        }`}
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
                        </div>
                    </form>
                ) : (
                    /* Şifre Değiştir Tab */
                    <form onSubmit={handlePasswordSubmit} className="space-y-6">
                        <div className="mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Şifre Değiştir</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {formData.name} {formData.surname} kullanıcısının şifresini değiştirin
                            </p>
                        </div>

                        <AnimatedInput
                            label="Yeni Şifre"
                            type="password"
                            value={passwordData.newPassword}
                            onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                            required
                            placeholder="Yeni şifre girin (min 6 karakter)"
                            error={passwordErrors.newPassword}
                        />

                        <AnimatedInput
                            label="Yeni Şifre (Tekrar)"
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                            required
                            placeholder="Yeni şifreyi tekrar girin"
                            error={passwordErrors.confirmPassword}
                        />

                        {/* Password Requirements */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className="flex items-start gap-2">
                                <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div className="text-sm text-blue-800">
                                    <p className="font-medium mb-1">Şifre Gereksinimleri:</p>
                                    <ul className="list-disc list-inside space-y-1">
                                        <li>En az 6 karakter uzunluğunda olmalı</li>
                                        <li>Her iki şifre alanı da eşleşmeli</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* STICKY ŞIFRE BUTONLARI */}
                        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 -mx-6 px-6 -mb-6 pb-6 pt-4">
                            <div className="flex items-center justify-end gap-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPasswordData({ newPassword: '', confirmPassword: '' });
                                        setPasswordErrors({});
                                    }}
                                    className="px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                                >
                                    Temizle
                                </button>
                                <button
                                    type="submit"
                                    disabled={passwordLoading || !passwordData.newPassword || !passwordData.confirmPassword}
                                    className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                                        passwordLoading || !passwordData.newPassword || !passwordData.confirmPassword
                                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                                    }`}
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
                        </div>
                    </form>
                )}
            </div>

            {/* Silme Onay Modalı */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl transform transition-all">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Kullanıcıyı Sil</h3>
                                <p className="text-gray-600 mb-6">
                                    <span className="font-medium">{formData.name} {formData.surname}</span> kullanıcısını silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
                                </p>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setShowDeleteModal(false)}
                                        disabled={deleteLoading}
                                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                                    >
                                        İptal
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleDelete}
                                        disabled={deleteLoading}
                                        className="flex-1 px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                                    >
                                        {deleteLoading ? (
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
                    </div>
                </div>
            )}

            {/* Status Modal */}
            <StatusModal
                open={modal.open}
                onClose={() => {
                    setModal({ ...modal, open: false });
                    if (modal.type === 'success' && activeTab === 'details') {
                        navigate('/users');
                    }
                }}
                type={modal.type}
                title={modal.title}
                message={modal.message}
                autoClose={modal.type === 'success'}
            />
        </div>
    );
};

export default DetailUserPage;

