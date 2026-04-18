using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using SocialMedia.Data;
using SocialMedia.Entities;
using SocialMedia.Services;
using System.Text;
using SocialMedia.Hubs;
using SocialMedia.DTOs;

var builder = WebApplication.CreateBuilder(args);

// 1. Database
builder.Services.AddDbContext<SocialDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Identity (Yêu cầu B3)
builder.Services.AddIdentity<User, IdentityRole>(options => {
    options.Password.RequireDigit = false;
    options.Password.RequiredLength = 6;
    options.Password.RequireNonAlphanumeric = false;
})
.AddEntityFrameworkStores<SocialDbContext>();

// 3. Cấu hình JWT (Yêu cầu B3)
builder.Services.AddAuthentication(options => {
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options => {
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("DayLaCaiKeySieuBaoMatCuaTuiNha123456789"))
    };
});

// 4. Đăng ký Services (Yêu cầu B4 - SOLID)
builder.Services.AddScoped<IPostService, PostService>();

builder.Services.AddControllers().AddJsonOptions(x =>
                x.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(); // (Yêu cầu B2.2)

builder.Services.AddCors(options => {
    options.AddPolicy("AllowAll", policy => policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});
builder.Services.AddSignalR();

var app = builder.Build();
// --- THÊM ĐOẠN NÀY VÀO ---
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<SocialDbContext>();
    try
    {
        // Đảm bảo Database đã được tạo
        context.Database.EnsureCreated();
        // Gọi hàm Seed để nạp bài viết mẫu
        SeedData.Initialize(context);
    }
    catch (Exception ex)
    {
        // Log lỗi nếu có (ví dụ: lỗi kết nối SQL)
        Console.WriteLine("Lỗi Seed Data: " + ex.Message);
    }
}
// -------------------------

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseStaticFiles();
app.UseRouting();
app.UseCors("AllowAll");
app.UseAuthentication();
app.UseAuthorization();
app.MapHub<NotificationHub>("/notificationHub");
app.MapControllers();
app.Run();