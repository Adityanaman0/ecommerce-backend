# Getting Started with Your E-Commerce Website

Welcome! This guide will help you get your e-commerce website running in minutes.

## 🎯 What You'll Need

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one:
  - Local: [Download MongoDB](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Free tier available)
- **Code Editor** - VS Code recommended
- **Terminal/Command Prompt**

## 🚀 Installation (5 Minutes)

### Step 1: Install Dependencies

**Option A - Automatic (Windows):**
```bash
# Double-click install.bat or run:
install.bat
```

**Option B - Manual:**
```bash
# Install all dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
cd ..
```

### Step 2: Setup Database

**For Local MongoDB:**
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**For MongoDB Atlas (Cloud):**
1. Create free account at mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Update `server/.env` file

### Step 3: Configure Environment

Open `server/.env` and verify/update:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-advanced
JWT_SECRET=change_this_to_a_secure_random_string
JWT_EXPIRE=30d
COOKIE_EXPIRE=30
NODE_ENV=development
```

**⚠️ Important**: Change `JWT_SECRET` to a secure random string!

### Step 4: Add Sample Products (Optional)

```bash
cd server
npm run seed
```

This adds 12 sample products to your database.

## ▶️ Running the Application

**Option A - Automatic (Windows):**
```bash
# Double-click start.bat or run:
start.bat
```

**Option B - Manual (Both servers together):**
```bash
npm run dev
```

**Option C - Manual (Separate terminals):**

Terminal 1 (Backend):
```bash
cd server
npm start
```

Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

## 🌐 Access Your Website

Once running, open your browser:
- **Website**: http://localhost:3000
- **API**: http://localhost:5000

## 👤 Creating Your First Admin Account

1. **Register a new user:**
   - Go to http://localhost:3000/register
   - Fill in your details
   - Click "Sign Up"

2. **Make yourself admin:**

   **Using MongoDB Compass:**
   - Open MongoDB Compass
   - Connect to `mongodb://localhost:27017`
   - Select `ecommerce-advanced` database
   - Click on `users` collection
   - Find your user
   - Edit the document
   - Change `role` from `"user"` to `"admin"`
   - Save

   **Using MongoDB Shell:**
   ```javascript
   use ecommerce-advanced
   db.users.updateOne(
     { email: "your-email@example.com" },
     { $set: { role: "admin" } }
   )
   ```

## 🎨 Customizing Your Store

### Change Colors
Edit `client/tailwind.config.js`:
```javascript
colors: {
  primary: '#000000',  // Change to your brand color
  secondary: '#ffffff',
  // Add more colors
}
```

### Add Your Logo
Replace text in `client/src/components/Header.jsx`:
```jsx
<Link to="/" className="text-2xl font-bold">
  YOUR STORE NAME
</Link>
```

### Update Footer
Edit `client/src/components/Footer.jsx` to add your information.

## 📦 Adding Products

### Option 1: Through Code (Recommended for bulk)
1. Edit `server/data/seedData.js`
2. Add your products
3. Run `npm run seed` in server folder

### Option 2: Through API (For individual products)
Use tools like Postman or create an admin panel.

## 🛠️ Common Tasks

### Reset Database
```bash
cd server
npm run seed
```

### Clear All Products
```bash
# In MongoDB shell
use ecommerce-advanced
db.products.deleteMany({})
```

### View Logs
- Backend logs appear in the server terminal
- Frontend logs appear in browser console (F12)

## 🐛 Troubleshooting

### "MongoDB connection error"
- ✅ Check if MongoDB is running
- ✅ Verify MONGODB_URI in `.env`
- ✅ Check port 27017 is not blocked

### "Port 5000 already in use"
- ✅ Change PORT in `server/.env`
- ✅ Kill process using port 5000

### "Port 3000 already in use"
- ✅ Change port in `client/vite.config.js`

### "Module not found"
- ✅ Delete all `node_modules` folders
- ✅ Run `npm install` in root, server, and client

### "Cannot GET /api/..."
- ✅ Make sure backend server is running
- ✅ Check proxy in `client/vite.config.js`

### Products not showing
- ✅ Run seed script: `cd server && npm run seed`
- ✅ Check MongoDB connection
- ✅ Check browser console for errors

## 📱 Testing Responsive Design

1. Open http://localhost:3000
2. Press F12 (Developer Tools)
3. Click device toolbar icon
4. Test different screen sizes:
   - iPhone (375px)
   - iPad (768px)
   - Desktop (1920px)

## 🎓 Next Steps

1. **Explore the Code**
   - Check `client/src/pages/` for page components
   - Review `server/controllers/` for business logic
   - Understand `server/models/` for database schemas

2. **Customize Design**
   - Modify TailwindCSS classes
   - Add your brand colors
   - Update images and content

3. **Add Features**
   - Implement payment gateway
   - Add email notifications
   - Create admin dashboard
   - Add product reviews

4. **Deploy**
   - Frontend: Vercel or Netlify
   - Backend: Heroku or Railway
   - Database: MongoDB Atlas

## 📚 Useful Commands

```bash
# Development
npm run dev                    # Run both servers
cd server && npm start         # Run backend only
cd client && npm run dev       # Run frontend only

# Database
cd server && npm run seed      # Seed sample data

# Production
cd client && npm run build     # Build frontend
cd server && npm start         # Run backend in production

# Maintenance
npm install                    # Install/update dependencies
```

## 💡 Tips for Success

1. **Keep MongoDB Running**: Always start MongoDB before running the app
2. **Check Logs**: Watch terminal output for errors
3. **Use Browser DevTools**: F12 for debugging
4. **Read Documentation**: Check README.md for detailed info
5. **Test Thoroughly**: Try all features before deploying

## 🎉 You're Ready!

Your e-commerce website is now running! Here's what you can do:

✅ Browse products at http://localhost:3000
✅ Register a new account
✅ Add products to cart
✅ Complete checkout
✅ View orders
✅ Customize the design
✅ Add your own products

## 📞 Need Help?

1. Check **README.md** for detailed documentation
2. Review **FEATURES.md** for feature list
3. Read **SETUP.md** for setup details
4. Check **PROJECT_SUMMARY.md** for overview

## 🚀 Ready to Deploy?

When you're ready to go live:
1. Build frontend: `cd client && npm run build`
2. Setup MongoDB Atlas for production database
3. Deploy backend to Heroku/Railway
4. Deploy frontend to Vercel/Netlify
5. Update environment variables
6. Test everything!

---

**Happy Building! 🎊**

If you encounter any issues, don't hesitate to check the documentation or seek help.
