using SocialMedia.Data;

namespace SocialMedia.Entities;

public class Story
{
    public int Id { get; set; }
    public string MediaUrl { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime ExpiresAt { get; set; } = DateTime.UtcNow.AddHours(24);

    public string UserId { get; set; } = string.Empty;
    public virtual User? User { get; set; }
}