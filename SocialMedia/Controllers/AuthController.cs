using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using System.Text;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;
using SocialMedia.Entities;
using SocialMedia.DTOs;

namespace SocialMedia.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<User> _userManager;
        private readonly IConfiguration _configuration; // Cần cái này để lấy Key tạo Token

        // Đảm bảo Constructor có đủ 2 tham số này
        public AuthController(UserManager<User> userManager, IConfiguration configuration)
        {
            _userManager = userManager;
            _configuration = configuration;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto model)
        {
            if (model == null) return BadRequest("Dữ liệu không hợp lệ");

            var user = await _userManager.FindByEmailAsync(model.Email);

            if (user != null && await _userManager.CheckPasswordAsync(user, model.Password))
            {
                // Tạo Claims
                var authClaims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, user.Email!),
            new Claim(ClaimTypes.NameIdentifier, user.Id), // Đây chính là ID sẽ nằm trong token
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
        };

                // Lấy Key (Lưu ý: Nên để Key này trong appsettings.json thay vì viết cứng)
                var authSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("DayLaCaiKeySieuBaoMatCuaTuiNha123456789"));

                var token = new JwtSecurityToken(
                    expires: DateTime.Now.AddHours(3),
                    claims: authClaims,
                    signingCredentials: new SigningCredentials(authSigningKey, SecurityAlgorithms.HmacSha256)
                );

                // --- SỬA ĐOẠN NÀY ---
                return Ok(new
                {
                    token = new JwtSecurityTokenHandler().WriteToken(token),
                    expiration = token.ValidTo,
                    userId = user.Id,       // Trả về thêm ID để Frontend lưu vào LocalStorage
                    userName = user.UserName // Trả về thêm Username nếu muốn hiện "Chào bạn..."
                });
            }
            return Unauthorized(new { message = "Email hoặc mật khẩu không chính xác!" });
        }
    }
}