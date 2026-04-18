using SocialMedia.Data;

namespace SocialMedia.Entities;

public class Comment
{
    public int Id { get; set; }
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int PostId { get; set; }
    public virtual Post? Post { get; set; }

    public string UserId { get; set; } = string.Empty;
    public virtual User? User { get; set; }
}