#!/bin/bash

# Database Migration Script for Marketplace API
# Supports both SQL Server and PostgreSQL

PROVIDER="SqlServer"
MIGRATION_NAME="InitialCreate"
ACTION="Add"

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -p|--provider)
            PROVIDER="$2"
            shift 2
            ;;
        -m|--migration)
            MIGRATION_NAME="$2"
            shift 2
            ;;
        -a|--action)
            ACTION="$2"
            shift 2
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo "Options:"
            echo "  -p, --provider    Database provider (SqlServer|PostgreSQL) [default: SqlServer]"
            echo "  -m, --migration   Migration name [default: InitialCreate]"
            echo "  -a, --action      Action to perform (Add|Update|Remove|List) [default: Add]"
            echo "  -h, --help        Show this help message"
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            exit 1
            ;;
    esac
done

echo -e "\033[32mMarketplace API Database Migration Tool\033[0m"
echo -e "\033[33mProvider: $PROVIDER\033[0m"
echo -e "\033[33mAction: $ACTION\033[0m"

# Set environment variable for configuration
if [ "$PROVIDER" = "PostgreSQL" ]; then
    export ASPNETCORE_ENVIRONMENT="PostgreSQL"
    echo -e "\033[36mUsing PostgreSQL configuration\033[0m"
else
    export ASPNETCORE_ENVIRONMENT="Development"
    echo -e "\033[36mUsing SQL Server configuration\033[0m"
fi

# Navigate to API directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API_DIR="$(dirname "$SCRIPT_DIR")"
cd "$API_DIR"

case $ACTION in
    "Add")
        echo -e "\033[34mAdding new migration: $MIGRATION_NAME\033[0m"
        MIGRATION_FOLDER="Migrations"
        if [ "$PROVIDER" = "PostgreSQL" ]; then
            MIGRATION_FOLDER="Migrations/PostgreSQL"
        fi
        
        dotnet ef migrations add "$MIGRATION_NAME" --output-dir "$MIGRATION_FOLDER"
        if [ $? -eq 0 ]; then
            echo -e "\033[32mMigration '$MIGRATION_NAME' added successfully!\033[0m"
        else
            echo -e "\033[31mFailed to add migration!\033[0m"
            exit 1
        fi
        ;;
        
    "Update")
        echo -e "\033[34mUpdating database...\033[0m"
        dotnet ef database update
        if [ $? -eq 0 ]; then
            echo -e "\033[32mDatabase updated successfully!\033[0m"
        else
            echo -e "\033[31mFailed to update database!\033[0m"
            exit 1
        fi
        ;;
        
    "Remove")
        echo -e "\033[34mRemoving last migration...\033[0m"
        dotnet ef migrations remove
        if [ $? -eq 0 ]; then
            echo -e "\033[32mLast migration removed successfully!\033[0m"
        else
            echo -e "\033[31mFailed to remove migration!\033[0m"
            exit 1
        fi
        ;;
        
    "List")
        echo -e "\033[34mListing migrations...\033[0m"
        dotnet ef migrations list
        ;;
        
    *)
        echo -e "\033[31mInvalid action: $ACTION\033[0m"
        echo "Valid actions: Add, Update, Remove, List"
        exit 1
        ;;
esac

# Reset environment variable
unset ASPNETCORE_ENVIRONMENT

echo -e "\033[32mMigration operation completed!\033[0m"
