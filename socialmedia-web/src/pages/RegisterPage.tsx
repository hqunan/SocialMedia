import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';

// 1. Định nghĩa các quy tắc kiểm tra dữ liệu (Validation)
const schema = yup.object({
    fullName: yup.string().required('Cần nhập họ tên'),
    email: yup.string().email('Email sai định dạng').required('Bắt buộc nhập email'),
    password: yup.string().min(6, 'Mật khẩu tối thiểu 6 ký tự').required('Bắt buộc nhập mật khẩu'),
}).required();

export const RegisterPage = () => {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: yupResolver(schema)
    });

    // 2. Hàm xử lý khi nhấn nút Đăng ký
    const onSubmit = async (data: any) => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            // Kiểm tra xem có nội dung trả về không trước khi parse JSON
            const contentType = response.headers.get("content-type");
            let result;
            if (contentType && contentType.indexOf("application/json") !== -1) {
                result = await response.json();
            }

            if (response.ok) {
                alert("Đăng ký thành công!");
                navigate('/login');
            } else {
                const errorData = await response.json();
                console.log("Chi tiết lỗi từ Server:", errorData);

                // Nếu có danh sách lỗi từ Identity (errors), ta sẽ hiển thị nó
                if (errorData.errors) {
                    const messages = errorData.errors.map((e: any) => e.description).join('\n');
                    alert("Lỗi đăng ký:\n" + messages);
                } else {
                    alert(errorData.message || "Đăng ký thất bại");
                }
            }
        } catch (error) {
            console.error("Lỗi:", error);
            alert("Không thể kết nối đến Server. Kiểm tra xem Backend đã chạy chưa!");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
            <div className="p-8 bg-white shadow-xl rounded-2xl w-full max-w-sm">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-blue-600">C_SHARP</h2>
                    <p className="text-gray-500 mt-2">Tham gia cộng đồng ngay hôm nay</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Họ tên */}
                    <div>
                        <input
                            {...register('fullName')}
                            placeholder="Họ và tên"
                            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 ${errors.fullName ? 'border-red-500' : 'border-gray-300 focus:ring-blue-400'}`}
                        />
                        <p className="text-red-500 text-xs mt-1">{errors.fullName?.message}</p>
                    </div>

                    {/* Email */}
                    <div>
                        <input
                            {...register('email')}
                            placeholder="Email"
                            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500' : 'border-gray-300 focus:ring-blue-400'}`}
                        />
                        <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
                    </div>

                    {/* Mật khẩu */}
                    <div>
                        <input
                            {...register('password')}
                            type="password"
                            placeholder="Mật khẩu"
                            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 ${errors.password ? 'border-red-500' : 'border-gray-300 focus:ring-blue-400'}`}
                        />
                        <p className="text-red-500 text-xs mt-1">{errors.password?.message}</p>
                    </div>

                    {/* Nút đăng ký */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-3 rounded-lg font-semibold text-white transition duration-200 ${isSubmitting ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 shadow-lg'}`}
                    >
                        {isSubmitting ? 'Đang xử lý...' : 'Đăng ký'}
                    </button>
                </form>

                {/* Link quay lại Login */}
                <div className="mt-6 text-center text-sm text-gray-600">
                    Bạn đã có tài khoản?{' '}
                    <Link to="/login" className="text-blue-600 font-bold hover:underline">
                        Đăng nhập
                    </Link>
                </div>
            </div>
        </div>
    );
};