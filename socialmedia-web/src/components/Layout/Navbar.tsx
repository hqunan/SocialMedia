import { Bell, Mail, LogOut } from 'lucide-react'; // Import thêm icon LogOut
import { SearchBar } from './SearchBar';
import { useAuth } from '../../contexts/AuthContext'; // Import hook dùng để logout
import { useNavigate } from 'react-router-dom';

export const Navbar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        if (window.confirm("Bạn muốn đăng xuất khỏi hệ thống?")) {
            logout();
            navigate('/login');
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-2">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-black text-blue-600">C_SHARP</h1>

                <SearchBar />

                <div className="flex items-center space-x-5">
                    {/* Các icon chức năng */}
                    <div className="relative cursor-pointer hover:bg-gray-100 p-1.5 rounded-full transition">
                        <Bell size={22} className="text-gray-600" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </div>

                    <div className="cursor-pointer hover:bg-gray-100 p-1.5 rounded-full transition">
                        <Mail size={22} className="text-gray-600" />
                    </div>

                    {/* Avatar người dùng (Có thể click để Logout hoặc xem profile) */}
                    <div className="flex items-center gap-3 border-l pl-5 ml-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm">
                            U
                        </div>

                        {/* Nút Đăng xuất */}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-1 text-gray-500 hover:text-red-600 transition-colors font-medium text-sm"
                            title="Đăng xuất"
                        >
                            <LogOut size={18} />
                            <span className="hidden md:inline">Thoát</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};