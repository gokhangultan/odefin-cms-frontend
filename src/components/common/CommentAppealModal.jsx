import React, { useState, useEffect } from "react";
import CloseIcon from "../../assets/icons/close.svg";

const CommentAppealModal = ({ open, onClose, onSave, name, surname, visitStartDate, visitEndDate, status }) => {
    // 1: İtiraz reddet (yorum yayınlanır), 2: İtirazı kabul et (yorum reddedilir)
    const [selected, setSelected] = useState(1);
    const isSaveDisabled = false;

    useEffect(() => {
        setSelected(1); // Modal açıldığında varsayılan olarak ilk seçenek seçili
    }, [open]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
            <div className="bg-white rounded-[12px] shadow-lg w-full max-w-[500px] p-0 relative animate-fadeIn">
                <div className="flex justify-between items-center border-b border-lightBorder pr-4">
                    <div className="px-6 pt-6 pb-2 ">
                        <h2 className="text-lg font-bold text-text-main mb-2">Yorum Durumunu Düzenle</h2>
                    </div>
                    <span className="bg-[#F3E8FF] text-[#A259FF] px-3 py-1 rounded text-xs font-semibold mr-2">İtiraz Edildi</span>
                    <button
                        className="w-10 h-10 flex items-center justify-center"
                        onClick={onClose}
                    >
                        <img src={CloseIcon} alt="close" className="w-5 h-5" />
                    </button>
                </div>
                <div className="pt-3 px-6">
                    <span className="text-sm text-text-main font-semibold">Kullanıcı</span>
                    <div className="flex items-center gap-3 bg-white rounded-[12px] mt-4  px-4 py-3 mb-4 border border-lightBorder">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-base">
                            {name?.[0] || "-"}{surname?.[0] || "-"}
                        </div>
                        <div className="flex flex-col flex-1">
                            <span className="text-base font-semibold text-text-main leading-tight">{name} {surname}</span>
                            <span className="text-xs text-text-light leading-tight">Ziyaret: {visitStartDate} - {visitEndDate}</span>
                        </div>
                    </div>
                </div>
                {/* Durum Değişikliği */}
                <div className="px-6">
                    <span className="text-sm text-text-main font-semibold mb-2 block">Durum Değişikliği</span>
                    <div className="flex flex-col gap-2 mb-2">
                        {/* İtiraz Reddet - Yorum Yayınlanır */}
                        <label className="flex items-center gap-2 cursor-pointer">
                            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected === 1 ? 'border-[#8B5C2B]' : 'border-lightBorder'}`}
                                style={{ background: selected === 1 ? '#8B5C2B' : '#fff' }}>
                                {selected === 1 && <span className="w-2.5 h-2.5 rounded-full bg-white block" />}
                            </span>
                            <input
                                type="radio"
                                className="hidden"
                                checked={selected === 1}
                                onChange={() => setSelected(1)}
                            />
                            <span className="text-base text-text-main font-semibold">İtirazı Reddet - <span className="font-normal">Yorum Yayınlanır</span></span>
                        </label>
                        {/* İtirazı Kabul Et - Yorum Reddedilir */}
                        <label className="flex items-center gap-2 cursor-pointer">
                            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected === 2 ? 'border-[#8B5C2B]' : 'border-lightBorder'}`}
                                style={{ background: selected === 2 ? '#8B5C2B' : '#fff' }}>
                                {selected === 2 && <span className="w-2.5 h-2.5 rounded-full bg-white block" />}
                            </span>
                            <input
                                type="radio"
                                className="hidden"
                                checked={selected === 2}
                                onChange={() => setSelected(2)}
                            />
                            <span className="text-base text-text-main font-semibold">İtirazı Kabul Et - <span className="font-normal">Yorum Reddedilir ve Yayınlanmaz</span></span>
                        </label>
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
                        onClick={() => !isSaveDisabled && onSave(selected)}
                        disabled={isSaveDisabled}
                    >
                        Değişikliği Kaydet
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CommentAppealModal; 