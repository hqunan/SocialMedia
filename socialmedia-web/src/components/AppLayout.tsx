import React from 'react';
import { Navbar } from './Layout/Navbar';
import { Sidebar } from './Layout/Sidebar';
import { RightBar } from './Layout/RightBar';

export const AppLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen bg-[#F3F4F6]">
        <Navbar />
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 px-4">
            <Sidebar />
            {children}
            <RightBar />
        </div>
    </div>
);