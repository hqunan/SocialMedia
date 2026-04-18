using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using SocialMedia.Data;
using SocialMedia.Entities;

[Route("api/[controller]")]
[ApiController]
[Authorize] // Phải đăng nhập mới dùng được
public class InteractionController : ControllerBase
{
    private readonly SocialDbContext _context;
    private readonly UserManager<User> _userManager;

    public InteractionController(SocialDbContext context, UserManager<User> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpPost("like")]
    public async Task<IActionResult> Like([FromBody] LikeDto model)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier); // Lấy ID người dùng từ Token

        // Kiểm tra xem đã like chưa
        var existingLike = await _context.Likes
            .Where(l => l.PostId == model.PostId && l.UserId == userId)
            .FirstOrDefaultAsync(); // Không để điều kiện bên trong này nữa

        if (existingLike != null)
        {
            _context.Likes.Remove(existingLike); // Nếu like rồi thì nhấn lại là unlike
            await _context.SaveChangesAsync();
            return Ok(new { message = "Unliked" });
        }

        _context.Likes.Add(new Like { PostId = model.PostId, UserId = userId });
        await _context.SaveChangesAsync();
        return Ok(new { message = "Liked" });
    }

    [HttpPost("comment")]
    public async Task<IActionResult> Comment([FromBody] CommentDto model)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var comment = new Comment
        {
            PostId = model.PostId,
            UserId = userId,
            Content = model.Content,
            CreatedAt = DateTime.Now
        };

        _context.Comments.Add(comment);
        await _context.SaveChangesAsync();
        return Ok(comment);
    }
    [HttpDelete("comment/{id}")]
    public async Task<IActionResult> DeleteComment(int id)
    {
        // 1. Lấy ID của người dùng đang đăng nhập từ Token
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        // 2. Tìm comment trong Database
        var comment = await _context.Comments.FindAsync(id);

        if (comment == null)
        {
            return NotFound(new { message = "Không tìm thấy bình luận" });
        }

        // 3. Kiểm tra xem người xóa có phải là chủ nhân của bình luận đó không
        if (comment.UserId != userId)
        {
            return Forbid(); // Trả về lỗi 403 nếu định xóa bài người khác
        }

        // 4. Thực hiện xóa
        _context.Comments.Remove(comment);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Đã xóa bình luận thành công" });
    }
}