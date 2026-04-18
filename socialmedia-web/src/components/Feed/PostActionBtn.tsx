export const PostActionBtn = ({ icon, label }: { icon: any, label: string }) => (
    <button className="flex items-center space-x-2 text-gray-500 hover:bg-gray-50 px-3 py-1 rounded-lg">
        {icon} <span className="text-sm font-medium">{label}</span>
    </button>
);