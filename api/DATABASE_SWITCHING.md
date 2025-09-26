# Database Provider Switching Guide

This guide explains how to switch between SQL Server and PostgreSQL database providers in the Marketplace API.

## Overview

The Marketplace API supports both SQL Server and PostgreSQL databases with automatic configuration switching based on configuration parameters. This flexibility allows you to:

- Use SQL Server for Windows-based deployments
- Use PostgreSQL for Linux/Docker deployments or cloud platforms
- Switch between providers without code changes
- Maintain separate migration sets for each provider

## Configuration

### 1. Configuration Files

The API uses different configuration files for each database provider:

- `appsettings.json` - Default (SQL Server)
- `appsettings.Development.json` - Development (SQL Server)
- `appsettings.PostgreSQL.json` - PostgreSQL configuration

### 2. Database Settings

Configure the database provider in your `appsettings.json`:

```json
{
  "DatabaseSettings": {
    "Provider": "SqlServer", // or "PostgreSQL"
    "SqlServerConnection": "Server=(localdb)\\mssqllocaldb;Database=MarketplaceDB;Trusted_Connection=true;MultipleActiveResultSets=true;TrustServerCertificate=true",
    "PostgreSqlConnection": "Host=localhost;Database=MarketplaceDB;Username=postgres;Password=your_password"
  }
}
```

### 3. Environment-Based Configuration

You can also switch providers using environment variables or configuration profiles:

```bash
# Use PostgreSQL configuration
export ASPNETCORE_ENVIRONMENT=PostgreSQL
dotnet run

# Use SQL Server (default)
export ASPNETCORE_ENVIRONMENT=Development
dotnet run
```

## Database Migrations

### Using Migration Scripts

The API includes PowerShell and Bash scripts for managing migrations across different database providers:

#### PowerShell (Windows)
```powershell
# Add migration for SQL Server
.\Scripts\migrate-database.ps1 -Provider SqlServer -Action Add -MigrationName "InitialCreate"

# Add migration for PostgreSQL
.\Scripts\migrate-database.ps1 -Provider PostgreSQL -Action Add -MigrationName "InitialCreate"

# Update database
.\Scripts\migrate-database.ps1 -Provider SqlServer -Action Update
```

#### Bash (Linux/macOS)
```bash
# Make script executable
chmod +x Scripts/migrate-database.sh

# Add migration for SQL Server
./Scripts/migrate-database.sh --provider SqlServer --action Add --migration "InitialCreate"

# Add migration for PostgreSQL
./Scripts/migrate-database.sh --provider PostgreSQL --action Add --migration "InitialCreate"

# Update database
./Scripts/migrate-database.sh --provider SqlServer --action Update
```

### Manual Migration Commands

You can also run migrations manually:

#### SQL Server
```bash
# Set environment
export ASPNETCORE_ENVIRONMENT=Development

# Add migration
dotnet ef migrations add InitialCreate --output-dir Migrations

# Update database
dotnet ef database update
```

#### PostgreSQL
```bash
# Set environment
export ASPNETCORE_ENVIRONMENT=PostgreSQL

# Add migration
dotnet ef migrations add InitialCreate --output-dir Migrations/PostgreSQL

# Update database
dotnet ef database update
```

## Database-Specific Configurations

### Data Type Mappings

The API automatically handles database-specific data types:

| .NET Type | SQL Server | PostgreSQL |
|-----------|------------|------------|
| decimal   | decimal(18,2) | numeric(18,2) |
| string    | nvarchar(max) | text |
| DateTime  | datetime2 | timestamp |
| bool      | bit | boolean |

### Connection String Examples

#### SQL Server
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=MarketplaceDB;Trusted_Connection=true;MultipleActiveResultSets=true;TrustServerCertificate=true"
  }
}
```

#### PostgreSQL
```json
{
  "ConnectionStrings": {
    "PostgreSqlConnection": "Host=localhost;Database=MarketplaceDB;Username=postgres;Password=your_password;Port=5432"
  }
}
```

#### PostgreSQL with SSL
```json
{
  "ConnectionStrings": {
    "PostgreSqlConnection": "Host=your-server.com;Database=MarketplaceDB;Username=postgres;Password=your_password;Port=5432;SSL Mode=Require;Trust Server Certificate=true"
  }
}
```

## Deployment Scenarios

### 1. Development (SQL Server LocalDB)
```json
{
  "DatabaseSettings": {
    "Provider": "SqlServer",
    "SqlServerConnection": "Server=(localdb)\\mssqllocaldb;Database=MarketplaceDB_Dev;Trusted_Connection=true"
  }
}
```

### 2. Production Windows (SQL Server)
```json
{
  "DatabaseSettings": {
    "Provider": "SqlServer",
    "SqlServerConnection": "Server=your-sql-server;Database=MarketplaceDB;User Id=your-user;Password=your-password;Encrypt=true;TrustServerCertificate=false"
  }
}
```

### 3. Production Linux/Docker (PostgreSQL)
```json
{
  "DatabaseSettings": {
    "Provider": "PostgreSQL",
    "PostgreSqlConnection": "Host=postgres-server;Database=MarketplaceDB;Username=postgres;Password=your-password;Port=5432"
  }
}
```

### 4. Cloud Deployment (Azure PostgreSQL)
```json
{
  "DatabaseSettings": {
    "Provider": "PostgreSQL",
    "PostgreSqlConnection": "Host=your-server.postgres.database.azure.com;Database=MarketplaceDB;Username=your-user@your-server;Password=your-password;Port=5432;SSL Mode=Require"
  }
}
```

## Docker Configuration

### SQL Server Container
```yaml
version: '3.8'
services:
  sqlserver:
    image: mcr.microsoft.com/mssql/server:2022-latest
    environment:
      - ACCEPT_EULA=Y
      - SA_PASSWORD=YourStrong@Passw0rd
    ports:
      - "1433:1433"
  
  api:
    build: .
    environment:
      - DatabaseSettings__Provider=SqlServer
      - DatabaseSettings__SqlServerConnection=Server=sqlserver;Database=MarketplaceDB;User Id=sa;Password=YourStrong@Passw0rd
    depends_on:
      - sqlserver
```

### PostgreSQL Container
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=MarketplaceDB
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=your_password
    ports:
      - "5432:5432"
  
  api:
    build: .
    environment:
      - ASPNETCORE_ENVIRONMENT=PostgreSQL
      - DatabaseSettings__Provider=PostgreSQL
      - DatabaseSettings__PostgreSqlConnection=Host=postgres;Database=MarketplaceDB;Username=postgres;Password=your_password
    depends_on:
      - postgres
```

## Migration Directory Structure

```
api/
├── Migrations/              # SQL Server migrations
│   ├── 20231201000000_InitialCreate.cs
│   └── 20231201000000_InitialCreate.Designer.cs
├── Migrations/PostgreSQL/   # PostgreSQL migrations
│   ├── 20231201000000_InitialCreate.cs
│   └── 20231201000000_InitialCreate.Designer.cs
└── Scripts/
    ├── migrate-database.ps1
    └── migrate-database.sh
```

## Troubleshooting

### Common Issues

1. **Migration conflicts**: Keep separate migration folders for each provider
2. **Connection string format**: Ensure correct format for each database type
3. **Data type issues**: The API handles most conversions automatically
4. **Environment variables**: Make sure `ASPNETCORE_ENVIRONMENT` is set correctly

### Verification Commands

```bash
# Check current provider
dotnet ef dbcontext info

# List migrations
dotnet ef migrations list

# Generate SQL script
dotnet ef migrations script
```

## Best Practices

1. **Separate Migrations**: Always use separate migration folders for different providers
2. **Environment Configuration**: Use environment-specific configuration files
3. **Connection Security**: Use secure connection strings in production
4. **Backup Strategy**: Implement appropriate backup strategies for each database type
5. **Testing**: Test migrations on both database providers before deployment

## White-Label SaaS Considerations

For the planned white-label SaaS expansion:

1. **Multi-Tenancy**: Consider tenant-specific database selection
2. **Configuration Management**: Use external configuration stores
3. **Deployment Flexibility**: Support both database types for different clients
4. **Performance Optimization**: Database-specific performance tuning
5. **Monitoring**: Implement database-agnostic monitoring solutions
