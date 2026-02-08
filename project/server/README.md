# Food Ordering Server

Express.js server with JWT authentication and PostgreSQL database.

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Set up PostgreSQL database:
```bash
# Create database
createdb food_ordering

# Run schema
psql food_ordering < src/db/schema.sql
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=3001
DATABASE_URL=postgresql://username:password@localhost:5432/food_ordering
JWT_SECRET=your-secure-secret-key
NODE_ENV=development
```

5. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm run build
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Food Items
- `GET /api/food-items` - Get all food items (requires auth)
- `GET /api/food-items/:id` - Get food item by ID (requires auth)

### Cart
- `GET /api/cart` - Get cart items (requires auth)
- `POST /api/cart` - Add item to cart (requires auth)
- `PATCH /api/cart/:id` - Update cart item quantity (requires auth)
- `DELETE /api/cart/:id` - Remove item from cart (requires auth)

### Addresses
- `GET /api/addresses` - Get all addresses (requires auth)
- `GET /api/addresses/:id` - Get address by ID (requires auth)
- `POST /api/addresses` - Create new address (requires auth)
- `PATCH /api/addresses/:id` - Update address (requires auth)
- `DELETE /api/addresses/:id` - Delete address (requires auth)

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

