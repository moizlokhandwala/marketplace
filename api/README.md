# Marketplace API

A comprehensive .NET Core Web API backend for the marketplace application, designed to support both current marketplace functionality and future white-label SaaS expansion.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: Complete user registration, login, and profile management
- **Product Management**: Full CRUD operations for products with categories, images, and attributes
- **Order Management**: Shopping cart, order processing, and order history
- **Review System**: Product reviews and ratings
- **Database Seeding**: Automatic database setup with sample data

## Technology Stack

- **.NET 9.0**: Latest .NET framework
- **Entity Framework Core**: ORM for database operations
- **SQL Server / PostgreSQL**: Configurable database providers
- **ASP.NET Core Identity**: User authentication and authorization
- **JWT Bearer Authentication**: Stateless authentication
- **Swagger/OpenAPI**: API documentation and testing
- **BCrypt**: Password hashing

## Project Structure

```
api/
├── Controllers/          # API controllers
│   └── AuthController.cs # Authentication endpoints
├── Data/                 # Database context and seeding
│   ├── MarketplaceDbContext.cs
│   └── DbSeeder.cs
├── DTOs/                 # Data Transfer Objects
│   ├── LoginDto.cs
│   └── UserDto.cs
├── Models/               # Entity models
│   ├── User.cs
│   ├── Product.cs
│   ├── Category.cs
│   ├── Order.cs
│   └── ...
├── Services/             # Business logic services
│   ├── IJwtService.cs
│   └── JwtService.cs
└── Program.cs           # Application entry point
```

## Getting Started

### Prerequisites

- .NET 9.0 SDK
- SQL Server or SQL Server LocalDB
- Visual Studio 2022 or VS Code

### Installation

1. **Navigate to the API directory**:
   ```bash
   cd api
   ```

2. **Restore NuGet packages**:
   ```bash
   dotnet restore
   ```

3. **Update database connection string** in `appsettings.json` if needed

4. **Create and run database migrations**:
   
   **For SQL Server (default)**:
   ```bash
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```
   
   **For PostgreSQL**:
   ```bash
   # Using PowerShell script (Windows)
   .\Scripts\migrate-database.ps1 -Provider PostgreSQL -Action Add -MigrationName "InitialCreate"
   .\Scripts\migrate-database.ps1 -Provider PostgreSQL -Action Update
   
   # Using Bash script (Linux/macOS)
   ./Scripts/migrate-database.sh --provider PostgreSQL --action Add --migration "InitialCreate"
   ./Scripts/migrate-database.sh --provider PostgreSQL --action Update
   ```

5. **Run the application**:
   ```bash
   dotnet run
   ```

The API will be available at:
- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`
- Swagger UI: `https://localhost:5001` (root path)

## API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Sample Login Credentials

The database is automatically seeded with sample users:

**Admin User**:
- Email: `admin@marketplace.com`
- Password: `Admin123!`
- Role: Admin

**Seller User**:
- Email: `seller@marketplace.com`
- Password: `Seller123!`
- Role: Seller

**Customer User**:
- Email: `customer@marketplace.com`
- Password: `Customer123!`
- Role: Customer

## Configuration

### Database Provider Selection

The API supports both SQL Server and PostgreSQL. Configure the database provider in `appsettings.json`:

```json
{
  "DatabaseSettings": {
    "Provider": "SqlServer", // or "PostgreSQL"
    "SqlServerConnection": "Server=(localdb)\\mssqllocaldb;Database=MarketplaceDB;Trusted_Connection=true;MultipleActiveResultSets=true;TrustServerCertificate=true",
    "PostgreSqlConnection": "Host=localhost;Database=MarketplaceDB;Username=postgres;Password=your_password"
  }
}
```

**Switching to PostgreSQL**:
1. Update `DatabaseSettings.Provider` to `"PostgreSQL"`
2. Configure the PostgreSQL connection string
3. Run PostgreSQL-specific migrations

For detailed instructions, see [DATABASE_SWITCHING.md](DATABASE_SWITCHING.md).

### JWT Settings

Configure JWT authentication in `appsettings.json`:

```json
{
  "JwtSettings": {
    "SecretKey": "YourSuperSecretKeyThatIsAtLeast32CharactersLong!@#$%^&*()_+",
    "Issuer": "MarketplaceAPI",
    "Audience": "MarketplaceClient",
    "ExpiryInHours": "24"
  }
}
```

## Database Schema

The API includes comprehensive models for:

- **Users & Authentication**: User profiles, roles, and authentication
- **Products**: Products, categories, images, and attributes
- **Orders**: Shopping cart, orders, and order items
- **Reviews**: Product reviews and ratings

## CORS Configuration

The API is configured to allow requests from the Next.js frontend:

- Development: `http://localhost:3000`
- Production: Configure as needed

## Security Features

- **Password Hashing**: BCrypt for secure password storage
- **JWT Authentication**: Stateless authentication with configurable expiry
- **Role-based Authorization**: Admin, Seller, and Customer roles
- **Input Validation**: Comprehensive validation using Data Annotations
- **HTTPS Enforcement**: Secure communication in production

## Future Enhancements

This API is designed to support the planned white-label SaaS expansion with:

- Multi-tenant architecture support
- Theme and branding customization
- Advanced analytics and reporting
- Payment gateway integrations
- Advanced search and filtering

## Development

### Adding New Endpoints

1. Create DTOs in the `DTOs` folder
2. Add controllers in the `Controllers` folder
3. Implement business logic in `Services`
4. Update database models if needed

### Database Migrations

```bash
# Add new migration
dotnet ef migrations add MigrationName

# Update database
dotnet ef database update

# Remove last migration (if not applied)
dotnet ef migrations remove
```

## Testing

Use Swagger UI at the root URL to test API endpoints interactively. The interface includes:

- Authentication support (JWT Bearer tokens)
- Request/response examples
- Interactive endpoint testing
- API documentation

## Support

For questions or issues, please refer to the main marketplace project documentation or contact the development team.
