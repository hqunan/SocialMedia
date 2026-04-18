import { StoryUpload } from './StoryUpload';
import { useState, useEffect } from 'react';
import { Trash2, X, Clock, Loader2 } from 'lucide-react';

export const StoryBar = () => {
    const [stories, setStories] = useState<any[]>([]);
    const [selectedStory, setSelectedStory] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const currentUserId = localStorage.getItem('userId');
    console.log("ID người dùng hiện tại:", currentUserId);
    console.log("ID chủ bài story:", selectedStory?.userId);
    const token = localStorage.getItem('token');

    // --- 1. LOGIC LOAD STORY KHI VÀO TRANG ---
    useEffect(() => {
        const fetchStories = async () => {
            try {
                // Gọi tới API GetActiveStories mà chúng ta đã viết ở Backend
                const res = await fetch('http://localhost:5000/api/stories', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    setStories(data);
                }
            } catch (error) {
                console.error("Lỗi khi load stories:", error);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchStories();
        }
    }, [token]);

    const getTimeRemaining = (expiresAt: string) => {
        const remaining = new Date(expiresAt).getTime() - new Date().getTime();
        if (remaining <= 0) return "Đã hết hạn";
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        return `Còn ${hours}h ${minutes}m`;
    };

    const addNewStory = (newStory: any) => {
        setStories([newStory, ...stories]);
    };

    const handleDeleteStory = async (id: number) => {
        if (!window.confirm("Bạn có muốn xóa story này không?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/stories/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                setStories(stories.filter(s => s.id !== id));
                setSelectedStory(null);
            }
        } catch (err) {
            alert("Lỗi khi xóa story");
        }
    };

    return (
        <div className="flex space-x-4 overflow-x-auto p-4 bg-white rounded-xl shadow-sm scrollbar-hide min-h-[110px]">
            {/* Nút đăng story */}
            <StoryUpload onStoryCreated={addNewStory} />

            {/* Hiệu ứng loading khi đang lấy dữ liệu */}
            {loading && (
                <div className="flex items-center justify-center px-4">
                    <Loader2 className="animate-spin text-gray-300" />
                </div>
            )}

            {/* Danh sách story */}
            {!loading && stories.map(story => (
                <div
                    key={story.id}
                    className="min-w-[70px] flex flex-col items-center cursor-pointer transition-transform hover:scale-105"
                    onClick={() => setSelectedStory(story)}
                >
                    <div className="w-14 h-14 rounded-full border-2 border-pink-500 p-0.5 shadow-sm">
                        <img
                            src={story.mediaUrl.startsWith('http') ? story.mediaUrl : `http://localhost:5000${story.mediaUrl}`}
                            className="w-full h-full rounded-full object-cover bg-gray-100"
                            alt="story"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://via.placeholder.com/150";
                            }}
                        />
                    </div>
                    <span className="text-[10px] mt-1 truncate w-14 text-center text-gray-700 font-medium">
                        {story.user?.userName || 'User'}
                    </span>
                </div>
            ))}

            {/* MODAL PHÓNG TO STORY (Giữ nguyên như cũ) */}
            {selectedStory && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
                    <button onClick={() => setSelectedStory(null)} className="absolute top-5 right-5 text-white">
                        <X size={32} />
                    </button>

                    <div className="relative max-w-sm w-full h-[80vh] bg-gray-900 rounded-3xl overflow-hidden shadow-2xl">
                        <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center z-10">
                            <div className="flex items-center space-x-2 text-white">
                                <p className="text-xs font-bold">{selectedStory.user?.userName || 'User'}</p>
                                <p className="text-[9px] flex items-center opacity-80 italic">
                                    <Clock size={10} className="mr-1" /> {getTimeRemaining(selectedStory.expiresAt)}
                                </p>
                            </div>
                            {selectedStory.userId === currentUserId && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDeleteStory(selectedStory.id); }}
                                    className="p-2 bg-red-500/20 text-red-500 rounded-full"
                                >
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>
                        <img
                            src={selectedStory.mediaUrl.startsWith('http') ? selectedStory.mediaUrl : `http://localhost:5000${selectedStory.mediaUrl}`}
                            className="w-full h-full object-contain"
                            alt="Full Story"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};