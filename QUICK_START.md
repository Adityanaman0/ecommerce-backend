# ⚡ QUICK START - Get Your Website Running in 15 Minutes

## 📥 STEP 1: Download Node.js (5 minutes)

1. Go to: **https://nodejs.org**
2. Click big green button "Download for Windows"
3. Run installer → Click Next → Next → Install
4. Done!

---

## 🗄️ STEP 2: Setup Database (5 minutes)

1. Go to: **https://mongodb.com/cloud/atlas/register**
2. Sign up with Google
3. Click "Build a Database"
4. Choose **"M0 FREE"**
5. Region: **Mumbai** (India)
6. Click "Create"
7. Create username: `admin`
8. Click "Autogenerate Password" → **COPY IT!**
9. Click "Create User"
10. Click "Allow Access from Anywhere"
11. Click "Connect" → "Connect your application"
12. **Copy the connection string** → Save it!

---

## ⚙️ STEP 3: Configure Project (3 minutes)

1. Open Command Prompt (Win + R, type `cmd`)
2. Run these commands:

```bash
cd C:\Users\Lenovo\CascadeProjects\windsurf-project\ecommerce-advanced

npm install
cd server
npm install
cd ..\client
npm install
cd ..
```

3. Open file: `server\.env` in Notepad
4. Update this line:
```
MONGODB_URI=paste_your_connection_string_here
```
(Replace `<password>` with your actual password)

5. Save file

---

## 🌱 STEP 4: Add Sample Products (1 minute)

```bash
cd server
npm run seed
```

Should see: "Products seeded successfully"

---

## 🚀 STEP 5: Run Your Website (1 minute)

```bash
cd ..
npm run dev
```

Wait 30 seconds, then open browser:
**http://localhost:3000**

---

## 🎉 DONE!

Your website is running! You can now:
- ✅ Browse products
- ✅ Register account
- ✅ Add to cart
- ✅ Checkout

---

## 💳 Want to Add Payment?

1. Go to: **https://razorpay.com**
2. Sign up
3. Complete KYC (PAN, Aadhaar)
4. Get API keys
5. Add to `server\.env`:
```
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_secret
```
6. Restart server
7. Payment ready!

---

## 🌐 Want to Put Online?

Read: **DEPLOYMENT_GUIDE_INDIA.md**

It has complete step-by-step instructions to:
- Deploy on Railway (backend)
- Deploy on Vercel (frontend)
- Make it live for everyone!

---

## ❓ Problems?

### "MongoDB connection error"
- Check your connection string in `server\.env`
- Make sure password is correct (no `<` `>` symbols)

### "Port already in use"
- Close other programs
- Restart computer

### "Module not found"
- Run `npm install` again in root, server, and client folders

---

## 📚 More Help

- **Full Guide:** README.md
- **Deployment:** DEPLOYMENT_GUIDE_INDIA.md
- **Features:** FEATURES.md
- **Setup:** GETTING_STARTED.md

---

**Total Time: 15 minutes**
**Total Cost: ₹0**
**Result: Professional E-commerce Website** ✨
