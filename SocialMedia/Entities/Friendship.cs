using SocialMedia.Data;

namespace SocialMedia.Entities;

public class Friendship
{
    public string UserId { get; set; } = string.Empty;
    public virtual User? User { get; set; }

    public string FriendId { get; set; } = string.Empty;
    public virtual User? Friend { get; set; }

    public DateTime BecameFriendsAt { get; set; } = DateTime.UtcNow;
}