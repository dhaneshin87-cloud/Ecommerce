# Ecommerce Frontend

A modern, responsive ecommerce web application built with React.js and Tailwind CSS. This application provides a complete shopping experience with user authentication, product management, shopping cart, and order processing.

## Features

- 🔐 **User Authentication** - Sign up, sign in, and protected routes
- 🛍️ **Product Management** - Browse, search, and view product details
- ➕ **Add Products** - Authenticated users can add new products
- 🛒 **Shopping Cart** - Add/remove items, manage quantities
- 💳 **Checkout Process** - Secure checkout with order summary
- 📊 **User Dashboard** - Personal dashboard for authenticated users
- 📱 **Responsive Design** - Mobile-first design with Tailwind CSS
- 🔔 **Toast Notifications** - User feedback with react-hot-toast

## Tech Stack

- **Frontend**: React 18.2.0
- **Routing**: React Router DOM 6.3.0
- **Styling**: Tailwind CSS 3.1.6
- **State Management**: React Context API
- **Notifications**: React Hot Toast 2.6.0
- **Build Tool**: Create React App

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ecommerce-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js       # Navigation component
│   └── Toast.js        # Toast notification component
├── contexts/           # React Context providers
│   ├── AuthContext.js  # Authentication state management
│   └── CartContext.js  # Shopping cart state management
├── data/               # Mock data and constants
│   └── mockData.js     # Sample product data
├── pages/              # Page components
│   ├── Home.js         # Landing page
│   ├── SignIn.js       # User sign in
│   ├── SignUp.js       # User registration
│   ├── ProductListing.js # Product catalog
│   ├── AddProduct.js   # Add new products
│   ├── ProductDetail.js # Product details view
│   ├── Cart.js         # Shopping cart
│   ├── Checkout.js     # Checkout process
│   ├── OrderSummary.js # Order confirmation
│   └── Dashboard.js    # User dashboard
├── services/           # API and external services
│   └── api.js          # API utility functions
├── App.js              # Main app component with routing
├── index.js            # App entry point
└── index.css           # Global styles
```

## Features Overview

### Authentication
- User registration and login
- Protected routes for authenticated users
- Persistent authentication state

### Product Management
- Browse all products with search and filtering
- View detailed product information
- Add new products (authenticated users only)
- Product categories and pricing

### Shopping Experience
- Add products to cart
- Update quantities and remove items
- Secure checkout process
- Order confirmation and tracking

### User Dashboard
- Personal account management
- Order history
- Profile settings

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@example.com or create an issue in the repository.
