# MemorEase Backend API

A complete Node.js, Express, and MongoDB backend for the MemorEase e-commerce platform.

## Installation

\`\`\`bash
npm install
\`\`\`

## Environment Setup

Create a `.env` file with:

\`\`\`
MONGODB_URI=mongodb://localhost:27017/memorease
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
\`\`\`

## Running the Server

\`\`\`bash
npm run dev
\`\`\`

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)
- `PUT /api/auth/profile` - Update user profile (requires auth)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (artist only)
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Artists
- `GET /api/artists` - Get all artists
- `GET /api/artists/:id` - Get artist profile
- `PUT /api/artists/:id` - Update artist profile
- `POST /api/artists/:id/follow` - Follow artist

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart
- `POST /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id` - Update order status
- `POST /api/orders/:id/cancel` - Cancel order

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/:productId` - Get product reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Search
- `GET /api/search/products?q=query` - Search products
- `GET /api/search/artists?q=query` - Search artists

## Project Structure

\`\`\`
backend/
├── server.js
├── package.json
├── .env
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Artist.js
│   ├── Cart.js
│   ├── Order.js
│   ├── Review.js
│   └── GiftGuide.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── artistController.js
│   ├── cartController.js
│   ├── orderController.js
│   ├── reviewController.js
│   └── searchController.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── artistRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   ├── reviewRoutes.js
│   └── searchRoutes.js
└── middleware/
    ├── authMiddleware.js
    └── errorHandler.js
