#!/bin/bash

echo "🚀 Setting up Food Ordering Application..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo -e "${YELLOW}⚠️  PostgreSQL is not installed. Please install PostgreSQL first.${NC}"
    exit 1
fi

# Setup Backend
echo -e "\n${GREEN}📦 Setting up backend...${NC}"
cd server

# Install backend dependencies
echo "Installing backend dependencies..."
npm install

# Create .env if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating backend .env file..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please update server/.env with your database credentials${NC}"
fi

# Prompt for database setup
echo -e "\n${YELLOW}Do you want to create the database now? (y/n)${NC}"
read -r create_db

if [ "$create_db" = "y" ]; then
    echo "Creating database..."
    createdb food_ordering 2>/dev/null || echo "Database might already exist"
    
    echo "Running database schema..."
    psql food_ordering < src/db/schema.sql
    echo -e "${GREEN}✅ Database setup complete${NC}"
fi

cd ..

# Setup Frontend
echo -e "\n${GREEN}📦 Setting up frontend...${NC}"

# Install frontend dependencies
echo "Installing frontend dependencies..."
npm install

# Create .env if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating frontend .env file..."
    cp .env.example .env
fi

echo -e "\n${GREEN}✅ Setup complete!${NC}"
echo -e "\nTo start the application:"
echo -e "  1. Start backend:  ${YELLOW}cd server && npm run dev${NC}"
echo -e "  2. Start frontend: ${YELLOW}npm run dev${NC}"
echo -e "\nMake sure to update the .env files with your configuration!"

