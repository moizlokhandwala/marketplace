using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using MarketplaceAPI.Models;

namespace MarketplaceAPI.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(MarketplaceDbContext context, UserManager<User> userManager, RoleManager<IdentityRole> roleManager)
    {
        Console.WriteLine("=== DATABASE SEEDING DEBUG ===");
        Console.WriteLine("Starting database seeding process...");
        
        try
        {
            Console.WriteLine("Attempting to ensure database is created...");
            // Ensure database is created
            await context.Database.EnsureCreatedAsync();
            Console.WriteLine("Database creation/verification completed successfully.");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"ERROR during database creation: {ex.Message}");
            Console.WriteLine($"Connection string being used: {context.Database.GetConnectionString()}");
            throw;
        }

        // Seed Roles
        await SeedRolesAsync(roleManager);

        // Seed Categories
        await SeedCategoriesAsync(context);

        // Seed Users
        await SeedUsersAsync(userManager);

        // Seed Products
        await SeedProductsAsync(context);

        await context.SaveChangesAsync();
    }

    private static async Task SeedRolesAsync(RoleManager<IdentityRole> roleManager)
    {
        string[] roles = { "Admin", "Seller", "Customer" };

        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole(role));
            }
        }
    }

    private static async Task SeedCategoriesAsync(MarketplaceDbContext context)
    {
        if (await context.Categories.AnyAsync())
            return;

        var categories = new List<Category>
        {
            new Category
            {
                Name = "Electronics",
                Description = "Electronic devices and gadgets",
                Slug = "electronics",
                ImageUrl = "/images/categories/electronics.jpg",
                SortOrder = 1
            },
            new Category
            {
                Name = "Clothing",
                Description = "Fashion and apparel",
                Slug = "clothing",
                ImageUrl = "/images/categories/clothing.jpg",
                SortOrder = 2
            },
            new Category
            {
                Name = "Home & Garden",
                Description = "Home improvement and garden supplies",
                Slug = "home-garden",
                ImageUrl = "/images/categories/home-garden.jpg",
                SortOrder = 3
            },
            new Category
            {
                Name = "Sports & Outdoors",
                Description = "Sports equipment and outdoor gear",
                Slug = "sports-outdoors",
                ImageUrl = "/images/categories/sports.jpg",
                SortOrder = 4
            },
            new Category
            {
                Name = "Books",
                Description = "Books and educational materials",
                Slug = "books",
                ImageUrl = "/images/categories/books.jpg",
                SortOrder = 5
            }
        };

        context.Categories.AddRange(categories);
        await context.SaveChangesAsync();

        // Add subcategories
        var electronics = await context.Categories.FirstAsync(c => c.Slug == "electronics");
        var clothing = await context.Categories.FirstAsync(c => c.Slug == "clothing");

        var subCategories = new List<Category>
        {
            new Category
            {
                Name = "Smartphones",
                Description = "Mobile phones and accessories",
                Slug = "smartphones",
                ParentCategoryId = electronics.Id,
                SortOrder = 1
            },
            new Category
            {
                Name = "Laptops",
                Description = "Laptops and computers",
                Slug = "laptops",
                ParentCategoryId = electronics.Id,
                SortOrder = 2
            },
            new Category
            {
                Name = "Men's Clothing",
                Description = "Clothing for men",
                Slug = "mens-clothing",
                ParentCategoryId = clothing.Id,
                SortOrder = 1
            },
            new Category
            {
                Name = "Women's Clothing",
                Description = "Clothing for women",
                Slug = "womens-clothing",
                ParentCategoryId = clothing.Id,
                SortOrder = 2
            }
        };

        context.Categories.AddRange(subCategories);
    }

    private static async Task SeedUsersAsync(UserManager<User> userManager)
    {
        // Admin User
        if (await userManager.FindByEmailAsync("admin@marketplace.com") == null)
        {
            var adminUser = new User
            {
                UserName = "admin@marketplace.com",
                Email = "admin@marketplace.com",
                FirstName = "Admin",
                LastName = "User",
                EmailConfirmed = true,
                IsVerified = true
            };

            var result = await userManager.CreateAsync(adminUser, "Admin123!");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(adminUser, "Admin");
            }
        }

        // Seller User
        if (await userManager.FindByEmailAsync("seller@marketplace.com") == null)
        {
            var sellerUser = new User
            {
                UserName = "seller@marketplace.com",
                Email = "seller@marketplace.com",
                FirstName = "John",
                LastName = "Seller",
                EmailConfirmed = true,
                IsVerified = true,
                Bio = "Professional electronics seller with 5+ years experience"
            };

            var result = await userManager.CreateAsync(sellerUser, "Seller123!");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(sellerUser, "Seller");
            }
        }

        // Customer User
        if (await userManager.FindByEmailAsync("customer@marketplace.com") == null)
        {
            var customerUser = new User
            {
                UserName = "customer@marketplace.com",
                Email = "customer@marketplace.com",
                FirstName = "Jane",
                LastName = "Customer",
                EmailConfirmed = true,
                IsVerified = true
            };

            var result = await userManager.CreateAsync(customerUser, "Customer123!");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(customerUser, "Customer");
            }
        }
    }

    private static async Task SeedProductsAsync(MarketplaceDbContext context)
    {
        if (await context.Products.AnyAsync())
            return;

        var seller = await context.Users.FirstAsync(u => u.Email == "seller@marketplace.com");
        var electronicsCategory = await context.Categories.FirstAsync(c => c.Slug == "electronics");
        var smartphonesCategory = await context.Categories.FirstAsync(c => c.Slug == "smartphones");
        var laptopsCategory = await context.Categories.FirstAsync(c => c.Slug == "laptops");

        var products = new List<Product>
        {
            new Product
            {
                Name = "iPhone 15 Pro",
                Description = "Latest iPhone with advanced camera system",
                DetailedDescription = "The iPhone 15 Pro features a titanium design, A17 Pro chip, and professional camera system with 3x telephoto lens.",
                Price = 999.99m,
                CompareAtPrice = 1099.99m,
                SKU = "IPHONE15PRO",
                StockQuantity = 50,
                Slug = "iphone-15-pro",
                CategoryId = smartphonesCategory.Id,
                SellerId = seller.Id,
                IsFeatured = true,
                Weight = 0.187m,
                Dimensions = "146.6 x 70.6 x 8.25 mm"
            },
            new Product
            {
                Name = "MacBook Pro 14\"",
                Description = "Powerful laptop for professionals",
                DetailedDescription = "MacBook Pro with M3 chip delivers exceptional performance for demanding workflows.",
                Price = 1999.99m,
                SKU = "MBP14M3",
                StockQuantity = 25,
                Slug = "macbook-pro-14",
                CategoryId = laptopsCategory.Id,
                SellerId = seller.Id,
                IsFeatured = true,
                Weight = 1.6m,
                Dimensions = "312.6 x 221.2 x 15.5 mm"
            },
            new Product
            {
                Name = "Samsung Galaxy S24",
                Description = "Android flagship with AI features",
                DetailedDescription = "Galaxy S24 with advanced AI capabilities and stunning display technology.",
                Price = 799.99m,
                CompareAtPrice = 899.99m,
                SKU = "GALAXYS24",
                StockQuantity = 75,
                Slug = "samsung-galaxy-s24",
                CategoryId = smartphonesCategory.Id,
                SellerId = seller.Id,
                Weight = 0.167m,
                Dimensions = "147.0 x 70.6 x 7.6 mm"
            }
        };

        context.Products.AddRange(products);
        await context.SaveChangesAsync();

        // Add product images
        var iphone = await context.Products.FirstAsync(p => p.SKU == "IPHONE15PRO");
        var macbook = await context.Products.FirstAsync(p => p.SKU == "MBP14M3");
        var galaxy = await context.Products.FirstAsync(p => p.SKU == "GALAXYS24");

        var productImages = new List<ProductImage>
        {
            new ProductImage { ProductId = iphone.Id, ImageUrl = "/images/products/iphone-15-pro-1.jpg", AltText = "iPhone 15 Pro Front", IsPrimary = true, SortOrder = 1 },
            new ProductImage { ProductId = iphone.Id, ImageUrl = "/images/products/iphone-15-pro-2.jpg", AltText = "iPhone 15 Pro Back", SortOrder = 2 },
            new ProductImage { ProductId = macbook.Id, ImageUrl = "/images/products/macbook-pro-14-1.jpg", AltText = "MacBook Pro 14 Open", IsPrimary = true, SortOrder = 1 },
            new ProductImage { ProductId = macbook.Id, ImageUrl = "/images/products/macbook-pro-14-2.jpg", AltText = "MacBook Pro 14 Closed", SortOrder = 2 },
            new ProductImage { ProductId = galaxy.Id, ImageUrl = "/images/products/galaxy-s24-1.jpg", AltText = "Galaxy S24 Front", IsPrimary = true, SortOrder = 1 }
        };

        context.ProductImages.AddRange(productImages);

        // Add product attributes
        var productAttributes = new List<ProductAttribute>
        {
            new ProductAttribute { ProductId = iphone.Id, Name = "Storage", Value = "128GB", SortOrder = 1 },
            new ProductAttribute { ProductId = iphone.Id, Name = "Color", Value = "Natural Titanium", SortOrder = 2 },
            new ProductAttribute { ProductId = iphone.Id, Name = "Display", Value = "6.1-inch Super Retina XDR", SortOrder = 3 },
            new ProductAttribute { ProductId = macbook.Id, Name = "Processor", Value = "Apple M3 chip", SortOrder = 1 },
            new ProductAttribute { ProductId = macbook.Id, Name = "Memory", Value = "8GB unified memory", SortOrder = 2 },
            new ProductAttribute { ProductId = macbook.Id, Name = "Storage", Value = "512GB SSD", SortOrder = 3 },
            new ProductAttribute { ProductId = galaxy.Id, Name = "Storage", Value = "256GB", SortOrder = 1 },
            new ProductAttribute { ProductId = galaxy.Id, Name = "RAM", Value = "8GB", SortOrder = 2 },
            new ProductAttribute { ProductId = galaxy.Id, Name = "Display", Value = "6.2-inch Dynamic AMOLED 2X", SortOrder = 3 }
        };

        context.ProductAttributes.AddRange(productAttributes);
    }
}
