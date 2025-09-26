# Database Migration Script for Marketplace API
# Supports both SQL Server and PostgreSQL

param(
    [Parameter(Mandatory=$false)]
    [ValidateSet("SqlServer", "PostgreSQL")]
    [string]$Provider = "SqlServer",
    
    [Parameter(Mandatory=$false)]
    [string]$MigrationName = "InitialCreate",
    
    [Parameter(Mandatory=$false)]
    [ValidateSet("Add", "Update", "Remove", "List")]
    [string]$Action = "Add"
)

Write-Host "Marketplace API Database Migration Tool" -ForegroundColor Green
Write-Host "Provider: $Provider" -ForegroundColor Yellow
Write-Host "Action: $Action" -ForegroundColor Yellow

# Set environment variable for configuration
if ($Provider -eq "PostgreSQL") {
    $env:ASPNETCORE_ENVIRONMENT = "PostgreSQL"
    Write-Host "Using PostgreSQL configuration" -ForegroundColor Cyan
} else {
    $env:ASPNETCORE_ENVIRONMENT = "Development"
    Write-Host "Using SQL Server configuration" -ForegroundColor Cyan
}

# Navigate to API directory
$apiPath = Split-Path -Parent $PSScriptRoot
Set-Location $apiPath

try {
    switch ($Action) {
        "Add" {
            Write-Host "Adding new migration: $MigrationName" -ForegroundColor Blue
            $migrationFolder = "Migrations"
            if ($Provider -eq "PostgreSQL") {
                $migrationFolder = "Migrations/PostgreSQL"
            }
            
            dotnet ef migrations add $MigrationName --output-dir $migrationFolder
            if ($LASTEXITCODE -eq 0) {
                Write-Host "Migration '$MigrationName' added successfully!" -ForegroundColor Green
            } else {
                Write-Host "Failed to add migration!" -ForegroundColor Red
                exit 1
            }
        }
        
        "Update" {
            Write-Host "Updating database..." -ForegroundColor Blue
            dotnet ef database update
            if ($LASTEXITCODE -eq 0) {
                Write-Host "Database updated successfully!" -ForegroundColor Green
            } else {
                Write-Host "Failed to update database!" -ForegroundColor Red
                exit 1
            }
        }
        
        "Remove" {
            Write-Host "Removing last migration..." -ForegroundColor Blue
            dotnet ef migrations remove
            if ($LASTEXITCODE -eq 0) {
                Write-Host "Last migration removed successfully!" -ForegroundColor Green
            } else {
                Write-Host "Failed to remove migration!" -ForegroundColor Red
                exit 1
            }
        }
        
        "List" {
            Write-Host "Listing migrations..." -ForegroundColor Blue
            dotnet ef migrations list
        }
    }
} catch {
    Write-Host "An error occurred: $_" -ForegroundColor Red
    exit 1
} finally {
    # Reset environment variable
    Remove-Item Env:ASPNETCORE_ENVIRONMENT -ErrorAction SilentlyContinue
}

Write-Host "Migration operation completed!" -ForegroundColor Green
