# ShoppingStore Modern - E-commerce Application

A modern e-commerce shopping store built with cutting-edge technologies:

## 🚀 Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for fast development
- Zustand for state management
- React Router v6 for navigation
- TailwindCSS for styling

**Backend:**
- Node.js with Express
- MongoDB for database
- JWT for authentication
- Mongoose for ODM

## 📋 Features

- ✅ User Authentication (Signup/Login)
- ✅ JWT-based secure sessions
- ✅ Product Catalog with filtering
- ✅ Advanced Shopping Cart Management
- ✅ Real-time quantity updates with price calculation
- ✅ Order Management System
- ✅ Order Confirmation
- ✅ Responsive Design
- ✅ Modern UI/UX

## 📦 Prerequisites

- Node.js 16+ and npm 7+
- MongoDB 4.4+
- Git

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/srikanth695/shoppingstore_new.git
cd shoppingstore_new
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```
VITE_API_URL=http://localhost:5000
MONGODB_URI=mongodb://localhost:27017/shoppingstore
JWT_SECRET=your-secure-secret-key
PORT=5000
```

### 4. Start MongoDB

```bash
mongod
```

### 5. Run the Application

**Development Mode:**

```bash
npm run dev:all
```

This starts both the backend server (port 5000) and frontend dev server (port 3000).

**Backend Only:**

```bash
npm run server
```

**Frontend Only:**

```bash
npm run dev
```

## 📁 Project Structure

```
shoppingstore_new/
├── src/
│   ├── components/
│   │   └── Navbar.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   ├── Products.tsx
│   │   ├── Cart.tsx
│   │   ├── Orders.tsx
│   │   └── OrderConfirmation.tsx
│   ├── store/
│   │   ├── authStore.ts
│   │   └── cartStore.ts
│   ├── styles/
│   │   ├── auth.css
│   │   ├── products.css
│   │   ├── cart.css
│   │   ├── orders.css
│   │   ├── navbar.css
│   │   └── confirmation.css
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── config/
│   │   └── database.js
│   └── index.js
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get product by ID

### Orders
- `POST /orders` - Create order (requires auth)
- `GET /orders` - Get user's orders (requires auth)

## 🎨 Design Highlights

- Modern gradient backgrounds
- Smooth animations and transitions
- Responsive grid layouts
- Card-based UI components
- Professional color scheme
- Accessibility-friendly design

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected API endpoints
- Environment variable management
- CORS configuration

## 🚀 Deployment

### Frontend (Vite Build)
```bash
npm run build
```

### Backend (Node.js)
Deploy to services like:
- Heroku
- Railway
- Render
- AWS

### Database
- MongoDB Atlas (Cloud)
- Self-hosted MongoDB

## 📝 Future Enhancements

- [ ] Product reviews and ratings
- [ ] Advanced search and filtering
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Product recommendations
- [ ] Wishlist feature
- [ ] Coupon/Discount system
- [ ] User profile management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

Created by [srikanth695](https://github.com/srikanth695)

---

**Happy Shopping! 🛒**
