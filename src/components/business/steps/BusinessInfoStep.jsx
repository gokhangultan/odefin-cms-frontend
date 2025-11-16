import React, { useState, useEffect } from 'react';
import AnimatedInput from '../../common/AnimatedInput';
import CustomDropdown from '../../common/CustomDropdown';
import TimePicker from '../../common/TimePicker';
import apiClient from '../../../services/apiClient';

const BusinessInfoStep = ({ data, onUpdate, onNext }) => {
    const [errors, setErrors] = useState({});
    const [cities, setCities] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [loadingCities, setLoadingCities] = useState(false);
    const [loadingDistricts, setLoadingDistricts] = useState(false);
    const [selectedCityId, setSelectedCityId] = useState(null);

    // Şehirleri yükle
    useEffect(() => {
        const fetchCities = async () => {
            try {
                setLoadingCities(true);
                const response = await apiClient.post('/business/cities-districts');
                console.log('Şehirler API Response:', response.data); // Debug için
                setCities(response.cities || []);
            } catch (error) {
                console.error('Şehirler yüklenirken hata:', error);
            } finally {
                setLoadingCities(false);
            }
        };

        fetchCities();
    }, []);

    // İlçeleri yükle (şehir seçildiğinde)
    useEffect(() => {
        const fetchDistricts = async () => {
            if (!selectedCityId) {
                setDistricts([]);
                return;
            }

            try {
                setLoadingDistricts(true);
                const response = await apiClient.post('/business/cities-districts', {
                    provinceId: selectedCityId
                });
                console.log('İlçeler API Response:', response.data); // Debug için
                setDistricts(response.districts || []);
            } catch (error) {
                console.error('İlçeler yüklenirken hata:', error);
                setDistricts([]);
            } finally {
                setLoadingDistricts(false);
            }
        };

        fetchDistricts();
    }, [selectedCityId]);

    const validateForm = () => {
        const newErrors = {};

        if (!data.businessName.trim()) {
            newErrors.businessName = 'İşletme adı gereklidir';
        }

        if (!data.managerName.trim()) {
            newErrors.managerName = 'Yetkili adı gereklidir';
        }

        if (!data.managerSurname.trim()) {
            newErrors.managerSurname = 'Yetkili soyadı gereklidir';
        }

        if (!data.city || !selectedCityId) {
            newErrors.city = 'Şehir seçiniz';
        }

        if (!data.district) {
            newErrors.district = 'İlçe seçiniz';
        }

        if (!data.courtCount || data.courtCount.trim() === '') {
            newErrors.courtCount = 'Saha sayısı gereklidir';
        } else if (isNaN(data.courtCount) || parseInt(data.courtCount) < 1 || parseInt(data.courtCount) > 50) {
            newErrors.courtCount = 'Saha sayısı 1-50 arasında olmalıdır';
        }

        if (!data.openingTime.trim()) {
            newErrors.openingTime = 'Açılış saati gereklidir';
        }

        if (!data.closingTime.trim()) {
            newErrors.closingTime = 'Kapanış saati gereklidir';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateForm()) {
            onNext();
        }
    };

    const handleInputChange = (field, value) => {
        onUpdate({ [field]: value });
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleCityChange = (cityName) => {
        // Şehir adından ID'yi bul
        const selectedCity = cities.find(city => city.ad === cityName);
        if (selectedCity) {
            setSelectedCityId(selectedCity.id);
            onUpdate({
                city: cityName,
                district: '',
                districtId: null
            }); // Şehir değiştiğinde ilçeyi sıfırla
        }
        if (errors.city) {
            setErrors(prev => ({ ...prev, city: '' }));
        }
    };

    const handleDistrictChange = (districtName) => {
        // İlçe adından ID'yi bul
        const selectedDistrict = districts.find(district => district.ad === districtName);
        if (selectedDistrict) {
            onUpdate({
                district: districtName,
                districtId: selectedDistrict.id
            });
        }
        if (errors.district) {
            setErrors(prev => ({ ...prev, district: '' }));
        }
    };

    // Form doldurulma durumunu hesapla
    const getFormCompletionPercentage = () => {
        const requiredFields = ['businessName', 'managerName', 'managerSurname', 'city', 'district', 'courtCount', 'openingTime', 'closingTime'];
        const filledFields = requiredFields.filter(field => {
            const value = data[field];
            return value && value.toString().trim() !== '';
        });
        return (filledFields.length / requiredFields.length) * 100;
    };

    const completionPercentage = getFormCompletionPercentage();
    const isFormPartiallyFilled = completionPercentage > 0;
    const isFormFullyFilled = completionPercentage === 100;

    return (
        <div className="relative border border-border px-14 rounded-md py-8 transition-all duration-500 overflow-hidden">
            {/* Progress Borders - tüm kenarlarda */}
            {/* Top Border - sol üstten sağa */}
            <div
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-brand to-brand/80 transition-all duration-500 ease-out"
                style={{ width: `${completionPercentage}%` }}
            />

            {/* Right Border - sağ üstten aşağıya */}
            <div
                className="absolute top-0 right-0 w-1 bg-gradient-to-b from-brand to-brand/80 transition-all duration-500 ease-out"
                style={{ height: `${completionPercentage}%` }}
            />

            {/* Bottom Border - sağ alttan sola */}
            <div
                className="absolute bottom-0 right-0 h-1 bg-gradient-to-l from-brand to-brand/80 transition-all duration-500 ease-out"
                style={{ width: `${completionPercentage}%` }}
            />

            {/* Left Border - sol alttan yukarıya */}
            <div
                className="absolute bottom-0 left-0 w-1 bg-gradient-to-t from-brand to-brand/80 transition-all duration-500 ease-out"
                style={{ height: `${completionPercentage}%` }}
            />

            {/* Background highlight - form dolduruldukça hafif brand rengi */}
            {isFormPartiallyFilled && (
                <div
                    className="absolute inset-0 bg-brand/2 transition-all duration-500 ease-out pointer-events-none"
                    style={{ width: `${completionPercentage}%` }}
                />
            )}
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand to-brand/80 rounded-2xl mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-text mb-2">İşletme Bilgileri</h2>
                <p className="text-text-secondary/70 text-sm max-w-md mx-auto">
                    İşletmenizin temel bilgilerini girin ve kayıt sürecini başlatın
                </p>
            </div>

            <div className="space-y-8">
                {/* İşletme Adı */}
                <div className="group">
                    <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                        İşletme Adı *
                    </label>
                    <AnimatedInput
                        type="text"
                        placeholder="İşletme adını girin"
                        value={data.businessName}
                        onChange={(e) => handleInputChange('businessName', e.target.value)}
                        className={`transition-all duration-200 ${errors.businessName ? 'border-red-500' : ''}`}
                    />
                    {errors.businessName && (
                        <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors.businessName}
                        </p>
                    )}
                </div>

                {/* Yetkili Adı ve Soyadı */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                            Yetkili Adı *
                        </label>
                        <AnimatedInput
                            type="text"
                            placeholder="Adınızı girin"
                            value={data.managerName}
                            onChange={(e) => handleInputChange('managerName', e.target.value)}
                            className={`transition-all duration-200 ${errors.managerName ? 'border-red-500' : ''}`}
                        />
                        {errors.managerName && (
                            <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.managerName}
                            </p>
                        )}
                    </div>

                    <div className="group">
                        <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                            Yetkili Soyadı *
                        </label>
                        <AnimatedInput
                            type="text"
                            placeholder="Soyadınızı girin"
                            value={data.managerSurname}
                            onChange={(e) => handleInputChange('managerSurname', e.target.value)}
                            className={`transition-all duration-200 ${errors.managerSurname ? 'border-red-500' : ''}`}
                        />
                        {errors.managerSurname && (
                            <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.managerSurname}
                            </p>
                        )}
                    </div>
                </div>

                {/* Şehir ve İlçe */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                            Şehir *
                        </label>
                        <CustomDropdown
                            options={cities.map(city => ({ value: city.ad, label: city.ad }))}
                            value={data.city}
                            onChange={handleCityChange}
                            className="w-full"
                            loading={loadingCities}
                            placeholder={loadingCities ? 'Yükleniyor...' : 'Şehir seçin'}
                        />
                        {errors.city && (
                            <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.city}
                            </p>
                        )}
                    </div>

                    <div className="group">
                        <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                            İlçe *
                        </label>
                        <CustomDropdown
                            options={districts.map(district => ({ value: district.ad, label: district.ad }))}
                            value={data.district}
                            onChange={handleDistrictChange}
                            className="w-full"
                            loading={loadingDistricts}
                            placeholder={loadingDistricts ? 'Yükleniyor...' : 'İlçe seçin'}
                            disabled={!selectedCityId}
                        />
                        {errors.district && (
                            <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.district}
                            </p>
                        )}
                    </div>
                </div>

                {/* Saha Sayısı */}
                <div className="group">
                    <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                        Saha Sayısı *
                    </label>
                    <AnimatedInput
                        type="number"
                        placeholder="Saha sayısını girin"
                        value={data.courtCount}
                        onChange={(e) => handleInputChange('courtCount', e.target.value)}
                        className={`transition-all duration-200 ${errors.courtCount ? 'border-red-500' : ''}`}
                        min="1"
                        max="50"
                    />
                    {errors.courtCount && (
                        <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors.courtCount}
                        </p>
                    )}
                </div>

                {/* Çalışma Saatleri */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-50">
                    <div className="group relative z-50">
                        <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                            Açılış Saati *
                        </label>
                        <TimePicker
                            placeholder="09:00"
                            value={data.openingTime}
                            onChange={(e) => handleInputChange('openingTime', e.target.value)}
                            className={`transition-all duration-200 ${errors.openingTime ? 'border-red-500' : ''}`}
                        />
                        {errors.openingTime && (
                            <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.openingTime}
                            </p>
                        )}
                    </div>

                    <div className="group relative z-50">
                        <label className="block text-sm font-semibold text-text mb-3 group-focus-within:text-brand transition-colors">
                            Kapanış Saati *
                        </label>
                        <TimePicker
                            placeholder="22:00"
                            value={data.closingTime}
                            onChange={(e) => handleInputChange('closingTime', e.target.value)}
                            className={`transition-all duration-200 ${errors.closingTime ? 'border-red-500' : ''}`}
                        />
                        {errors.closingTime && (
                            <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.closingTime}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Next Button */}
            <div className="flex justify-center mt-12 pt-6 border-t border-border/20">
                <button
                    onClick={handleNext}
                    disabled={!isFormFullyFilled}
                    className={`group relative px-12 py-4 rounded-xl text-base font-semibold transition-all duration-300 transform focus:outline-none focus:ring-4 ${isFormFullyFilled
                        ? 'bg-gradient-to-r from-brand to-brand/90 text-white hover:from-brand/90 hover:to-brand/80 hover:scale-105 hover:shadow-lg focus:ring-brand/20 cursor-pointer'
                        : 'bg-bg-surface-secondary text-text-disabled cursor-not-allowed opacity-50'
                        }`}
                >
                    <span className="flex items-center gap-2">
                        Devam Et
                        {isFormFullyFilled && (
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        )}
                    </span>
                </button>
            </div>
        </div>
    );
};

export default BusinessInfoStep;
