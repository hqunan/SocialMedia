namespace SocialMedia.DTOs
{
    public class RegisterDto
    {
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty; // Chú ý chữ p viết thường để khớp với React gửi lên
    }
}