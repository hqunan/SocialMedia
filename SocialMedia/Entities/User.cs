using System;
using System.Collections.Generic;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using SocialMedia.Data;

namespace SocialMedia.Entities
{

    public class User : IdentityUser
    {
        public string FullName { get; set; } = string.Empty;
        public string? AvatarUrl { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public virtual ICollection<Post> Posts { get; set; } = new List<Post>();
        public virtual ICollection<Friendship> Friendships { get; set; } = new List<Friendship>();
        public virtual ICollection<Story> Stories { get; set; } = new List<Story>();
    } // Đóng class User ở đây, KHÔNG có dấu chấm phẩy sau dấu ngoặc này.
}
