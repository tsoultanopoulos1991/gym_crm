#!/bin/bash

echo "🏋️ Gym CRM Setup Script"
echo "======================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Check if .env exists
if [ ! -f .env ]; then
    echo ""
    echo "⚙️ Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your database credentials."
else
    echo "✅ .env file already exists."
fi

# Check if Docker is installed for postgres setup
if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
    echo ""
    read -p "🐳 Do you want to start PostgreSQL with Docker? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🚀 Starting PostgreSQL container..."
        docker-compose up -d postgres
        echo "✅ PostgreSQL is running on localhost:5432"
        echo "   Username: postgres"
        echo "   Password: postgres"
        echo "   Database: gym_crm"
        echo ""
        echo "⏳ Waiting 5 seconds for PostgreSQL to be ready..."
        sleep 5
    fi
else
    echo ""
    echo "⚠️ Docker not found. Please install and configure PostgreSQL manually."
    echo "   Or install Docker to use the included docker-compose.yml"
fi

echo ""
echo "✅ Setup completed!"
echo ""
echo "Next steps:"
echo "1. Update .env file with your database credentials (if using external PostgreSQL)"
echo "2. Run 'npm run start:dev' to start the application in development mode"
echo "3. Visit http://localhost:3000/api for Swagger documentation"
echo ""
echo "Happy coding! 🚀"
