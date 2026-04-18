import { Image, Send } from 'lucide-react';
import { useState } from 'react';
import { PostActionBtn } from './PostActionBtn';

// Thay đổi: onPost bây giờ nhận vào một object post đầy đủ từ API
export const CreatePostBox = ({ onPost }: { onPost: (post: any) => void }) => {
    const [text, setText] = useState("");

    const handlePost = async () => {
        if (!text.trim()) return;

        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ content: text })
            });

            if (res.ok) {
                const newPostFromServer = await res.json();
                // Truyền object bài viết đầy đủ (có ID, có Content) về HomePage
                onPost(newPostFromServer);
                setText("");
            } else {
                alert("Lỗi khi đăng bài!");
            }
        } catch (error) {
            console.error("Lỗi kết nối:", error);
        }
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-gray-50 rounded-lg p-3 outline-none"
                    placeholder="Bạn đang nghĩ gì?"
                />
            </div>
            <div className="flex justify-between mt-4">
                <PostActionBtn icon={<Image size={18} className="text-green-500" />} label="Ảnh/Video" />
                <button
                    onClick={handlePost} // Gọi hàm xử lý API
                    className="bg-blue-600 text-white px-5 py-1.5 rounded-lg font-bold flex items-center"
                >
                    <Send size={16} className="mr-2" /> Đăng
                </button>
            </div>
        </div>
    );
};