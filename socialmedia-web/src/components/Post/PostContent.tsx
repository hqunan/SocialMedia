export const PostContent = ({ post }: { post: any }) => {
    // Debug để xem object post có gì (F12 -> Console)
    console.log("Dữ liệu trong PostContent:", post);

    return (
        <div className="px-4 py-2">
            <p className="text-gray-800">
                {/* Check cả 2 trường hợp tên biến */}
                {post.content || post.Content || "Nội dung không xác định"}
            </p>
        </div>
    );
};