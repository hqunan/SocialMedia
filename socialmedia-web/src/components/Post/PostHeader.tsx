import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';

interface PostHeaderProps {
    userId: any;
    createdAt: string;
}

export const PostHeader = ({ userId, createdAt }: PostHeaderProps) => {

    // Hàm xử lý múi giờ
    const getSafeDate = (dateStr: string) => {
        if (!dateStr) return null;
        // Nếu chuỗi chưa có chữ Z hoặc múi giờ, ta thêm Z để JS hiểu là giờ UTC
        const formattedDate = (dateStr.endsWith('Z') || dateStr.includes('+'))
            ? dateStr
            : `${dateStr}Z`;
        return new Date(formattedDate);
    };

    const date = getSafeDate(createdAt);

    return (
        <div className="p-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                {String(userId).charAt(0).toUpperCase()}
            </div>

            <div>
                <p className="font-bold text-gray-800 text-sm">User {userId}</p>
                <p className="text-[11px] text-gray-400">
                    {date && !isNaN(date.getTime()) ?
                        formatDistanceToNow(date, { addSuffix: true, locale: vi })
                        : "Vừa xong"}
                </p>
            </div>
        </div>
    );
};