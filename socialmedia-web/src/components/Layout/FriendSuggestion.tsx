export const FriendSuggestion = ({ name }: { name: string }) => (
    <div className="flex items-center justify-between mb-4 last:mb-0">
        <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            <span className="text-sm font-semibold text-gray-700">{name}</span>
        </div>
        <button className="text-xs font-bold text-blue-600">Theo dõi</button>
    </div>
);