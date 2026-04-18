import { useState } from 'react';
import { Heart, MessageCircle, Share2, Trash2 } from 'lucide-react';
import { InteractionBtn } from '../Common/InteractionBtn';

interface Comment {
    id: number; // Theo log của bạn: id: 11
    content: string;
    userId?: string;
    postId: number;
}

interface Props {
    postId: number;
    initialLikes: number;
    initialComments?: Comment[];
}

export const PostInteraction = ({ postId, initialLikes, initialComments = [] }: Props) => {
    const [likes, setLikes] = useState(initialLikes);
    const [commentText, setCommentText] = useState("");
    const [comments, setComments] = useState<Comment[]>(initialComments);

    // 1. Logic Like
    const handleLike = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/interaction/like', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ postId })
            });
            if (res.ok) {
                const data = await res.json();
                setLikes(prev => {
                    const newCount = data.message === "Liked" ? prev + 1 : prev - 1;
                    return Math.max(0, newCount);
                });
            }
        } catch (error) { console.error(error); }
    };

    // 2. Logic Thêm bình luận
    const handleComment = async (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && commentText.trim()) {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch('http://localhost:5000/api/interaction/comment', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ postId, content: commentText })
                });

                if (res.ok) {
                    const newComment = await res.json();
                    // Đảm bảo dữ liệu mới thêm vào có thuộc tính 'id' từ server trả về
                    setComments(prev => [...prev, newComment]);
                    setCommentText("");
                }
            } catch (error) { console.error(error); }
        }
    };

    // 3. Logic Xóa bình luận (Đã sửa commentId: number)
    const handleDeleteComment = async (commentId: number) => {
        if (!commentId) return;
        if (!window.confirm("Bạn có chắc chắn muốn xóa bình luận này?")) return;

        try {
            const token = localStorage.getItem('token');

            // URL này sẽ khớp với [HttpDelete("comment/{id}")] ở Backend
            const res = await fetch(`http://localhost:5000/api/interaction/comment/${commentId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                // Xóa thành công trên server thì xóa khỏi giao diện
                setComments(prev => prev.filter(c => c.id !== commentId));
            } else if (res.status === 403) {
                alert("Bạn không có quyền xóa bình luận của người khác!");
            } else {
                alert("Lỗi khi xóa bình luận.");
            }
        } catch (error) {
            console.error("Lỗi kết nối:", error);
        }
    };

    return (
        <div className="px-4 py-1 border-t border-gray-50 bg-white">
            <div className="flex justify-between items-center py-2">
                <div className="flex space-x-4">
                    <InteractionBtn
                        onClick={handleLike}
                        icon={<Heart size={22} />}
                        label="Thích"
                        count={likes}
                        hover="hover:text-red-500 hover:bg-red-50"
                    />
                    <InteractionBtn
                        icon={<MessageCircle size={22} />}
                        label="Bình luận"
                        count={comments.length}
                        hover="hover:text-blue-500 hover:bg-blue-50"
                    />
                </div>
                <InteractionBtn icon={<Share2 size={22} />} label="Chia sẻ" hover="hover:text-green-500 hover:bg-green-50" />
            </div>

            {/* Hiển thị bình luận */}
            <div className="space-y-3 pt-2">
                {comments.map((comment) => (
                    <div key={comment.id} className="group flex items-start justify-between">
                        <div className="flex items-start space-x-2 text-sm">
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-500">
                                U
                            </div>
                            <div className="bg-gray-100 rounded-2xl px-3 py-1.5 text-gray-700">
                                <p className="font-bold text-[11px] text-blue-600">User ID: {comment.userId || 'Guest'}</p>
                                <p className="text-[13px]">{comment.content}</p>
                            </div>
                        </div>

                        {/* Nút xóa - Sử dụng comment.id */}
                        <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-gray-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
            </div>

            {/* Input nhập bình luận */}
            <div className="flex items-center space-x-2 py-3 mt-2 border-t border-gray-100">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">YOU</div>
                <div className="flex-1 bg-gray-100 rounded-full px-4 py-1.5 flex items-center">
                    <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyDown={handleComment}
                        placeholder="Viết bình luận..."
                        className="bg-transparent outline-none w-full text-sm text-gray-600"
                    />
                </div>
            </div>
        </div>
    );
};