# Fullstack Food Ordering Application

A modern food ordering application with React frontend and Express backend.

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- Zod for validation

### Backend
- Node.js with Express
- PostgreSQL database
- JWT authentication
- TypeScript

## Project Structure

```
.
├── src/                    # Frontend source code
│   ├── components/         # React components
│   ├── contexts/          # React contexts (Auth)
│   ├── lib/               # API client and utilities
│   └── pages/             # Page components
├── server/                # Backend source code
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── db/            # Database schema
│   │   ├── middleware/    # Express middleware
│   │   ├── routes/        # API routes
│   │   └── types/         # TypeScript types
│   └── package.json
└── package.json           # Frontend dependencies

```

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- PostgreSQL installed and running

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create PostgreSQL database:
```bash
createdb food_ordering
```

4. Run database schema:
```bash
psql food_ordering < src/db/schema.sql
```

5. Create `.env` file:
```bash
cp .env.example .env
```

6. Update `.env` with your configuration:
```env
PORT=3001
DATABASE_URL=postgresql://username:password@localhost:5432/food_ordering
JWT_SECRET=your-secure-secret-key-here
NODE_ENV=development
```

7. Start the backend server:
```bash
npm run dev
```

The server will run on http://localhost:3001

### Frontend Setup

1. Navigate to project root:
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Start the frontend:
```bash
npm run dev
```

The app will run on http://localhost:5173

## Features

- **User Authentication**: JWT-based signup and login
- **Menu Browsing**: View food items with category filters
- **Shopping Cart**: Add items, update quantities, remove items
- **Address Management**: CRUD operations for delivery addresses
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Food Items
- `GET /api/food-items` - Get all food items

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove cart item

### Addresses
- `GET /api/addresses` - Get all addresses
- `POST /api/addresses` - Create address
- `PATCH /api/addresses/:id` - Update address
- `DELETE /api/addresses/:id` - Delete address

## Development

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend
```bash
cd server
npm run dev          # Start dev server with auto-reload
npm run build        # Build TypeScript
npm start            # Run production build
```

## License

MIT

