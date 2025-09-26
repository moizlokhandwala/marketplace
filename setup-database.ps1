# ================================
# MARKETPLACE DATABASE SETUP SCRIPT
# ================================

Write-Host "🚀 Setting up Marketplace Database..." -ForegroundColor Green

# Database connection parameters
$DB_HOST = "localhost"
$DB_PORT = "5432"
$DB_NAME = "marketplace"
$DB_USER = "postgres"

# Prompt for password if not set
if (-not $env:PGPASSWORD) {
    $DB_PASSWORD = Read-Host "Enter PostgreSQL password" -AsSecureString
    $env:PGPASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($DB_PASSWORD))
}

Write-Host "📋 Checking prerequisites..." -ForegroundColor Yellow

# Check if psql is available
try {
    psql --version | Out-Null
    Write-Host "✅ PostgreSQL client found" -ForegroundColor Green
} catch {
    Write-Host "❌ PostgreSQL client (psql) not found. Please install PostgreSQL." -ForegroundColor Red
    exit 1
}

# Check if database exists, create if not
Write-Host "🗄️ Checking database..." -ForegroundColor Yellow
$dbExists = psql -h $DB_HOST -p $DB_PORT -U $DB_USER -lqt | Select-String -Pattern "\s$DB_NAME\s"

if (-not $dbExists) {
    Write-Host "📦 Creating database '$DB_NAME'..." -ForegroundColor Yellow
    createdb -h $DB_HOST -p $DB_PORT -U $DB_USER $DB_NAME
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Database created successfully" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to create database" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✅ Database '$DB_NAME' already exists" -ForegroundColor Green
}

# Change to SQL directory
Set-Location "sql"

Write-Host "🏗️ Setting up database schema..." -ForegroundColor Yellow

# Execute SQL files in order
$sqlFiles = @(
    "01_auth_tables.sql",
    "02_product_tables.sql", 
    "03_cart_wishlist_tables.sql",
    "04_order_tables.sql",
    "05_review_tables.sql",
    "06_search_analytics_tables.sql",
    "07_saas_tables.sql",
    "08_seed_data.sql",
    "09_multi_vendor_enhancements.sql",
    "10_multi_vendor_seed_data.sql"
)

foreach ($file in $sqlFiles) {
    if (Test-Path $file) {
        Write-Host "📄 Executing $file..." -ForegroundColor Cyan
        psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f $file
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ $file executed successfully" -ForegroundColor Green
        } else {
            Write-Host "❌ Failed to execute $file" -ForegroundColor Red
            exit 1
        }
    } else {
        Write-Host "⚠️ File $file not found, skipping..." -ForegroundColor Yellow
    }
}

# Go back to project root
Set-Location ".."

Write-Host ""
Write-Host "🎉 Database setup completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Database Information:" -ForegroundColor Cyan
Write-Host "   Host: $DB_HOST" -ForegroundColor White
Write-Host "   Port: $DB_PORT" -ForegroundColor White  
Write-Host "   Database: $DB_NAME" -ForegroundColor White
Write-Host "   User: $DB_USER" -ForegroundColor White
Write-Host ""
Write-Host "👤 Sample Login Credentials:" -ForegroundColor Cyan
Write-Host "   Admin: admin@marketplace.com / admin123" -ForegroundColor White
Write-Host "   Seller: seller@marketplace.com / seller123" -ForegroundColor White
Write-Host "   Customer1: customer1@example.com / customer123" -ForegroundColor White
Write-Host "   Customer2: customer2@example.com / customer123" -ForegroundColor White
Write-Host ""
Write-Host "🔗 Connection String:" -ForegroundColor Cyan
Write-Host "   DATABASE_URL=`"postgresql://$DB_USER:YOUR_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME`"" -ForegroundColor White
Write-Host ""
Write-Host "📝 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Update your .env file with the DATABASE_URL" -ForegroundColor White
Write-Host "   2. Run: npm run db:generate" -ForegroundColor White
Write-Host "   3. Run: npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "🎯 Ready to start building your marketplace!" -ForegroundColor Green
