import { useState, useEffect } from 'react';
import { PostCard } from './PostCard';

export const Feed = ({ posts: initialPosts }: { posts: any[] }) => {
    // Sử dụng State để có thể cập nhật danh sách khi xóa
    const [posts, setPosts] = useState(initialPosts);

    // Đồng bộ state khi dữ liệu từ props thay đổi (ví dụ khi load thêm bài mới)
    useEffect(() => {
        setPosts(initialPosts);
    }, [initialPosts]);

    const handlePostDeleted = (deletedId: number) => {
        // Lọc bỏ bài viết đã xóa khỏi danh sách hiện tại
        setPosts(prevPosts => prevPosts.filter(post =>
            (post.id !== deletedId && post.Id !== deletedId)
        ));
    };

    return (
        <main className="md:col-span-6 space-y-6">
            {posts.map((post, index) => (
                <PostCard
                    key={post.id || post.Id || index}
                    post={post}
                    onPostDeleted={handlePostDeleted}
                />
            ))}
        </main>
    );
};