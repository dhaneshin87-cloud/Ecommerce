# E-commerce Backend API

A robust Node.js backend API for an e-commerce application built with Express.js and Prisma ORM.

## Features

- **User Authentication**: JWT-based authentication with role-based access control
- **Product Management**: CRUD operations for products with image support
- **Shopping Cart**: Add, remove, and manage cart items
- **Checkout Process**: Complete order processing system
- **Database**: PostgreSQL with Prisma ORM
- **Security**: Password hashing with bcryptjs
- **Validation**: Input validation with express-validator

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JSON Web Tokens (JWT)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Development**: nodemon for hot reloading

## Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with the following variables:
```env
PORT=5000
DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce_db"
JWT_SECRET="your-secret-key-here"
NODE_ENV="development"
```

4. Set up the database:
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000` (or the port specified in your environment variables).

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - User login
- `GET /profile` - Get user profile (protected)

### Products (`/api/products`)
- `GET /` - Get all products
- `GET /:id` - Get product by ID
- `POST /` - Create new product (admin only)
- `PUT /:id` - Update product (admin only)
- `DELETE /:id` - Delete product (admin only)

### Cart (`/api/cart`)
- `GET /` - Get user's cart (protected)
- `POST /` - Add item to cart (protected)
- `PUT /:id` - Update cart item quantity (protected)
- `DELETE /:id` - Remove item from cart (protected)
- `DELETE /` - Clear entire cart (protected)

### Checkout (`/api/checkout`)
- `POST /` - Process checkout (protected)

### Health Check
- `GET /api/health` - Server health status

## Database Schema

The application uses the following main entities:

- **Users**: User accounts with authentication
- **Products**: Product catalog with pricing and inventory
- **Cart**: Shopping cart items linked to users and products

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (defaults to 5000) |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `NODE_ENV` | Environment (development/production) | No |

## Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## Project Structure

```
backend/
├── config/           # Database configuration
├── controllers/      # Route controllers
├── lib/             # Utility libraries
├── middleware/      # Custom middleware
├── models/          # Data models
├── prisma/          # Database schema and migrations
├── routes/          # API routes
├── server.js        # Application entry point
└── package.json     # Dependencies and scripts
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, email your-email@example.com or create an issue in the repository.