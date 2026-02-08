# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL installed and running
- Terminal/Command line access

## Quick Setup (5 minutes)

### Option 1: Automated Setup (Recommended)

```bash
# Make setup script executable
chmod +x setup.sh

# Run setup script
./setup.sh
```

### Option 2: Manual Setup

#### 1. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create database
createdb food_ordering

# Run database schema
psql food_ordering < src/db/schema.sql

# Create environment file
cp .env.example .env

# Edit .env and update these values:
# DATABASE_URL=postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/food_ordering
# JWT_SECRET=your-random-secret-key-here
```

#### 2. Frontend Setup

```bash
# Go back to root directory
cd ..

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

## Running the Application

### Start Backend (Terminal 1)

```bash
cd server
npm run dev
```

Server will start on http://localhost:3001

### Start Frontend (Terminal 2)

```bash
npm run dev
```

App will start on http://localhost:5173

## First Time Usage

1. Open http://localhost:5173 in your browser
2. Click "Sign Up" to create a new account
3. Enter your email and password
4. You'll be redirected to the menu page
5. Browse food items and add them to cart
6. Go to "Addresses" to add a delivery address
7. View your cart and proceed to checkout

## Default Data

The database comes pre-populated with sample food items including:
- Pizzas (Margherita, Pepperoni)
- Burgers (Cheeseburger, Chicken Burger)
- Salads (Caesar Salad)
- Desserts (Chocolate Cake, Tiramisu)
- Appetizers (Chicken Wings)
- Sides (French Fries)

## Troubleshooting

### Database Connection Error

If you see database connection errors:
1. Make sure PostgreSQL is running: `pg_ctl status`
2. Check your DATABASE_URL in `server/.env`
3. Verify database exists: `psql -l | grep food_ordering`

### Port Already in Use

If port 3001 or 5173 is already in use:
- Backend: Change PORT in `server/.env`
- Frontend: Vite will automatically suggest another port

### JWT Token Errors

If you see authentication errors:
1. Make sure JWT_SECRET is set in `server/.env`
2. Try logging out and logging in again
3. Clear browser localStorage

## API Testing

You can test the API using curl:

```bash
# Health check
curl http://localhost:3001/health

# Sign up
curl -X POST http://localhost:3001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Next Steps

- Customize the food items in the database
- Add more features like order history
- Implement payment processing
- Add email notifications
- Deploy to production

## Support

For issues or questions, check:
- README.md for detailed documentation
- server/README.md for backend API documentation

