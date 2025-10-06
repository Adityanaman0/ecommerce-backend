# 🇮🇳 Complete Deployment Guide for India

## 📥 PART 1: WHAT TO DOWNLOAD

### Required Downloads (Total: ~50-200 MB)

#### 1. Node.js ⚠️ REQUIRED
- **Link:** https://nodejs.org/en/download
- **Size:** 50 MB
- **Choose:** Windows Installer (.msi) 64-bit
- **Why:** Runs your website code

#### 2. Git (Optional - for GitHub deployment)
- **Link:** https://git-scm.com/download/win
- **Size:** 50 MB
- **Choose:** 64-bit Git for Windows Setup
- **Why:** Upload code to GitHub

#### 3. VS Code (Optional - for editing)
- **Link:** https://code.visualstudio.com/download
- **Size:** 100 MB
- **Choose:** Windows 64-bit
- **Why:** Edit code easily

### ❌ NO Download Needed:
- MongoDB → Use MongoDB Atlas (cloud, free)
- Payment Gateway → Online signup only
- Deployment → Online services

---

## 💳 PART 2: RAZORPAY PAYMENT SETUP (INDIA)

### Step 1: Create Razorpay Account

1. Go to: https://razorpay.com
2. Click "Sign Up"
3. Enter:
   - Email address
   - Password
   - Phone number
4. Verify email and phone (OTP)

### Step 2: Complete Business Details

1. **Business Type:** Select your type
   - Individual (for personal)
   - Proprietorship
   - Private Limited
   - etc.

2. **Business Information:**
   - Business Name
   - Business Category
   - Business Address

3. **Personal Information:**
   - Your Name
   - Date of Birth
   - PAN Number

### Step 3: KYC Verification

Upload these documents:

1. **PAN Card** (Required)
   - Clear photo/scan
   - All details visible

2. **Aadhaar Card** (Required)
   - Front and back
   - Clear and readable

3. **Bank Account Details:**
   - Account Number
   - IFSC Code
   - Account Holder Name
   - Cancelled Cheque or Bank Statement

4. **Business Proof** (if applicable):
   - GST Certificate
   - Shop Act License
   - Business Registration

**Note:** Verification takes 24-48 hours

### Step 4: Get API Keys

After verification:

1. Login to Razorpay Dashboard
2. Go to: **Settings** → **API Keys**
3. Click **"Generate Test Key"** (for testing)
4. Click **"Generate Live Key"** (for real payments)

You'll get:
- **Key ID:** `rzp_test_xxxxxxxxxxxxx` (Test) or `rzp_live_xxxxxxxxxxxxx` (Live)
- **Key Secret:** `xxxxxxxxxxxxxxxxxxxxxxxx`

**⚠️ SAVE THESE SECURELY!**

### Step 5: Add to Your Website

1. Open: `server\.env` file
2. Add these lines:

```env
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_secret_key_here
```

3. For production (live), use:
```env
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_live_secret_key
```

### Razorpay Features:
- ✅ UPI (Google Pay, PhonePe, Paytm)
- ✅ Credit/Debit Cards
- ✅ Net Banking
- ✅ Wallets
- ✅ EMI
- ✅ International Cards

### Fees:
- **Domestic Cards:** 2% + GST
- **UPI:** 2% + GST
- **Net Banking:** 2% + GST
- **International Cards:** 3% + GST

---

## 🚀 PART 3: COMPLETE DEPLOYMENT STEPS

### PHASE 1: Install Node.js

1. Download Node.js from: https://nodejs.org
2. Run installer
3. Click "Next" → "Next" → "Install"
4. Wait 2 minutes
5. Click "Finish"

**Verify:**
```bash
# Open Command Prompt (Win + R, type cmd)
node --version
# Should show: v18.x.x or v20.x.x
```

---

### PHASE 2: Setup MongoDB Atlas (Free Cloud Database)

#### Step 1: Create Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with Google (easiest)
3. Verify email

#### Step 2: Create Cluster
1. Click "Build a Database"
2. Choose **"M0 FREE"** (0 cost)
3. **Provider:** AWS
4. **Region:** Mumbai (ap-south-1) ← India server!
5. **Cluster Name:** ecommerce-cluster
6. Click "Create"
7. Wait 3-5 minutes

#### Step 3: Create User
1. **Username:** admin
2. Click "Autogenerate Secure Password"
3. **COPY PASSWORD** and save it!
4. Click "Create User"

#### Step 4: Network Access
1. Click "Add IP Address"
2. Click "Allow Access from Anywhere"
3. Click "Confirm"

#### Step 5: Get Connection String
1. Click "Connect"
2. Choose "Connect your application"
3. Copy connection string:
```
mongodb+srv://admin:<password>@ecommerce-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```
4. Replace `<password>` with your actual password
5. **SAVE THIS STRING!**

---

### PHASE 3: Configure Your Project

#### Step 1: Open Command Prompt
```bash
# Navigate to your project
cd C:\Users\Lenovo\CascadeProjects\windsurf-project\ecommerce-advanced
```

#### Step 2: Install Dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ..\client
npm install

# Go back to root
cd ..
```

**This takes 5-10 minutes** (downloading packages)

#### Step 3: Update Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cd server
copy .env.example .env
```

2. Open `server\.env` in Notepad
3. Update these values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@ecommerce-cluster.xxxxx.mongodb.net/ecommerce-advanced?retryWrites=true&w=majority
JWT_SECRET=mySecretRandomString123!@#
JWT_EXPIRE=30d
COOKIE_EXPIRE=30
NODE_ENV=development

# Razorpay (Add your keys from Part 2)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret_key
```

4. **Save the file**

#### Step 4: Seed Sample Products
```bash
# Make sure you're in server folder
cd server
npm run seed
```

You should see: "Products seeded successfully"

---

### PHASE 4: Test Locally

#### Start Your Website
```bash
# Go to root folder
cd C:\Users\Lenovo\CascadeProjects\windsurf-project\ecommerce-advanced

# Start both servers
npm run dev
```

#### Open in Browser
1. Open Chrome/Edge
2. Go to: http://localhost:3000
3. You should see your website!

#### Test Payment
1. Register/Login
2. Add products to cart
3. Go to checkout
4. Fill shipping details
5. Click "Place Order"
6. Razorpay popup will appear
7. Use test card: **4111 1111 1111 1111**
8. CVV: Any 3 digits
9. Expiry: Any future date
10. Payment success!

---

### PHASE 5: Deploy to Internet

#### A. Deploy Backend (Railway)

##### Step 1: Create Railway Account
1. Go to: https://railway.app
2. Click "Login"
3. Choose "Login with GitHub"
4. Create GitHub account if needed
5. Authorize Railway

##### Step 2: Upload Code to GitHub

**Option 1: Using Git (if installed)**
```bash
cd C:\Users\Lenovo\CascadeProjects\windsurf-project\ecommerce-advanced

git init
git add .
git commit -m "Initial commit"
```

Then:
1. Go to: https://github.com/new
2. Create repository: `ecommerce-advanced`
3. Follow GitHub instructions to push

**Option 2: Manual Upload (Easier)**
1. Go to: https://github.com/new
2. Repository name: `ecommerce-advanced`
3. Click "Create repository"
4. Click "uploading an existing file"
5. Drag your `ecommerce-advanced` folder
6. Click "Commit changes"

##### Step 3: Deploy on Railway
1. In Railway, click "New Project"
2. Choose "Deploy from GitHub repo"
3. Select `ecommerce-advanced`
4. Railway auto-detects your project

##### Step 4: Configure Railway
1. Click on deployment
2. **Settings** → **Root Directory:** `server`
3. Click "Save"

##### Step 5: Add Environment Variables
Go to "Variables" tab, add:

```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=mySecretRandomString123!@#
JWT_EXPIRE=30d
COOKIE_EXPIRE=30
NODE_ENV=production
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_live_secret_key
```

##### Step 6: Generate Domain
1. **Settings** → "Generate Domain"
2. Copy URL: `https://your-app.up.railway.app`
3. **SAVE THIS!**

---

#### B. Deploy Frontend (Vercel)

##### Step 1: Update API URL

1. Open: `client\src\utils\api.js`
2. Find line:
```javascript
baseURL: '/api',
```

3. Replace with:
```javascript
baseURL: 'https://your-app.up.railway.app/api',
```
(Use YOUR Railway URL)

4. Save and push to GitHub

##### Step 2: Create Vercel Account
1. Go to: https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel

##### Step 3: Import Project
1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. **Project Name:** my-ecommerce-store
4. **Framework:** Vite
5. **Root Directory:** `client`
6. **Build Command:** `npm run build`
7. **Output Directory:** `dist`
8. Click "Deploy"

##### Step 4: Get Live URL
After 2-3 minutes:
```
https://your-project-name.vercel.app
```

**This is your live website!** 🎉

---

## 🎯 FINAL CHECKLIST

### Before Going Live:

- [ ] MongoDB Atlas configured
- [ ] Razorpay KYC completed
- [ ] Live Razorpay keys added
- [ ] Backend deployed on Railway
- [ ] Frontend deployed on Vercel
- [ ] Test payment with real card
- [ ] Create admin account
- [ ] Add real products
- [ ] Test on mobile
- [ ] Test all features

---

## 💰 COSTS BREAKDOWN

| Service | Cost | What You Get |
|---------|------|--------------|
| **MongoDB Atlas** | ₹0 | 512MB storage (free tier) |
| **Railway** | ₹0 | 500 hours/month (free tier) |
| **Vercel** | ₹0 | Unlimited bandwidth (free tier) |
| **Razorpay** | 2% per transaction | Payment processing |
| **Domain** (optional) | ₹500-1000/year | Custom domain |
| **TOTAL** | ₹0 to start | Only pay Razorpay fees on sales |

---

## 📞 SUPPORT

### Razorpay Support:
- Email: support@razorpay.com
- Phone: 1800-102-0033 (India)
- Dashboard: https://dashboard.razorpay.com

### MongoDB Support:
- Docs: https://docs.mongodb.com
- Support: https://support.mongodb.com

### Railway Support:
- Discord: https://discord.gg/railway
- Docs: https://docs.railway.app

### Vercel Support:
- Docs: https://vercel.com/docs
- Support: support@vercel.com

---

## 🎉 CONGRATULATIONS!

Your e-commerce website is now:
- ✅ Live on the internet
- ✅ Accepting payments in India
- ✅ Professional and fast
- ✅ Mobile responsive
- ✅ Secure and reliable

**Share your website URL with customers and start selling!** 🚀

---

## 📝 QUICK REFERENCE

### Your URLs:
- **Website:** https://your-project.vercel.app
- **Backend:** https://your-app.railway.app
- **Database:** MongoDB Atlas Dashboard
- **Payments:** Razorpay Dashboard

### Important Files:
- **Environment:** `server\.env`
- **Products:** `server\data\seedData.js`
- **API Config:** `client\src\utils\api.js`

### Commands:
```bash
# Run locally
npm run dev

# Seed database
cd server && npm run seed

# Build for production
cd client && npm run build
```

---

**Need help? Check the other documentation files in your project!**
