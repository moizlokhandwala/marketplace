using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MarketplaceAPI.Models;

public class ProductAttribute
{
    public int Id { get; set; }

    public int ProductId { get; set; }

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [MaxLength(500)]
    public string Value { get; set; } = string.Empty;

    public int SortOrder { get; set; } = 0;

    // Navigation property
    [ForeignKey("ProductId")]
    public virtual Product Product { get; set; } = null!;
}
