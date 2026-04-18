import { PostHeader } from './PostHeader';
import { PostContent } from './PostContent';
import { PostInteraction } from './PostInteraction';
import { Trash2 } from 'lucide-react';

interface PostCardProps {
    post: any;
    onPostDeleted: (postId: number) => void;
}

export const PostCard = ({ post, onPostDeleted }: PostCardProps) => {

    const handleDeletePost = async () => {
        const postId = post.id || post.Id;
        if (!window.confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return;

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/posts/${postId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                onPostDeleted(postId); // Thông báo cho Feed xóa bài viết khỏi UI
            } else if (res.status === 401) {
                alert("Hết hạn đăng nhập!");
            } else {
                alert("Lỗi: Không thể xóa bài viết này.");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <article className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative group">
            {/* Nút xóa - hiện ra khi hover vào card */}
            <button
                onClick={handleDeletePost}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
            >
                <Trash2 size={18} />
            </button>

            <PostHeader userId={post.userId} createdAt={post.createdAt || post.CreatedAt} />

            <PostContent post={post} />

            <PostInteraction
                postId={post.id || post.Id}
                initialLikes={post.likes?.length || 0}
                initialComments={post.comments || []}
            />
        </article>
    );
};