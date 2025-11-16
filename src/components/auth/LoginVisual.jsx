import React from 'react';

const LoginVisual = () => {
    return (
        <div className="hidden xl:flex xl:w-2/3 items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-xl overflow-hidden h-screen relative">
            {/* Subtle Grid Pattern */}
            <div 
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, white 1px, transparent 1px),
                        linear-gradient(to bottom, white 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px'
                }}
            />

            {/* Gradient Orbs */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

            {/* Main Content */}
            <div className="relative z-10 text-center px-12 max-w-2xl">
                {/* Logo */}
                <div className="mb-12 flex justify-center">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                        <div className="relative bg-white p-6 rounded-2xl shadow-2xl">
                            <img 
                                src="/odefinlogo.svg" 
                                alt="Odefin Logo" 
                                className="w-20 h-20"
                            />
                        </div>
                    </div>
                </div>

                {/* Brand Name */}
                <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                    Odefin
                </h1>

                {/* Tagline */}
                <p className="text-2xl text-blue-100 mb-4 font-light">
                    İçerik Yönetim Sistemi
                </p>

                {/* Description */}
                <p className="text-lg text-slate-300 max-w-md mx-auto mb-16 leading-relaxed">
                    Profesyonel içerik yönetimi için güçlü ve modern platform
                </p>

                {/* Stats / Features Grid */}
                <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                    <div className="text-center group">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                            <div className="text-3xl font-bold text-white mb-2">∞</div>
                            <div className="text-sm text-slate-300">Sınırsız</div>
                            <div className="text-xs text-slate-400">İçerik</div>
                        </div>
                    </div>
                    <div className="text-center group">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                            <div className="text-3xl font-bold text-white mb-2">⚡</div>
                            <div className="text-sm text-slate-300">Yüksek</div>
                            <div className="text-xs text-slate-400">Performans</div>
                        </div>
                    </div>
                    <div className="text-center group">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                            <div className="text-3xl font-bold text-white mb-2">🔒</div>
                            <div className="text-sm text-slate-300">Güvenli</div>
                            <div className="text-xs text-slate-400">Veri</div>
                        </div>
                    </div>
                </div>

                {/* Bottom Info */}
                <div className="mt-16 pt-8 border-t border-white/10">
                    <p className="text-sm text-slate-400">
                        © 2026 Odefin. Tüm hakları saklıdır.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginVisual; 