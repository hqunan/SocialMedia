using SocialMedia.Data;

namespace SocialMedia.Entities;

public class Like
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public virtual User? User { get; set; }

    public int PostId { get; set; }
    public virtual Post? Post { get; set; }
}