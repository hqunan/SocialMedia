// Thêm "count?: number" vào interface
interface Props {
    icon: any;
    label: string;
    hover: string;
    count?: number; // Dấu "?" nghĩa là thuộc tính này không bắt buộc (optional)
    onClick?: () => void;
}

export const InteractionBtn = ({ icon, label, hover, count, onClick }: Props) => (
    <button
        onClick={onClick}
        className={`flex items-center space-x-2 text-gray-500 transition p-2 rounded-lg ${hover}`}
    >
        {icon}
        <span className="text-sm font-bold">    
            {/* Nếu có số lượng thì hiện số, không thì hiện chữ label */}
            {count !== undefined ? count : label}
        </span>
    </button>
);