# Quick Setup Guide

Follow these steps to get your e-commerce website up and running quickly.

## Step 1: Install Dependencies

Open terminal in the project root and run:

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
cd ..
```

## Step 2: Setup MongoDB

### Option A: Local MongoDB
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - **Windows**: `net start MongoDB`
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` file with your connection string

## Step 3: Configure Environment

The `.env` file is already created in `server/` directory. Update if needed:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-advanced
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
COOKIE_EXPIRE=30
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` to a secure random string!

## Step 4: Seed Sample Data (Optional)

To add sample products to your database:

```bash
cd server
npm run seed
```

This will add 12 sample products to your database.

## Step 5: Start the Application

### Option A: Run Both (Recommended)
From the root directory:
```bash
npm run dev
```

### Option B: Run Separately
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

## Step 6: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Step 7: Create Admin Account

1. Register a new user at http://localhost:3000/register
2. Open MongoDB and run:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Or using MongoDB Compass:
- Connect to your database
- Go to `ecommerce-advanced` database
- Select `users` collection
- Find your user and edit the `role` field to `admin`

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check if port 27017 is available
- Verify MONGODB_URI in `.env`

### Port Already in Use
- Change PORT in server `.env` file
- Change port in client `vite.config.js`

### Module Not Found
- Delete `node_modules` folders
- Run `npm install` again in root, server, and client

### CORS Errors
- Ensure backend is running on port 5000
- Check proxy settings in `vite.config.js`

## Next Steps

1. **Customize Design**: Edit TailwindCSS classes in components
2. **Add Products**: Use the admin panel or seed more data
3. **Configure Payment**: Add Stripe keys for real payments
4. **Deploy**: Follow deployment guide in README.md

## Common Commands

```bash
# Start development
npm run dev

# Seed database
cd server && npm run seed

# Build for production
cd client && npm run build

# Start production server
cd server && npm start
```

## Need Help?

Check the main README.md for detailed documentation or open an issue on GitHub.

---

Happy coding! 🚀
