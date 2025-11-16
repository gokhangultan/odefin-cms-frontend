import { FiInbox } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Empty = ({
    title = "common.empty.title",
    description = "common.empty.description",
    icon: Icon = FiInbox,
    className = "",
    iconSize = 64,
    iconClassName = "text-gray-400",
    showBorder = false,
    showShadow = false,
    showGradient = false,
    height = "min-h-[400px]"
}) => {
    const { t } = useTranslation();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`
                flex flex-col items-center justify-center 
                p-12 
                ${showBorder ? 'border border-gray-100 rounded-2xl' : ''} 
                ${showShadow ? 'shadow-lg' : ''} 
                ${showGradient ? 'bg-gradient-to-br from-white via-gray-50/50 to-gray-50' : 'bg-transparent'} 
                ${height}
                ${className}
            `}
        >
            {/* Icon Container */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className={`
                    relative
                    w-28 h-28
                    rounded-3xl
                    bg-white
                    ${showShadow ? 'shadow-xl' : ''}
                    flex items-center justify-center
                    mb-8
                    transform transition-all duration-300
                    hover:scale-105
                    ${iconClassName}
                    border border-gray-100
                `}
            >
                <motion.div
                    initial={{ rotate: -10 }}
                    animate={{ rotate: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    <Icon size={iconSize} className="transform transition-transform duration-300 hover:rotate-12" />
                </motion.div>
            </motion.div>

            {/* Text Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-center max-w-md"
            >
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                    {t(title)}
                </h3>
                <p className="text-base text-gray-500 leading-relaxed">
                    {t(description)}
                </p>
            </motion.div>
        </motion.div>
    );
};

export default Empty;
