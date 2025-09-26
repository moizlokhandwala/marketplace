using MarketplaceAPI.Models;

namespace MarketplaceAPI.Services;

public interface IJwtService
{
    Task<string> GenerateTokenAsync(User user);
    string GenerateRefreshToken();
    Task<bool> ValidateTokenAsync(string token);
}
