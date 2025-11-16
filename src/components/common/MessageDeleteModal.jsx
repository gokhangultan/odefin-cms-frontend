import React from "react";
import CloseIcon from "../../assets/icons/close.svg";

const MessageDeleteModal = ({ open, onClose, onDelete, name, surname, createdDate, statusBadge }) => {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
            <div className="bg-white rounded-[12px] shadow-lg w-full max-w-[500px] p-0 relative animate-fadeIn">
                <div className="flex justify-between items-center border-b border-lightBorder pr-4">
                    <div className="px-6 pt-6 pb-2 ">
                        <h2 className="text-lg font-bold text-text-main mb-2">Mesajı Sil</h2>
                    </div>
                    <button
                        className="w-10 h-10 flex items-center justify-center"
                        onClick={onClose}
                    >
                        <img src={CloseIcon} alt="close" className="w-5 h-5" />
                    </button>
                </div>
                <div className="pt-3 px-6">
                    <span className="text-sm text-text-main font-semibold">Görüntülediğiniz mesajı silmek istediğinize emin misiniz?</span>
                    <div className="flex items-center gap-3 bg-white rounded-[12px] mt-4  px-4 py-3 mb-4 border border-lightBorder">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-base">
                            {name?.[0] || "-"}{surname?.[0] || "-"}
                        </div>
                        <div className="flex flex-col flex-1">
                            <span className="text-base font-semibold text-text-main leading-tight">{name} {surname}</span>
                            <span className="text-xs text-text-light leading-tight">Tarih: {createdDate}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#A3A3A3] bg-[#F6F6F6] rounded px-3 py-2 mb-4">
                        <svg width="16" height="16" fill="none" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#A3A3A3" /><path d="M8 4v4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" /><circle cx="8" cy="11" r="1" fill="#fff" /></svg>
                        Silinen mesaj, web sitesi ve klinik panelinden kaldırılır
                    </div>
                </div>
                <div className="flex justify-end gap-3 px-6 pb-6">
                    <button
                        className="px-6 py-2 rounded-md border border-lightBorder text-text-main bg-white font-semibold text-sm hover:bg-lightBorder transition"
                        onClick={onClose}
                    >
                        Vazgeç
                    </button>
                    <button
                        className="px-6 py-2 rounded-md bg-[#E03B3B] text-white font-semibold text-sm transition hover:bg-[#b91c1c]"
                        onClick={onDelete}
                    >
                        Eminim Sil!
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MessageDeleteModal; 