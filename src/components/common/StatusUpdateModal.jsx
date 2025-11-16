import React, { useState, useEffect } from "react";
import StatusBadge from "./StatusBadge";
import CloseIcon from "../../assets/icons/close.svg";

const StatusUpdateModal = ({ open, onClose, onSave, companyName, foundationDate, status, companyLogo }) => {
    // İlk açılışta status 8 ise hiçbir radio seçili olmasın, değilse mevcut status seçili olsun
    const [selectedStatus, setSelectedStatus] = useState(status === 8 ? null : status);

    // Seçim değiştiğinde buton aktifliği için
    const isSaveDisabled = selectedStatus === null || selectedStatus === status;

    useEffect(() => {
        setSelectedStatus(status === 8 ? null : status);
    }, [status, open]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
            <div className="bg-white rounded-[12px] shadow-lg w-full max-w-[500px] p-0 relative animate-fadeIn">
                <div className="flex justify-between items-center border-b border-lightBorder pr-4">
                    <div className="px-6 pt-6 pb-2 ">
                        <h2 className="text-lg font-bold text-text-main mb-2">İşletme Durumu Güncelleme</h2>
                    </div>
                    <button
                        className="w-10 h-10 flex items-center justify-center"
                        onClick={onClose}
                    >
                        <img src={CloseIcon} alt="close" className="w-5 h-5" />
                    </button>
                </div>
                <div className="pt-3 px-6">
                    <span className="text-sm text-text-main font-semibold">İşletme Bilgileri</span>
                    <div className="flex items-center gap-3 bg-white rounded-[12px] mt-4  px-4 py-3 mb-4 border border-lightBorder">
                        <img src={companyLogo} alt="logo" className="w-10 h-10 rounded-full border border-lightBorder object-contain p-1 bg-white" />
                        <div className="flex flex-col flex-1">
                            <span className="text-base font-semibold text-text-main leading-tight">{companyName}</span>
                            <span className="text-xs text-text-light leading-tight">Aktif: {foundationDate}</span>
                        </div>
                        <StatusBadge status={selectedStatus ?? status} width={64} height={28} />
                    </div>
                </div>
                {/* Durum Değişikliği */}
                <div className="px-6">
                    <span className="text-sm text-text-main font-semibold mb-2 block">Durum Değişikliği</span>
                    <div className="flex flex-col gap-2 mb-2">
                        {/* Onaylandı */}
                        <label className="flex items-center gap-2 cursor-pointer">
                            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedStatus === 1 ? 'border-[#8B5C2B]' : 'border-lightBorder'}`}
                                style={{ background: selectedStatus === 1 ? '#8B5C2B' : '#fff' }}>
                                {selectedStatus === 1 && <span className="w-2.5 h-2.5 rounded-full bg-white block" />}
                            </span>
                            <input
                                type="radio"
                                className="hidden"
                                checked={selectedStatus === 1}
                                onChange={() => setSelectedStatus(1)}
                            />
                            <span className="text-base text-text-main">Onaylandı</span>
                        </label>
                        {/* Reddedildi */}
                        <label className="flex items-center gap-2 cursor-pointer">
                            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedStatus === 9 ? 'border-[#8B5C2B]' : 'border-lightBorder'}`}
                                style={{ background: selectedStatus === 9 ? '#8B5C2B' : '#fff' }}>
                                {selectedStatus === 9 && <span className="w-2.5 h-2.5 rounded-full bg-white block" />}
                            </span>
                            <input
                                type="radio"
                                className="hidden"
                                checked={selectedStatus === 9}
                                onChange={() => setSelectedStatus(9)}
                            />
                            <span className="text-base text-text-main">Reddedildi</span>
                        </label>
                    </div>
                    <div className="text-xs text-text-light my-5">
                        Reddedilen işletmeler, sistemden silinmez ancak <span className="text-primary font-semibold underline">websitesinde görüntülenmezler</span>. Klinik panellerine giriş yapabilir.
                    </div>
                </div>
                {/* Butonlar */}
                <div className="flex justify-end gap-3 px-6 pb-6">
                    <button
                        className="px-6 py-2 rounded-md border border-lightBorder text-text-main bg-white font-semibold text-sm hover:bg-lightBorder transition"
                        onClick={onClose}
                    >
                        Vazgeç
                    </button>
                    <button
                        className={`px-6 py-2 rounded-md bg-[#8B5C2B] text-white font-semibold text-sm transition ${isSaveDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#6d431a]'}`}
                        onClick={() => !isSaveDisabled && onSave(selectedStatus)}
                        disabled={isSaveDisabled}
                    >
                        Değişikliği Kaydet
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StatusUpdateModal; 