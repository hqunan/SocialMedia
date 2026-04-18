import { FriendSuggestion } from './FriendSuggestion.tsx';

export const RightBar = () => (
    <aside className="hidden lg:block lg:col-span-3">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Gợi ý kết bạn</h3>
            <FriendSuggestion name="Nguyễn Văn A" />
            <FriendSuggestion name="Trần Thị B" />
        </div>
    </aside>
);