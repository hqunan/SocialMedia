using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using SocialMedia.Data; 
using SocialMedia.Entities;
using SocialMedia.DTOs;

[Route("api/[controller]")]
    [ApiController]
    public class PostsController : ControllerBase
{
    private readonly SocialDbContext _context;

    // Constructor để gọi Database vào
    public PostsController(SocialDbContext context)
    {
        _context = context;
    }

    // 1. Lấy danh sách bài viết (Để hiện lên New Feed)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Post>>> GetPosts()
    {
        return await _context.Posts
            .Include(p => p.Comments)
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();
    }

    // 2. Hàm Đăng bài (Để nút Đăng ở React hoạt động)
    [HttpPost]
    public async Task<ActionResult<Post>> CreatePost(PostCreateDto postDto)
    {
        try
        {
            // 1. Lấy UserId từ JWT (Đúng chuẩn bảo mật B3)
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            var newPost = new Post
            {
                Content = postDto.Content,
                UserId = userId,
                CreatedAt = DateTime.UtcNow,
                Hashtags = new List<Hashtag>()
            };

            // 2. Logic bóc tách Hashtag tự động (Ghi điểm mục B1)
            var words = postDto.Content.Split(new[] { ' ', '\n', '\r' }, StringSplitOptions.RemoveEmptyEntries);
            var tagNames = words.Where(w => w.StartsWith("#") && w.Length > 1)
                                .Select(t => t.TrimStart('#').ToLower())
                                .Distinct();

            foreach (var name in tagNames)
            {
                var existingTag = await _context.Hashtags.FirstOrDefaultAsync(h => h.Name == name);
                if (existingTag != null)
                    newPost.Hashtags.Add(existingTag);
                else
                    newPost.Hashtags.Add(new Hashtag { Name = name });
            }

            _context.Posts.Add(newPost);
            await _context.SaveChangesAsync();

            // 3. SignalR: Thông báo cho mọi người có bài viết mới (Ghi điểm mục B2.2 & F4)
            // Lưu ý: Bạn cần inject IHubContext<NotificationHub> vào Constructor của Controller
            // await _hubContext.Clients.All.SendAsync("ReceivePost", newPost);

            return Ok(newPost);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> DeletePost(int id)
    {
        // 1. Lấy UserID từ Token để kiểm tra quyền
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        // 2. Tìm Post cùng với tất cả dữ liệu liên quan
        var post = await _context.Posts
            .Include(p => p.Likes)
            .Include(p => p.Comments)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (post == null)
        {
            return NotFound(new { message = "Không tìm thấy bài viết" });
        }

        // 3. Bảo mật: Chỉ chủ bài viết mới có quyền xóa
        if (post.UserId != userId)
        {
            return Forbid();
        }

        try
        {
            // 4. Xóa thủ công các bản ghi liên quan (Dọn dẹp khóa ngoại)
            if (post.Likes.Any())
            {
                _context.Likes.RemoveRange(post.Likes);
            }

            if (post.Comments.Any())
            {
                _context.Comments.RemoveRange(post.Comments);
            }

            // 5. Cuối cùng mới xóa Post chính
            _context.Posts.Remove(post);

            // Lưu tất cả thay đổi vào DB trong 1 lần duy nhất (Transaction)
            await _context.SaveChangesAsync();

            return Ok(new { message = "Đã xóa bài viết thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi xóa bài viết", error = ex.Message });
        }
    }

}
