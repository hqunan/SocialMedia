
interface Props { icon: any; label: string; active?: boolean }
export const NavItem = ({ icon, label, active }: Props) => (
    <div className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition ${active ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'}`}>
        {icon} <span className="font-semibold">{label}</span>
    </div>
);