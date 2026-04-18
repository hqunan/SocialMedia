import { Trash2, X } from 'lucide-react';

export const StoryModal = ({ story, onClose, onDelete }: any) => {
    const currentUserId = localStorage.getItem('userId'); // Hoặc lấy từ Decode Token

    // Hàm tính thời gian còn lại
    const getTimeRemaining = (expiresAt: string) => {
        const remaining = new Date(expiresAt).getTime() - new Date().getTime();
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        return remaining > 0 ? `Còn ${hours}giờ ${minutes}phút` : "Đã hết hạn";
    };

    const handleDelete = async () => {
        if (!window.confirm("Bạn có muốn xóa story này?")) return;

        const res = await fetch(`http://localhost:5000/api/stories/${story.id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });

        if (res.ok) {
            onDelete(story.id);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
            {/* Nút đóng */}
            <button onClick={onClose} className="absolute top-5 right-5 text-white">
                <X size={32} />
            </button>

            <div className="relative max-w-sm w-full h-[80vh] bg-gray-900 rounded-2xl overflow-hidden flex flex-col">
                {/* Thanh thời gian phía trên */}
                <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/60 to-transparent flex justify-between items-center">
                    <div className="text-white">
                        <p className="font-bold text-sm">{story.user?.userName || 'Người dùng'}</p>
                        <p className="text-[10px] opacity-80">{getTimeRemaining(story.expiresAt)}</p>
                    </div>

                    {/* Hiện nút xóa nếu là chủ story */}
                    {story.userId === currentUserId && (
                        <button onClick={handleDelete} className="text-red-500 p-2 hover:bg-white/10 rounded-full">
                            <Trash2 size={20} />
                        </button>
                    )}
                </div>

                {/* Ảnh to */}
                <img
                    src={`http://localhost:5000${story.mediaUrl}`}
                    className="w-full h-full object-contain"
                    alt="Phóng to"
                />
            </div>
        </div>
    );
};