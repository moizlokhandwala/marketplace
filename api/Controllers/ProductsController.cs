using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MarketplaceAPI.Data;
using MarketplaceAPI.DTOs;
using MarketplaceAPI.Models;

namespace MarketplaceAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly MarketplaceDbContext _context;
    private readonly ILogger<ProductsController> _logger;

    public ProductsController(MarketplaceDbContext context, ILogger<ProductsController> logger)
    {
        _context = context;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetProducts(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 12,
        [FromQuery] string? category = null,
        [FromQuery] bool? featured = null,
        [FromQuery] decimal? minPrice = null,
        [FromQuery] decimal? maxPrice = null,
        [FromQuery] string? search = null,
        [FromQuery] string? sortBy = "created")
    {
        try
        {
            var query = _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.ProductImages)
                .Include(p => p.ProductAttributes)
                .Include(p => p.Reviews)
                    .ThenInclude(r => r.User)
                .Where(p => p.IsActive);

            // Apply filters
            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(p => p.Category.Slug == category);
            }

            if (featured.HasValue)
            {
                query = query.Where(p => p.IsFeatured == featured.Value);
            }

            if (minPrice.HasValue)
            {
                query = query.Where(p => p.Price >= minPrice.Value);
            }

            if (maxPrice.HasValue)
            {
                query = query.Where(p => p.Price <= maxPrice.Value);
            }

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(p => p.Name.Contains(search) || 
                                        p.Description!.Contains(search) ||
                                        p.Category.Name.Contains(search));
            }

            // Apply sorting
            query = sortBy?.ToLower() switch
            {
                "price_asc" => query.OrderBy(p => p.Price),
                "price_desc" => query.OrderByDescending(p => p.Price),
                "name" => query.OrderBy(p => p.Name),
                "rating" => query.OrderByDescending(p => p.Reviews.Any() ? p.Reviews.Average(r => r.Rating) : 0),
                "created" => query.OrderByDescending(p => p.CreatedAt),
                _ => query.OrderByDescending(p => p.CreatedAt)
            };

            // Apply pagination
            var totalCount = await query.CountAsync();
            var products = await query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var productDtos = products.Select(MapToProductDto).ToList();

            Response.Headers.Add("X-Total-Count", totalCount.ToString());
            Response.Headers.Add("X-Page", page.ToString());
            Response.Headers.Add("X-Page-Size", pageSize.ToString());
            Response.Headers.Add("X-Total-Pages", ((int)Math.Ceiling((double)totalCount / pageSize)).ToString());

            return Ok(productDtos);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving products");
            return StatusCode(500, new { message = "An error occurred while retrieving products" });
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ProductDto>> GetProduct(int id)
    {
        try
        {
            var product = await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.ProductImages)
                .Include(p => p.ProductAttributes)
                .Include(p => p.Reviews)
                    .ThenInclude(r => r.User)
                .FirstOrDefaultAsync(p => p.Id == id && p.IsActive);

            if (product == null)
            {
                return NotFound(new { message = "Product not found" });
            }

            var productDto = MapToProductDto(product);
            return Ok(productDto);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving product {ProductId}", id);
            return StatusCode(500, new { message = "An error occurred while retrieving the product" });
        }
    }

    [HttpGet("featured")]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetFeaturedProducts([FromQuery] int limit = 8)
    {
        try
        {
            var products = await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.ProductImages)
                .Include(p => p.ProductAttributes)
                .Include(p => p.Reviews)
                    .ThenInclude(r => r.User)
                .Where(p => p.IsActive && p.IsFeatured)
                .OrderByDescending(p => p.CreatedAt)
                .Take(limit)
                .ToListAsync();

            var productDtos = products.Select(MapToProductDto).ToList();
            return Ok(productDtos);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving featured products");
            return StatusCode(500, new { message = "An error occurred while retrieving featured products" });
        }
    }

    [HttpGet("by-category/{categorySlug}")]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetProductsByCategory(
        string categorySlug,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 12)
    {
        try
        {
            var query = _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.ProductImages)
                .Include(p => p.ProductAttributes)
                .Include(p => p.Reviews)
                    .ThenInclude(r => r.User)
                .Where(p => p.IsActive && p.Category.Slug == categorySlug);

            var totalCount = await query.CountAsync();
            var products = await query
                .OrderByDescending(p => p.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var productDtos = products.Select(MapToProductDto).ToList();

            Response.Headers.Add("X-Total-Count", totalCount.ToString());
            Response.Headers.Add("X-Page", page.ToString());
            Response.Headers.Add("X-Page-Size", pageSize.ToString());
            Response.Headers.Add("X-Total-Pages", ((int)Math.Ceiling((double)totalCount / pageSize)).ToString());

            return Ok(productDtos);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving products for category {CategorySlug}", categorySlug);
            return StatusCode(500, new { message = "An error occurred while retrieving products" });
        }
    }

    private static ProductDto MapToProductDto(Product product)
    {
        return new ProductDto
        {
            Id = product.Id,
            Name = product.Name,
            Description = product.Description,
            DetailedDescription = product.DetailedDescription,
            Price = product.Price,
            CompareAtPrice = product.CompareAtPrice,
            SKU = product.SKU,
            StockQuantity = product.StockQuantity,
            Slug = product.Slug,
            IsActive = product.IsActive,
            IsFeatured = product.IsFeatured,
            IsDigital = product.IsDigital,
            Weight = product.Weight,
            Dimensions = product.Dimensions,
            CategoryId = product.CategoryId,
            SellerId = product.SellerId,
            CreatedAt = product.CreatedAt,
            UpdatedAt = product.UpdatedAt,
            Category = product.Category != null ? new CategoryDto
            {
                Id = product.Category.Id,
                Name = product.Category.Name,
                Description = product.Category.Description,
                ImageUrl = product.Category.ImageUrl,
                Slug = product.Category.Slug,
                ParentCategoryId = product.Category.ParentCategoryId,
                IsActive = product.Category.IsActive,
                SortOrder = product.Category.SortOrder,
                CreatedAt = product.Category.CreatedAt,
                UpdatedAt = product.Category.UpdatedAt
            } : null,
            Seller = product.Seller != null ? new UserDto
            {
                Id = product.Seller.Id,
                Email = product.Seller.Email!,
                FirstName = product.Seller.FirstName,
                LastName = product.Seller.LastName,
                Bio = product.Seller.Bio,
                ProfileImageUrl = product.Seller.ProfileImageUrl,
                IsVerified = product.Seller.IsVerified,
                CreatedAt = product.Seller.CreatedAt
            } : null,
            ProductImages = product.ProductImages.Select(img => new ProductImageDto
            {
                Id = img.Id,
                ProductId = img.ProductId,
                ImageUrl = img.ImageUrl,
                AltText = img.AltText,
                SortOrder = img.SortOrder,
                IsPrimary = img.IsPrimary,
                CreatedAt = img.CreatedAt
            }).OrderBy(img => img.SortOrder).ToList(),
            ProductAttributes = product.ProductAttributes.Select(attr => new ProductAttributeDto
            {
                Id = attr.Id,
                ProductId = attr.ProductId,
                Name = attr.Name,
                Value = attr.Value,
                SortOrder = attr.SortOrder
            }).OrderBy(attr => attr.SortOrder).ToList(),
            Reviews = product.Reviews.Where(r => r.IsApproved).Select(review => new ReviewDto
            {
                Id = review.Id,
                ProductId = review.ProductId,
                UserId = review.UserId,
                Rating = review.Rating,
                Title = review.Title,
                Comment = review.Comment,
                IsVerified = review.IsVerified,
                IsApproved = review.IsApproved,
                CreatedAt = review.CreatedAt,
                UpdatedAt = review.UpdatedAt,
                User = review.User != null ? new UserDto
                {
                    Id = review.User.Id,
                    Email = review.User.Email!,
                    FirstName = review.User.FirstName,
                    LastName = review.User.LastName,
                    ProfileImageUrl = review.User.ProfileImageUrl,
                    IsVerified = review.User.IsVerified,
                    CreatedAt = review.User.CreatedAt
                } : null
            }).OrderByDescending(r => r.CreatedAt).ToList()
        };
    }
}
