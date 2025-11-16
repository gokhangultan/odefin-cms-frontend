import React, { useState } from 'react';
import LeftSide from './LeftSide.jsx';
import Header from './Header.jsx';

const MainLayout = ({ children }) => {
    const [leftOpen, setLeftOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-background">
            <LeftSide open={leftOpen} setOpen={setLeftOpen} />
            <div className="flex-1 flex flex-col items-center bg-white   rounded-lg">
                <div className="w-full ">
                    <Header onMenuClick={() => setLeftOpen(true)} />
                    <div className="w-full max-w-[1200px] mx-auto">

                        <main className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-8 lg:py-10">{children}</main>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainLayout;