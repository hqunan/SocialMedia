import { NavItem } from './NavItem';

import { Home, User, Bookmark, Bell } from 'lucide-react';
export const Sidebar = () => (
    <aside className="hidden md:block md:col-span-3 space-y-2">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <nav className="space-y-1">
                <NavItem icon={<Home size={20} />} label="Trang chủ" active />
                <NavItem icon={<User size={20} />} label="Bạn bè" />
                <NavItem icon={<Bookmark size={20} />} label="Đã lưu" />
                <NavItem icon={<Bell size={20} />} label="Thông báo" />
            </nav>
        </div>
    </aside>
);