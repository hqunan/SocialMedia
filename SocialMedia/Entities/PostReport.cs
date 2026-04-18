using SocialMedia.Data;


namespace SocialMedia.Entities;

public class PostReport
{
    public int Id { get; set; }
    public string Reason { get; set; } = string.Empty;
    public DateTime ReportedAt { get; set; } = DateTime.UtcNow;

    public int PostId { get; set; }
    public virtual Post? Post { get; set; }
}