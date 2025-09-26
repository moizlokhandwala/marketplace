using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;
using MarketplaceAPI.Data;
using MarketplaceAPI.Models;
using MarketplaceAPI.Services;
using MarketplaceAPI.Configuration;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Configure Database Settings
var databaseSettings = new DatabaseSettings();
builder.Configuration.GetSection("DatabaseSettings").Bind(databaseSettings);

// Log the loaded configuration
Console.WriteLine($"=== DATABASE CONFIGURATION DEBUG ===");
Console.WriteLine($"Provider: {databaseSettings.Provider}");
Console.WriteLine($"SQL Server Connection: {MaskPasswordForLogging(databaseSettings.SqlServerConnection)}");
Console.WriteLine($"PostgreSQL Connection: {MaskPasswordForLogging(databaseSettings.PostgreSqlConnection)}");
Console.WriteLine($"=====================================");

// If no specific provider is configured, use connection strings to determine provider
if (databaseSettings.Provider == DatabaseProvider.SqlServer && string.IsNullOrEmpty(databaseSettings.SqlServerConnection))
{
    databaseSettings.SqlServerConnection = builder.Configuration.GetConnectionString("DefaultConnection") ?? "";
    Console.WriteLine($"Updated SQL Server Connection from DefaultConnection: {MaskPasswordForLogging(databaseSettings.SqlServerConnection)}");
}
if (string.IsNullOrEmpty(databaseSettings.PostgreSqlConnection))
{
    databaseSettings.PostgreSqlConnection = builder.Configuration.GetConnectionString("PostgreSqlConnection") ?? "";
    Console.WriteLine($"Updated PostgreSQL Connection from ConnectionStrings: {MaskPasswordForLogging(databaseSettings.PostgreSqlConnection)}");
}

static string MaskPasswordForLogging(string connectionString)
{
    if (string.IsNullOrEmpty(connectionString))
        return "EMPTY";
    
    return System.Text.RegularExpressions.Regex.Replace(
        connectionString, 
        @"Password=([^;]+)", 
        "Password=***", 
        System.Text.RegularExpressions.RegexOptions.IgnoreCase);
}

// Register database settings and configuration service
builder.Services.AddSingleton(databaseSettings);
builder.Services.AddScoped<IDatabaseConfigurationService, DatabaseConfigurationService>();

// Configure Entity Framework with dynamic provider
builder.Services.AddDbContext<MarketplaceDbContext>((serviceProvider, options) =>
{
    var dbConfigService = serviceProvider.GetRequiredService<IDatabaseConfigurationService>();
    dbConfigService.ConfigureDatabase(options, databaseSettings);
});

// Configure Identity
builder.Services.AddIdentity<User, IdentityRole>(options =>
{
    // Password settings
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireNonAlphanumeric = false;
    options.Password.RequiredLength = 6;

    // User settings
    options.User.RequireUniqueEmail = true;
    options.SignIn.RequireConfirmedEmail = false;
})
.AddEntityFrameworkStores<MarketplaceDbContext>()
.AddDefaultTokenProviders();

// Configure JWT Authentication
var jwtSettings = builder.Configuration.GetSection("JwtSettings");
var key = Encoding.ASCII.GetBytes(jwtSettings["SecretKey"]!);

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.RequireHttpsMetadata = false;
    options.SaveToken = true;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(key),
        ValidateIssuer = true,
        ValidIssuer = jwtSettings["Issuer"],
        ValidateAudience = true,
        ValidAudience = jwtSettings["Audience"],
        ValidateLifetime = true,
        ClockSkew = TimeSpan.Zero
    };
});

// Add custom services
builder.Services.AddScoped<IJwtService, JwtService>();

// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowNextJS", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "https://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Configure Swagger/OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Marketplace API",
        Version = "v1",
        Description = "A comprehensive marketplace API for e-commerce applications"
    });

    // Add JWT authentication to Swagger
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Description = "JWT Authorization header using the Bearer scheme. Enter 'Bearer' [space] and then your token in the text input below.",
        Name = "Authorization",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            new string[] {}
        }
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Marketplace API V1");
        c.RoutePrefix = string.Empty; // Set Swagger UI at the app's root
    });
}

app.UseHttpsRedirection();

app.UseCors("AllowNextJS");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Seed the database
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        var context = services.GetRequiredService<MarketplaceDbContext>();
        var userManager = services.GetRequiredService<UserManager<User>>();
        var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();
        
        await DbSeeder.SeedAsync(context, userManager, roleManager);
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "An error occurred while seeding the database.");
    }
}

app.Run();
