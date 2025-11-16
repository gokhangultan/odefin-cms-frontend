import React, { useState } from 'react';

const ConfirmationStep = ({ data, onUpdate, onSubmit, onPrevious, loading = false, error = null }) => {
    const [errors, setErrors] = useState({});
    const [profileImage, setProfileImage] = useState(null);
    const [businessImages, setBusinessImages] = useState([]);

    const validateForm = () => {
        // Artık sadece fotoğraf yükleme zorunlu değil, her zaman geçerli
        return true;
    };

    const handleSubmit = () => {
        if (validateForm()) {
            onSubmit();
        }
    };

    const handleCheckboxChange = (field, checked) => {
        onUpdate({ [field]: checked });
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleProfileImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setProfileImage(file);
            onUpdate({ profileImage: file });
        }
    };

    const handleBusinessImageUpload = (event) => {
        const files = Array.from(event.target.files);
        if (files.length > 0) {
            const newImages = [...businessImages, ...files].slice(0, 4); // Maksimum 4 fotoğraf
            setBusinessImages(newImages);
            onUpdate({ businessImages: newImages });
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        const files = Array.from(event.dataTransfer.files);
        if (files.length > 0) {
            const newImages = [...businessImages, ...files].slice(0, 4);
            setBusinessImages(newImages);
            onUpdate({ businessImages: newImages });
        }
    };

    const handleProfileDrop = (event) => {
        event.preventDefault();
        const files = Array.from(event.dataTransfer.files);
        if (files.length > 0) {
            const file = files[0];
            setProfileImage(file);
            onUpdate({ profileImage: file });
        }
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    const removeBusinessImage = (index) => {
        const newImages = businessImages.filter((_, i) => i !== index);
        setBusinessImages(newImages);
        onUpdate({ businessImages: newImages });
    };

    return (
        <div className="w-full px-4 py-6">
            {/* Ana Başlık */}


            {/* Ana İçerik - Profil Üstte, Kutular Altta */}
            <div className="w-full">

                {/* Profil Fotoğrafı - Üstte Ortalanmış */}
                <div className="flex flex-col items-center mb-8">
                    <div className="relative group mb-3">
                        <label
                            className="w-24 h-24 bg-bg-surface-secondary rounded-full flex items-center justify-center cursor-pointer hover:bg-bg-surface-secondary/80 hover:scale-105 hover:border-brand/50 transition-all duration-200 border border-dashed border-border shadow-sm hover:shadow-md group relative overflow-hidden"
                            onDrop={handleProfileDrop}
                            onDragOver={handleDragOver}
                        >
                            {profileImage ? (
                                <img
                                    src={URL.createObjectURL(profileImage)}
                                    alt="Profil"
                                    className="w-full h-full object-cover rounded-full"
                                />
                            ) : (
                                <svg className="w-8 h-8 text-text-disabled group-hover:text-brand transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            )}
                            {profileImage && (
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setProfileImage(null);
                                        onUpdate({ profileImage: null });
                                    }}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                                >
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleProfileImageUpload}
                                className="hidden"
                            />
                        </label>
                    </div>
                    <p className="text-sm font-medium text-text-secondary">
                        Profil Fotoğrafı
                    </p>
                </div>

                {/* İşletme Fotoğrafları - 4 Kare Altta */}
                <div>
                    <h2 className="text-lg font-bold text-text mb-4">
                        Fotoğraflar
                    </h2>
                    <p className="text-text-secondary mb-6 text-sm">
                        Profil fotoğrafı ve işletme fotoğraflarını ekleyin (Maksimum 4 işletme fotoğrafı)
                    </p>

                </div>
                <div className="grid grid-cols-4 gap-1">
                    {Array.from({ length: 4 }, (_, index) => {
                        const image = businessImages[index];
                        return (
                            <div key={index} className="relative group">
                                {image ? (
                                    // Mevcut fotoğraf
                                    <div className="aspect-square bg-bg-surface-secondary rounded-sm flex items-center justify-center overflow-hidden hover:scale-105 transition-transform duration-200 shadow-sm hover:shadow-md">
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt={`İşletme ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                        <button
                                            onClick={() => removeBusinessImage(index)}
                                            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                                        >
                                            <svg className="w-1.5 h-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                ) : (
                                    // Boş kare - sürükle bırak alanı
                                    <label
                                        className="aspect-square bg-bg-surface-secondary rounded-sm flex items-center justify-center cursor-pointer hover:bg-bg-surface-secondary/80 hover:scale-105 hover:border-brand/50 transition-all duration-200 border border-dashed border-border shadow-sm hover:shadow-md"
                                        onDrop={handleDrop}
                                        onDragOver={handleDragOver}
                                    >
                                        <div className="text-center">
                                            <svg className="w-3 h-3 text-text-disabled mx-auto group-hover:text-brand transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            onChange={handleBusinessImageUpload}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Alt Bilgi ve Buton */}
            <div className="mt-6 text-center">
                <p className="text-text-secondary text-xs mb-4">
                    Profiliniz oluşturulduğunda herkese görünür olacaktır.
                </p>

                {/* Error Message */}
                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-600 text-sm">{error}</p>
                    </div>
                )}

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className={`px-8 py-3 rounded-lg font-medium text-sm transition-all duration-300 flex items-center gap-2 mx-auto ${loading
                        ? 'bg-bg-surface-secondary text-text-disabled cursor-not-allowed'
                        : 'bg-brand text-white hover:bg-brand/90 shadow-lg hover:shadow-xl transform hover:scale-105'
                        }`}
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Kaydediliyor...
                        </>
                    ) : (
                        'Kaydı Tamamla'
                    )}
                </button>
            </div>
        </div>
    );
};

export default ConfirmationStep;
