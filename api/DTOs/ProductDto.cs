namespace MarketplaceAPI.DTOs;

public class ProductDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? DetailedDescription { get; set; }
    public decimal Price { get; set; }
    public decimal? CompareAtPrice { get; set; }
    public string? SKU { get; set; }
    public int StockQuantity { get; set; }
    public string Slug { get; set; } = string.Empty;
    public bool IsActive { get; set; }
    public bool IsFeatured { get; set; }
    public bool IsDigital { get; set; }
    public decimal? Weight { get; set; }
    public string? Dimensions { get; set; }
    public int CategoryId { get; set; }
    public string SellerId { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Navigation properties
    public CategoryDto? Category { get; set; }
    public UserDto? Seller { get; set; }
    public List<ProductImageDto> ProductImages { get; set; } = new List<ProductImageDto>();
    public List<ProductAttributeDto> ProductAttributes { get; set; } = new List<ProductAttributeDto>();
    public List<ReviewDto> Reviews { get; set; } = new List<ReviewDto>();
    
    // Computed properties
    public decimal? DiscountPercentage => CompareAtPrice.HasValue && CompareAtPrice > Price 
        ? Math.Round(((CompareAtPrice.Value - Price) / CompareAtPrice.Value) * 100, 2) 
        : null;
    
    public double AverageRating => Reviews.Any() ? Reviews.Average(r => r.Rating) : 0;
    public int ReviewCount => Reviews.Count;
    public string? PrimaryImageUrl => ProductImages.FirstOrDefault(img => img.IsPrimary)?.ImageUrl 
        ?? ProductImages.FirstOrDefault()?.ImageUrl;
}

public class ProductImageDto
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string? AltText { get; set; }
    public int SortOrder { get; set; }
    public bool IsPrimary { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class ProductAttributeDto
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}

public class CategoryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
    public string Slug { get; set; } = string.Empty;
    public int? ParentCategoryId { get; set; }
    public bool IsActive { get; set; }
    public int SortOrder { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Navigation properties
    public CategoryDto? ParentCategory { get; set; }
    public List<CategoryDto> SubCategories { get; set; } = new List<CategoryDto>();
    public int ProductCount { get; set; }
}

public class ReviewDto
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string UserId { get; set; } = string.Empty;
    public int Rating { get; set; }
    public string? Title { get; set; }
    public string? Comment { get; set; }
    public bool IsVerified { get; set; }
    public bool IsApproved { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Navigation properties
    public UserDto? User { get; set; }
}
