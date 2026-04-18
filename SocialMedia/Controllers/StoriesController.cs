using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using SocialMedia.Data;
using SocialMedia.Entities;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
[Authorize] // Bắt buộc đăng nhập
public class StoriesController : ControllerBase
{
    private readonly SocialDbContext _context;

    public StoriesController(SocialDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> CreateStory([FromForm] IFormFile file) // Dùng FromForm để nhận file
    {
        try
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (file == null || file.Length == 0) return BadRequest("Vui lòng chọn một file.");

            // 1. Tạo thư mục lưu trữ nếu chưa có
            var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "stories");
            if (!Directory.Exists(uploadsFolder)) Directory.CreateDirectory(uploadsFolder);

            // 2. Tạo tên file duy nhất để không bị trùng
            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var filePath = Path.Combine(uploadsFolder, fileName);

            // 3. Lưu file vào thư mục
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            // 4. Lưu đường dẫn vào Database (đường dẫn tương đối để Frontend truy cập được)
            var mediaUrl = $"/stories/{fileName}";

            var story = new Story
            {
                MediaUrl = mediaUrl,
                UserId = userId,
                CreatedAt = DateTime.UtcNow,
                ExpiresAt = DateTime.UtcNow.AddHours(24)
            };

            _context.Stories.Add(story);
            await _context.SaveChangesAsync();

            return Ok(story);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    // Tiện ích: Lấy danh sách Story còn hạn (chưa quá 24h)
    [HttpGet]
    public async Task<IActionResult> GetActiveStories()
    {
        var stories = await _context.Stories
            .Include(s => s.User)
            .Where(s => s.ExpiresAt > DateTime.UtcNow)
            .Select(s => new {
                s.Id,
                s.MediaUrl,
                s.ExpiresAt,
                s.UserId, // <--- BẮT BUỘC PHẢI CÓ DÒNG NÀY
                User = new { s.User.UserName }
            })
            .ToListAsync();

        return Ok(stories);
    }
    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> DeleteStory(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var story = await _context.Stories.FindAsync(id);

        if (story == null) return NotFound();
        if (story.UserId != userId) return Forbid();

        // Xóa file vật lý trong thư mục wwwroot
        var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", story.MediaUrl.TrimStart('/'));
        if (System.IO.File.Exists(filePath)) System.IO.File.Delete(filePath);

        _context.Stories.Remove(story);
        await _context.SaveChangesAsync();

        return Ok();
    }
}