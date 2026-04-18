import { useState, useEffect } from 'react';
import { AppLayout } from "../components/AppLayout";
import { StoryBar } from "../components/Feed/StoryBar";
import { CreatePostBox } from "../components/Feed/CreatePostBox";
import { Feed } from "../components/Post/FeedList";

export const HomePage = () => {
    const [posts, setPosts] = useState<any[]>([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                // Nhớ đổi port 5000 cho đúng với Backend của bạn
                const response = await fetch('http://localhost:5000/api/posts');
                if (response.ok) {
                    const data = await response.json();
                    setPosts(data);
                }
            } catch (error) {
                console.error("Lỗi fetch bài viết:", error);
            }
        };
        fetchPosts();
    }, []);

    return (
        <AppLayout>
            <div className="md:col-span-6 space-y-6">
                <StoryBar />
                <CreatePostBox onPost={(newPost) => setPosts([newPost, ...posts])} />
                <Feed posts={posts} />
            </div>
        </AppLayout>
    );
};