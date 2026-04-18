export interface UserEntity {
    id: number;
    username: string;
    avatarUrl?: string;
}

export interface PostEntity {
    id: number;
    content: string;
    createdAt: string;
    userId: number;
    user?: UserEntity; // Liên kết với Entity User
    likeCount: number;
}