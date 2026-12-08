# Aurelia & Co. — Luxury Jewellery Shop (MERN Stack)

A full-stack, fully responsive fine-jewellery storefront and no-code Admin Studio built with **MongoDB, Express.js, React (Vite + Tailwind CSS), and Node.js**, configured for both **local development** and **single-project Vercel deployment**.

## Key Features
- **Dynamic Section-Driven Homepage**: Reorder sections, toggle visibility, and edit headlines, CTAs, brand name, currency, and announcement bar live from `/admin`.
- **Live Bullion & Dynamic Pricing Engine**: Update daily per-gram rates (`24K`, `22K`, `18K`, `14K Gold`, `925 Silver`, `950 Platinum`) in the Admin Studio to automatically recalculate all dynamically priced jewellery items, or switch individual items to fixed pricing.
- **Transparent Price Breakdown**: Every product page itemizes Metal Value (`Weight × Live Rate`), Making Charges (`%`, `/g`, or `flat`), Gemstone Value, Discounts, and GST/Tax.
- **Responsive UI & Custom Vectors**: Bespoke luxury jewellery photography (`client/public/images/`) paired with handcrafted SVG crests, filigree dividers, category line-art icons, and hallmark trust seals.

## Local Development

1. **Start MongoDB** on `127.0.0.1:27017` (or set `MONGO_URI` in `server/.env`):
   ```powershell
   New-Item -ItemType Directory -Force -Path .mongodb-data | Out-Null
   & "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath .\.mongodb-data --port 27017
   ```
2. **Install & Seed**:
   ```bash
   npm run install:all
   npm run seed
   ```
3. **Run Dev Servers**:
   ```bash
   npm run dev
   ```
   - Storefront: `http://localhost:5173`
   - Backend API: `http://localhost:5000`
   - Admin Studio: `http://localhost:5173/admin` (Demo credentials: `admin@aurelia.com` / `admin123`)

---

## Deploying to Vercel

This project uses `vercel.json` + `api/index.mjs` to deploy **both** the React frontend (`client/dist`) and the Express serverless API (`/api/*`) in a single Vercel project.

### 1. Create a Cloud MongoDB Database (MongoDB Atlas)
Vercel serverless functions cannot connect to local `127.0.0.1:27017`.
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. In **Network Access**, allow `0.0.0.0/0` (so Vercel serverless IPs can connect).
3. Copy your connection string (`mongodb+srv://<user>:<password>@<cluster>.mongodb.net/aurelia_jewellery`).

### 2. Push to GitHub & Import into Vercel
1. Initialize git and push this folder to a GitHub repository.
2. Open [Vercel Dashboard](https://vercel.com/new) → **Add New Project** → import your repository.
3. Leave **Framework Preset** as `Other` (settings are already defined in `vercel.json`).
4. Add these **Environment Variables** in Vercel:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a long random secret string
5. Click **Deploy**. On the first API request, the database will auto-seed with demo jewellery products, rates, sections, and the admin user (`admin@aurelia.com` / `admin123`).
