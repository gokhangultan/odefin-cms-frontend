import IsSelectedIcon from "../../assets/images/selected.png";
import NotSelectedIcon from "../../assets/images/notSelected.png";
import EditIcon from "../../assets/icons/edit.svg";
import React, { useState } from "react";
import SelectedClinicUpdateModal from "./SelectedClinicUpdateModal";

export default function IsSelectedEdit({ isSelected, companyName, foundationDate, companyLogo, onSelectedClinicUpdate, topSelectedDate }) {
    const [modalOpen, setModalOpen] = useState(false);
    const handleOpenModal = () => setModalOpen(true);
    const handleCloseModal = () => setModalOpen(false);
    const handleSave = (newSelected) => {
        if (onSelectedClinicUpdate) onSelectedClinicUpdate(newSelected);
        setModalOpen(false);
    };
    return (
        <>
            <div className="flex justify-between items-center gap-4 border border-lightBorder rounded-[14px] h-[90px] px-5 w-full">
                <div className="flex items-center gap-4">
                    <img src={isSelected ? IsSelectedIcon : NotSelectedIcon} alt="isSelected" className="w-12 h-12 object-contain" />
                    <div className="flex flex-col">
                        <span className={`text-[15px] font-[600] ${isSelected ? "text-primary text-start" : "text-text-main text-center"}`}>{isSelected ? "Seçkin Klinik" : "Seçkin Klinik Değil"}</span>
                        {isSelected ? (
                            <span className="text-[13px] font-[400] text-text-light text-start">
                                {topSelectedDate
                                    ? new Date(topSelectedDate).toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" })
                                    : null}
                            </span>
                        ) : null}
                    </div>
                </div>
                <button className="bg-white text-text-light px-4 py-2 rounded-md flex items-center gap-2 border border-lightBorder" onClick={handleOpenModal}>
                    <img src={EditIcon} alt="edit" className="w-4 h-4" />
                    <span className="text-sm">Düzenle</span>
                </button>
            </div>
            <SelectedClinicUpdateModal
                open={modalOpen}
                onClose={handleCloseModal}
                onSave={handleSave}
                companyName={companyName}
                foundationDate={foundationDate}
                isSelected={isSelected}
                companyLogo={companyLogo}
            />
        </>
    )
}   