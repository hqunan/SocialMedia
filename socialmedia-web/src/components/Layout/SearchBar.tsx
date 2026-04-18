import { Search } from 'lucide-react';
export const SearchBar = () => (
    <div className="hidden md:flex bg-gray-100 rounded-full px-4 py-2 w-1/3 items-center">
        <Search size={18} className="text-gray-400 mr-2" />
        <input type="text" placeholder="Tìm kiếm..." className="bg-transparent outline-none w-full text-sm" />
    </div>
);