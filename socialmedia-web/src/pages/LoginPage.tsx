import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage = () => {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    const { login } = useAuth(); // Lấy từ AuthContext

    const onSubmit = async (data: any) => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            // Trong LoginPage.tsx, phần onSubmit
            if (response.ok) {
                const result = await response.json();
                console.log("Dữ liệu từ API:", result); // Xem tên trường là 'userId' hay 'id' hay gì khác

                login(result.token);

                // Thử lưu tất cả các trường có khả năng là ID (tùy Backend bạn trả về tên gì)
                const id = result.userId || result.id || result.user?.id;

                if (id) {
                    localStorage.setItem('userId', id);
                    console.log("Đã lưu thành công ID vào máy:", id);
                } else {
                    console.error("Backend không trả về ID người dùng!");
                }

                navigate("/");
            }
        } catch (error) {
            console.error("Lỗi đăng nhập:", error);
            alert("Không thể kết nối đến server!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-96">
                <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">InteractHub Login</h1>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <input {...register("email")} type="email" placeholder="Email" className="w-full p-2 border rounded" required />
                    <input {...register("password")} type="password" placeholder="Password" className="w-full p-2 border rounded" required />
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                        Login
                    </button>
                </form>
                <p className="mt-4 text-center text-sm">
                    Chưa có tài khoản? <Link to="/register" className="text-blue-600">Đăng ký ngay</Link>
                </p>
            </div>
        </div>
    );
};