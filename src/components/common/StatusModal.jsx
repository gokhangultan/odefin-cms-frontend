import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const StatusModal = ({
    open,
    onClose,
    type = "success",
    title,
    message,
    autoClose = false,
    autoCloseTime = 2000
}) => {
    const { t } = useTranslation();

    if (!open) return null;

    const isSuccess = type === "success";
    const Icon = isSuccess ? FiCheckCircle : FiXCircle;
    const iconColor = isSuccess ? "text-green-500" : "text-red-500";
    const buttonColor = isSuccess ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600";
    const bgColor = isSuccess ? "bg-green-50" : "bg-red-50";
    const borderColor = isSuccess ? "border-green-200" : "border-red-200";

    if (autoClose) {
        setTimeout(() => {
            onClose();
        }, autoCloseTime);
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden ${bgColor}`}
                >
                    {/* Progress Bar */}
                    {autoClose && (
                        <motion.div
                            initial={{ width: "100%" }}
                            animate={{ width: "0%" }}
                            transition={{ duration: autoCloseTime / 1000, ease: "linear" }}
                            className={`h-1.5 ${isSuccess ? "bg-green-500" : "bg-red-500"}`}
                        />
                    )}

                    <div className="p-10">
                        {/* Icon Container */}
                        <div className={`w-24 h-24 mx-auto mb-8 rounded-full ${bgColor} flex items-center justify-center border-2 ${borderColor}`}>
                            <Icon className={`w-12 h-12 ${iconColor}`} />
                        </div>

                        {/* Content */}
                        <div className="text-center">
                            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                {title || (isSuccess ? t("common.success") : t("common.error"))}
                            </h3>
                            <p className="text-gray-600 text-lg mb-8">{message}</p>
                        </div>

                        {/* Button */}
                        {!autoClose && (
                            <div className="flex justify-center">
                                <button
                                    className={`px-8 py-3 rounded-lg text-white text-base font-semibold transition-all duration-200 ${buttonColor} hover:shadow-lg active:scale-95`}
                                    onClick={onClose}
                                >
                                    {t("common.ok")}
                                </button>
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default StatusModal; 