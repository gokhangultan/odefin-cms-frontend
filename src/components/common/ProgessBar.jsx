const ProgressBar = ({ progress = 0, height = 8, color = "#22c55e", bgColor = "#e5e7eb", radius = "9999px", endColor = "#ffffff" }) => {
    // Progress bar'ın yanına boşluk bırakmak için genişliği azalt
    const adjustedProgress = Math.max(0, progress - 0.5);

    return (
        <div className="w-full relative" style={{ background: bgColor, height, borderRadius: radius }}>
            <div
                className="transition-all duration-300"
                style={{
                    width: `${adjustedProgress}%`,
                    background: color,
                    height: "100%",
                    borderRadius: radius,
                }}
            />
            {/* Progress bar'ın sonuna farklı renk */}
            {progress > 0 && (
                <div
                    className="absolute top-0 transition-all duration-300"
                    style={{
                        left: `${adjustedProgress}%`,
                        width: "4px",
                        height: "100%",
                        background: endColor,
                        borderRadius: "0 10 10 0",
                    }}
                />
            )}
        </div>
    );
};

export default ProgressBar;