# Quick Start Guide - ShoppingStore Modern

## 🚀 Installation & Setup (5 minutes)

### Prerequisites Check
```powershell
node --version    # Should be v16+
npm --version     # Should be v7+
mongo --version   # Optional: For local MongoDB
```

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Environment Variables
```bash
# Copy template
copy .env.example .env

# Edit .env file with your settings
```

### Step 3: MongoDB Setup

**Option A: Using MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`

**Option B: Local MongoDB**
```bash
# Start MongoDB service
mongod

# MongoDB will run on localhost:27017
```

### Step 4: Start Development
```bash
npm run dev:all
```

This starts:
- 🔴 Backend Server: http://localhost:5000
- 🔵 Frontend Dev Server: http://localhost:3000

---

## 📱 Testing the Application

### 1. Create Account
- Go to http://localhost:3000/signup
- Fill in Name, Email, Password
- Click "Sign Up"

### 2. Login
- Enter your email and password
- Click "Login"

### 3. Browse Products
- View all products on home page
- See product name, description, and price

### 4. Add to Cart
- Click "Add to Cart" on any product
- See confirmation message

### 5. View Cart
- Click cart icon (shows count)
- Adjust quantities with +/- buttons
- See total price update automatically

### 6. Checkout
- Click "Checkout" button
- Order is created
- See order confirmation with Order ID

### 7. View Orders
- Click "Orders" in navbar
- See all your orders with items and totals

---

## 🛠️ Available Commands

```bash
# Development
npm run dev          # Frontend only
npm run server       # Backend only
npm run dev:all      # Both frontend and backend

# Production
npm run build        # Build frontend

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
```

---

## 📝 API Endpoints

### Authentication
```
POST /auth/signup
POST /auth/login
GET  /auth/profile (protected)
```

### Products
```
GET /products
GET /products/:id
```

### Orders
```
POST /orders (protected)
GET  /orders (protected)
```

---

## 🔧 Project File Structure

```
src/
├── pages/           # Page components (Login, Products, Cart, Orders)
├── components/      # Reusable components (Navbar)
├── store/          # Zustand state stores
└── styles/         # CSS files

server/
├── routes/         # API route handlers
├── models/         # MongoDB schemas
├── middleware/     # Auth middleware
└── config/         # Database config
```

---

## 🐛 Troubleshooting

### Issue: Port already in use
**Solution:** Change PORT in .env or kill process using the port

### Issue: MongoDB connection fails
**Solution:** 
- Check `MONGODB_URI` in .env
- Ensure MongoDB is running
- Verify network access if using Atlas

### Issue: Dependencies not installing
**Solution:**
```bash
rm -r node_modules package-lock.json
npm install
```

### Issue: Frontend not loading
**Solution:**
- Check browser console for errors
- Ensure backend is running on port 5000
- Verify proxy settings in vite.config.ts

---

## 📚 Technology Stack Reference

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 | UI Framework |
| Build | Vite | Fast bundler |
| State | Zustand | State management |
| Routing | React Router v6 | Page navigation |
| Backend | Express | Web server |
| Database | MongoDB | Data storage |
| Auth | JWT | Token-based auth |
| Security | bcryptjs | Password hashing |

---

## 🎯 Next Steps After Setup

1. **Test all features** - Sign up, shop, checkout
2. **Review code** - Understand the structure
3. **Customize** - Add your branding
4. **Extend** - Add new features
5. **Deploy** - Host on production

---

## 📞 Support

For issues or questions:
1. Check TEST_RESULTS.md for validation
2. Review README.md for full documentation
3. Check browser console for errors
4. Check server logs for backend issues

---

Happy coding! 🎉
