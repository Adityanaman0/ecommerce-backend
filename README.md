# Advanced E-Commerce Platform

A modern, professional e-commerce website built with the MERN stack (MongoDB, Express, React, Node.js). Features a clean black and white design, responsive layout, and fast performance.

## Features

### Frontend
- **Modern UI**: Clean black and white design with TailwindCSS
- **Fully Responsive**: Adapts to all screen sizes (mobile, tablet, desktop)
- **Fast Performance**: Built with Vite for lightning-fast load times
- **State Management**: Zustand for efficient state handling
- **Product Features**:
  - Product listing with search and filters
  - Product details with image gallery
  - Product reviews and ratings
  - Category filtering
  - Price range filtering
- **Shopping Cart**: 
  - Add/remove items
  - Update quantities
  - Persistent cart (localStorage)
- **User Authentication**:
  - Register/Login
  - JWT-based authentication
  - Protected routes
- **Checkout Process**:
  - Shipping information
  - Order summary
  - Order history

### Backend
- **RESTful API**: Clean API architecture
- **Authentication**: JWT tokens with bcrypt password hashing
- **Database**: MongoDB with Mongoose ODM
- **Features**:
  - User management
  - Product management
  - Order processing
  - Review system
  - Image upload support
  - Advanced filtering and pagination

## Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- React Router DOM
- Zustand (State Management)
- Axios
- Lucide React (Icons)
- React Toastify

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Multer (File uploads)
- CORS

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
```bash
cd ecommerce-advanced
```

2. **Install root dependencies**
```bash
npm install
```

3. **Install server dependencies**
```bash
cd server
npm install
```

4. **Install client dependencies**
```bash
cd ../client
npm install
```

5. **Configure environment variables**

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-advanced
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
COOKIE_EXPIRE=30
NODE_ENV=development
```

6. **Start MongoDB**

Make sure MongoDB is running on your system:
```bash
# For Windows
net start MongoDB

# For Mac/Linux
sudo systemctl start mongod
```

7. **Run the application**

From the root directory:

**Development mode (runs both client and server):**
```bash
npm run dev
```

**Or run separately:**

Terminal 1 (Server):
```bash
cd server
npm start
```

Terminal 2 (Client):
```bash
cd client
npm run dev
```

8. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
ecommerce-advanced/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand stores
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions
│   ├── uploads/          # Uploaded files
│   ├── server.js         # Entry point
│   └── package.json
│
├── package.json          # Root package.json
└── README.md

```

## API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/product/:id` - Get single product
- `POST /api/admin/product/new` - Create product (Admin)
- `PUT /api/admin/product/:id` - Update product (Admin)
- `DELETE /api/admin/product/:id` - Delete product (Admin)

### Users
- `POST /api/users/register` - Register user
- `POST /api/users/login` - Login user
- `GET /api/users/logout` - Logout user
- `GET /api/users/me` - Get user profile
- `PUT /api/users/me/update` - Update profile
- `PUT /api/users/password/update` - Update password

### Orders
- `POST /api/orders/new` - Create order
- `GET /api/orders/me` - Get user orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/admin/orders` - Get all orders (Admin)

## Features Highlights

### Performance Optimizations
- Code splitting with Vite
- Lazy loading images
- Optimized bundle size
- Fast API responses
- Efficient state management

### Responsive Design
- Mobile-first approach
- Breakpoints for all devices
- Touch-friendly interface
- Optimized for all screen sizes

### User Experience
- Simple, intuitive navigation
- Fast page loads
- Smooth transitions
- Clear visual feedback
- Toast notifications

## Default Admin Account

To create an admin account, register a new user and manually update the role in MongoDB:

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `cd client && npm run build`
2. Deploy the `dist` folder

### Backend (Heroku/Railway)
1. Set environment variables
2. Deploy the `server` folder

### Database (MongoDB Atlas)
1. Create a cluster
2. Update `MONGODB_URI` in `.env`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using the MERN stack
