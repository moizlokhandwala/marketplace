using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MarketplaceAPI.Data;
using MarketplaceAPI.DTOs;

namespace MarketplaceAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly MarketplaceDbContext _context;
    private readonly ILogger<CategoriesController> _logger;

    public CategoriesController(MarketplaceDbContext context, ILogger<CategoriesController> logger)
    {
        _context = context;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CategoryDto>>> GetCategories([FromQuery] bool includeSubCategories = true)
    {
        try
        {
            var query = _context.Categories
                .Where(c => c.IsActive);

            if (includeSubCategories)
            {
                query = query.Include(c => c.SubCategories.Where(sc => sc.IsActive));
            }

            var categories = await query
                .Where(c => c.ParentCategoryId == null) // Only root categories
                .OrderBy(c => c.SortOrder)
                .ThenBy(c => c.Name)
                .ToListAsync();

            var categoryDtos = categories.Select(MapToCategoryDto).ToList();

            // Add product counts
            foreach (var categoryDto in categoryDtos)
            {
                categoryDto.ProductCount = await _context.Products
                    .CountAsync(p => p.CategoryId == categoryDto.Id && p.IsActive);

                // Add product counts for subcategories
                foreach (var subCategory in categoryDto.SubCategories)
                {
                    subCategory.ProductCount = await _context.Products
                        .CountAsync(p => p.CategoryId == subCategory.Id && p.IsActive);
                }
            }

            return Ok(categoryDtos);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving categories");
            return StatusCode(500, new { message = "An error occurred while retrieving categories" });
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CategoryDto>> GetCategory(int id)
    {
        try
        {
            var category = await _context.Categories
                .Include(c => c.ParentCategory)
                .Include(c => c.SubCategories.Where(sc => sc.IsActive))
                .FirstOrDefaultAsync(c => c.Id == id && c.IsActive);

            if (category == null)
            {
                return NotFound(new { message = "Category not found" });
            }

            var categoryDto = MapToCategoryDto(category);
            categoryDto.ProductCount = await _context.Products
                .CountAsync(p => p.CategoryId == categoryDto.Id && p.IsActive);

            return Ok(categoryDto);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving category {CategoryId}", id);
            return StatusCode(500, new { message = "An error occurred while retrieving the category" });
        }
    }

    [HttpGet("by-slug/{slug}")]
    public async Task<ActionResult<CategoryDto>> GetCategoryBySlug(string slug)
    {
        try
        {
            var category = await _context.Categories
                .Include(c => c.ParentCategory)
                .Include(c => c.SubCategories.Where(sc => sc.IsActive))
                .FirstOrDefaultAsync(c => c.Slug == slug && c.IsActive);

            if (category == null)
            {
                return NotFound(new { message = "Category not found" });
            }

            var categoryDto = MapToCategoryDto(category);
            categoryDto.ProductCount = await _context.Products
                .CountAsync(p => p.CategoryId == categoryDto.Id && p.IsActive);

            return Ok(categoryDto);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving category by slug {Slug}", slug);
            return StatusCode(500, new { message = "An error occurred while retrieving the category" });
        }
    }

    [HttpGet("featured")]
    public async Task<ActionResult<IEnumerable<CategoryDto>>> GetFeaturedCategories([FromQuery] int limit = 6)
    {
        try
        {
            var categories = await _context.Categories
                .Where(c => c.IsActive && c.ParentCategoryId == null)
                .OrderBy(c => c.SortOrder)
                .Take(limit)
                .ToListAsync();

            var categoryDtos = categories.Select(MapToCategoryDto).ToList();

            // Add product counts
            foreach (var categoryDto in categoryDtos)
            {
                categoryDto.ProductCount = await _context.Products
                    .CountAsync(p => p.CategoryId == categoryDto.Id && p.IsActive);
            }

            return Ok(categoryDtos);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving featured categories");
            return StatusCode(500, new { message = "An error occurred while retrieving featured categories" });
        }
    }

    private static CategoryDto MapToCategoryDto(Models.Category category)
    {
        return new CategoryDto
        {
            Id = category.Id,
            Name = category.Name,
            Description = category.Description,
            ImageUrl = category.ImageUrl,
            Slug = category.Slug,
            ParentCategoryId = category.ParentCategoryId,
            IsActive = category.IsActive,
            SortOrder = category.SortOrder,
            CreatedAt = category.CreatedAt,
            UpdatedAt = category.UpdatedAt,
            ParentCategory = category.ParentCategory != null ? new CategoryDto
            {
                Id = category.ParentCategory.Id,
                Name = category.ParentCategory.Name,
                Description = category.ParentCategory.Description,
                ImageUrl = category.ParentCategory.ImageUrl,
                Slug = category.ParentCategory.Slug,
                ParentCategoryId = category.ParentCategory.ParentCategoryId,
                IsActive = category.ParentCategory.IsActive,
                SortOrder = category.ParentCategory.SortOrder,
                CreatedAt = category.ParentCategory.CreatedAt,
                UpdatedAt = category.ParentCategory.UpdatedAt
            } : null,
            SubCategories = category.SubCategories?.Select(sc => new CategoryDto
            {
                Id = sc.Id,
                Name = sc.Name,
                Description = sc.Description,
                ImageUrl = sc.ImageUrl,
                Slug = sc.Slug,
                ParentCategoryId = sc.ParentCategoryId,
                IsActive = sc.IsActive,
                SortOrder = sc.SortOrder,
                CreatedAt = sc.CreatedAt,
                UpdatedAt = sc.UpdatedAt
            }).OrderBy(sc => sc.SortOrder).ToList() ?? new List<CategoryDto>()
        };
    }
}
