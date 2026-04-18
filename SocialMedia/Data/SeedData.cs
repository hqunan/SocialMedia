using Microsoft.AspNetCore.Identity;
using SocialMedia.Entities; // Đảm bảo namespace này trỏ đúng đến file chứa class Post
using System;
using System.Collections.Generic;
using System.Linq;

namespace SocialMedia.Data
{

    // 2. Class dùng để khởi tạo dữ liệu
    public static class SeedData
    {
        public static void Initialize(SocialDbContext context)
        {
            if (!context.Users.Any())
            {
                var hasher = new PasswordHasher<User>();
                var admin = new User
                {
                    Id = "1",
                    UserName = "test@gmail.com",
                    NormalizedUserName = "TEST@GMAIL.COM",
                    Email = "test@gmail.com",
                    NormalizedEmail = "TEST@GMAIL.COM",
                    FullName = "User Test",
                    EmailConfirmed = true
                };
                admin.PasswordHash = hasher.HashPassword(admin, "123456");
                context.Users.Add(admin);
                context.SaveChanges();
            }
            if (!context.Posts.Any())
            {
                context.Posts.Add(new Post
                {
                    Content = "ket noi thanh cong",
                    CreatedAt = DateTime.Now,
                    // Vì User kế thừa từ IdentityUser, Id thường là kiểu string (GUID).
                    // Đảm bảo UserId trong class Post cũng là kiểu string.
                    UserId = "1"
                });
                context.SaveChanges();
            }
        }
    }
} // Đóng namespace