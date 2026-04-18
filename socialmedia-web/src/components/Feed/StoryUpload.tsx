import React, { useRef, useState } from 'react';
import { PlusCircle, Loader2 } from 'lucide-react';

export const StoryUpload = ({ onStoryCreated }: { onStoryCreated: (newStory: any) => void }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Tạo FormData để gửi file
        const formData = new FormData();
        formData.append('file', file);

        setIsUploading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/stories', {
                method: 'POST',
                headers: {
                    // KHÔNG set Content-Type khi gửi FormData, trình duyệt sẽ tự làm
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (res.ok) {
                const newStory = await res.json();
                onStoryCreated(newStory);
                alert("Đăng tin thành công!");
            } else {
                alert("Lỗi khi tải lên.");
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = ""; // Reset input
        }
    };

    return (
        <div className="flex flex-col items-center min-w-[75px]">
            {/* Input file ẩn đi */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,video/*"
            />

            <button
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="w-14 h-14 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-blue-500 hover:bg-blue-50 transition-all disabled:opacity-50"
            >
                {isUploading ? (
                    <Loader2 className="animate-spin text-blue-500" size={24} />
                ) : (
                    <PlusCircle className="text-gray-400" size={24} />
                )}
            </button>
            <span className="text-[11px] mt-1 font-medium">Tạo tin</span>
        </div>
    );
};