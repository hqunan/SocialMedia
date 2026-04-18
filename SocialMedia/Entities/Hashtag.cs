using SocialMedia.Data;

namespace SocialMedia.Entities;

public class Hashtag
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public virtual ICollection<Post> Posts { get; set; } = [];
}