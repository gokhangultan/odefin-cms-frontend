import PhoneIcon from "../../assets/icons/info-polygon.svg";
import toast from "react-hot-toast";
import CopyIcon from "../../assets/icons/copy.svg";

export default function SupportItem({ title, icon, copyText }) {
    const handleCopy = async () => {
        console.log('handleCopy çalıştı, copyText:', copyText);

        if (copyText) {
            try {
                await navigator.clipboard.writeText(copyText);
                console.log('Kopyalama başarılı, toast gösteriliyor');
                toast.success("Kopyalandı!");
            } catch (err) {
                console.error('Kopyalama başarısız:', err);
                toast.error("Kopyalama başarısız!");
            }
        } else {
            console.log('copyText yok');
            toast.error("Kopyalanacak metin bulunamadı!");
        }
    };

    return (
        <div className="flex justify-between rounded-[12px] items-center border border-light-border h-16 px-4">
            <div className="flex gap-4 justify-center items-center">
                <img src={icon || PhoneIcon} alt="icon" className="w-12 h-12" />
                <p className="text-text-main text-base ">{title || "checkturkiye.com"}</p>
            </div>
            <button
                onClick={handleCopy}
                className="cursor-pointer hover:opacity-70 transition-opacity"
                title="Kopyala"
            >
                <img className="w-4 h-4" src={CopyIcon} alt="copy" />
            </button>
        </div>
    )
}