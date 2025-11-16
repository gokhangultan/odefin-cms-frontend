export const EmptyContent = () => {
    return (
        <div className="p-6">
            <div className="text-center py-12">
                <div className="w-16 h-16 bg-bg-surface-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-text-secondary">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">İçerik Yönetimi</h3>
                <p className="text-text-secondary mb-4">Listelenebilecek içerik bulunamadı</p>
                <div className="flex gap-3 justify-center">

                    <button className="px-4 py-2 bg-bg-surface-secondary text-text rounded-lg text-sm font-medium hover:bg-bg-surface-tertiary transition-colors" onClick={() => navigate('/content/new')}>
                        İçerik Oluştur
                    </button>
                </div>
            </div>
        </div>
    );
};