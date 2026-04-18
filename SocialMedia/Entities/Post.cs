using System.ComponentModel.DataAnnotations;
using SocialMedia.Data;

namespace SocialMedia.Entities;

public class Post
{
    public int Id { get; set; }
    [Required]
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public string UserId { get; set; } = string.Empty;
    public virtual User? User { get; set; }

    public virtual ICollection<Comment> Comments { get; set; } = [];
    public virtual ICollection<Like> Likes { get; set; } = [];
    public virtual ICollection<Hashtag> Hashtags { get; set; } = [];
}