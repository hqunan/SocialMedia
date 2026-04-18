using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using SocialMedia.Entities;

namespace SocialMedia.Data;

public class SocialDbContext(DbContextOptions<SocialDbContext> options)
    : IdentityDbContext<User>(options)
{
    public DbSet<Post> Posts => Set<Post>();
    public DbSet<Comment> Comments => Set<Comment>();
    public DbSet<Like> Likes => Set<Like>();
    public DbSet<Friendship> Friendships => Set<Friendship>();
    public DbSet<Story> Stories => Set<Story>();
    public DbSet<Notification> Notifications => Set<Notification>();
    public DbSet<Hashtag> Hashtags => Set<Hashtag>();
    public DbSet<PostReport> PostReports => Set<PostReport>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // 1. Friendship: Quan hệ bạn bè (Self-referencing Many-to-Many)
        builder.Entity<Friendship>(entity =>
        {
            // Đảm bảo Migrations tạo Khóa Chính từ cả 2 cột
            entity.HasKey(f => new { f.UserId, f.FriendId });

            entity.HasOne(f => f.User)
                  .WithMany(u => u.Friendships)
                  .HasForeignKey(f => f.UserId)
                  .OnDelete(DeleteBehavior.Restrict); // Tránh vòng lặp Cascade Delete

            entity.HasOne(f => f.Friend)
                  .WithMany()
                  .HasForeignKey(f => f.FriendId)
                  .OnDelete(DeleteBehavior.Restrict);
        });

        // 2. Post - Hashtag: Many-to-Many (Tự động tạo bảng trung gian)
        builder.Entity<Post>()
            .HasMany(p => p.Hashtags)
            .WithMany(h => h.Posts)
            .UsingEntity<Dictionary<string, object>>(
                "PostHashtags", // Tên bảng trung gian trong DB
                j => j.HasOne<Hashtag>().WithMany().HasForeignKey("HashtagId"),
                j => j.HasOne<Post>().WithMany().HasForeignKey("PostId"),
                j =>
                {
                    // Ép buộc Migrations phải coi cặp này là Primary Key
                    j.HasKey("PostId", "HashtagId");
                });

        // 3. Post - Report: One-to-Many
        builder.Entity<PostReport>()
               .HasOne(r => r.Post)
               .WithMany()
               .HasForeignKey(r => r.PostId)
               .OnDelete(DeleteBehavior.NoAction);

        // Data Seeding
        builder.Entity<Hashtag>().HasData(
            new Hashtag { Id = 1, Name = "DotNet10" },
            new Hashtag { Id = 2, Name = "ReactTS" }
        );

        builder.Entity<Like>()
            .HasOne(l => l.Post)
            .WithMany(p => p.Likes)
            .HasForeignKey(l => l.PostId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<Comment>()
            .HasOne(c => c.User)
            .WithMany()
            .HasForeignKey(c => c.UserId)
            .OnDelete(DeleteBehavior.NoAction); // Thay đổi ở đây
    }
}   