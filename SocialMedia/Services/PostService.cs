using Microsoft.EntityFrameworkCore;
using SocialMedia.Data;
using SocialMedia.Entities;

namespace SocialMedia.Services
{
    public interface IPostService
    {
        Task<List<Post>> GetFeedAsync();
        Task<Post> CreatePostAsync(string content, string userId);
    }

    public class PostService(SocialDbContext context) : IPostService
    {
        public async Task<List<Post>> GetFeedAsync() =>
            await context.Posts.Include(p => p.User).OrderByDescending(p => p.CreatedAt).ToListAsync();

        public async Task<Post> CreatePostAsync(string content, string userId)
        {
            var post = new Post { Content = content, UserId = userId, CreatedAt = DateTime.UtcNow };
            context.Posts.Add(post);
            await context.SaveChangesAsync();
            return post;
        }
    }
}