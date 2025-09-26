using Microsoft.EntityFrameworkCore;
using MarketplaceAPI.Configuration;
using MarketplaceAPI.Data;

namespace MarketplaceAPI.Services;

public interface IDatabaseConfigurationService
{
    void ConfigureDatabase(DbContextOptionsBuilder options, DatabaseSettings settings);
    DatabaseProvider GetCurrentProvider();
}

public class DatabaseConfigurationService : IDatabaseConfigurationService
{
    private readonly DatabaseSettings _settings;
    private readonly ILogger<DatabaseConfigurationService> _logger;

    public DatabaseConfigurationService(DatabaseSettings settings, ILogger<DatabaseConfigurationService> logger)
    {
        _settings = settings;
        _logger = logger;
    }

    public void ConfigureDatabase(DbContextOptionsBuilder options, DatabaseSettings settings)
    {
        _logger.LogInformation("Configuring database with provider: {Provider}", settings.Provider);
        
        switch (settings.Provider)
        {
            case DatabaseProvider.SqlServer:
                var sqlConnectionString = MaskPassword(settings.SqlServerConnection);
                _logger.LogInformation("Using SQL Server connection: {ConnectionString}", sqlConnectionString);
                options.UseSqlServer(settings.SqlServerConnection, sqlOptions =>
                {
                    sqlOptions.MigrationsAssembly("MarketplaceAPI");
                    sqlOptions.EnableRetryOnFailure(
                        maxRetryCount: 3,
                        maxRetryDelay: TimeSpan.FromSeconds(30),
                        errorNumbersToAdd: null);
                });
                break;

            case DatabaseProvider.PostgreSQL:
                var pgConnectionString = MaskPassword(settings.PostgreSqlConnection);
                _logger.LogInformation("Using PostgreSQL connection: {ConnectionString}", pgConnectionString);
                _logger.LogInformation("PostgreSQL connection details - Host: {Host}, Database: {Database}, Username: {Username}", 
                    ExtractConnectionPart(settings.PostgreSqlConnection, "Host"),
                    ExtractConnectionPart(settings.PostgreSqlConnection, "Database"),
                    ExtractConnectionPart(settings.PostgreSqlConnection, "Username"));
                
                options.UseNpgsql(settings.PostgreSqlConnection, npgsqlOptions =>
                {
                    npgsqlOptions.MigrationsAssembly("MarketplaceAPI");
                    npgsqlOptions.EnableRetryOnFailure(
                        maxRetryCount: 3,
                        maxRetryDelay: TimeSpan.FromSeconds(30),
                        errorCodesToAdd: null);
                });
                break;

            default:
                throw new NotSupportedException($"Database provider {settings.Provider} is not supported");
        }
    }

    public DatabaseProvider GetCurrentProvider()
    {
        return _settings.Provider;
    }

    private string MaskPassword(string connectionString)
    {
        if (string.IsNullOrEmpty(connectionString))
            return connectionString;

        // Mask SQL Server password
        var maskedSql = System.Text.RegularExpressions.Regex.Replace(
            connectionString, 
            @"Password=([^;]+)", 
            "Password=***", 
            System.Text.RegularExpressions.RegexOptions.IgnoreCase);

        // Mask PostgreSQL password
        var maskedPg = System.Text.RegularExpressions.Regex.Replace(
            maskedSql, 
            @"Password=([^;]+)", 
            "Password=***", 
            System.Text.RegularExpressions.RegexOptions.IgnoreCase);

        return maskedPg;
    }

    private string ExtractConnectionPart(string connectionString, string key)
    {
        if (string.IsNullOrEmpty(connectionString))
            return "N/A";

        var match = System.Text.RegularExpressions.Regex.Match(
            connectionString, 
            $@"{key}=([^;]+)", 
            System.Text.RegularExpressions.RegexOptions.IgnoreCase);

        return match.Success ? match.Groups[1].Value : "N/A";
    }
}
