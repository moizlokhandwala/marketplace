namespace MarketplaceAPI.Configuration;

public enum DatabaseProvider
{
    SqlServer,
    PostgreSQL
}

public class DatabaseSettings
{
    public DatabaseProvider Provider { get; set; } = DatabaseProvider.SqlServer;
    public string SqlServerConnection { get; set; } = string.Empty;
    public string PostgreSqlConnection { get; set; } = string.Empty;
    
    public string GetConnectionString()
    {
        return Provider switch
        {
            DatabaseProvider.SqlServer => SqlServerConnection,
            DatabaseProvider.PostgreSQL => PostgreSqlConnection,
            _ => throw new NotSupportedException($"Database provider {Provider} is not supported")
        };
    }
}
