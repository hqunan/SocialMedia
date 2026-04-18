namespace SocialMedia.DTOs;

public class PostCreateDto
{
    public string Content { get; set; } = string.Empty;
    // Nếu bạn đã có User từ Token (JWT), thậm chí không cần truyền UserId từ Client lên
}