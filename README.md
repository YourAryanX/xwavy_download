# xWavy Website

This repository contains the production-ready landing page for the xWavy Android app, built with Vanilla JavaScript, HTML, CSS, and Vite.

## 🚀 Deployment Guide

### 1. Frontend: Deploying to Vercel (Free)

Vercel is the easiest and fastest way to deploy this frontend for free.

**Steps:**
1. **Upload to GitHub:** Drag and drop this folder directly into a new GitHub repository and commit the changes.
2. **Log into Vercel:** Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
3. **Import Project:** Click **Add New...** -> **Project**, and select your xWavy GitHub repository.
4. **Configure Build Settings:**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. **Deploy:** Click the **Deploy** button. Vercel will automatically build the site and provide you with a live URL! Every time you push an update to GitHub (e.g., a new APK in the `public` folder), Vercel will automatically redeploy it for free.

### 2. Backend: Deploying to Render (Free)

If you have a separate backend (e.g., Node.js/Python API for audio processing), you can deploy it easily on Render.

**Steps:**
1. **Upload Backend Repo:** Make sure your backend code is in its own separate GitHub repository.
2. **Log into Render:** Go to [render.com](https://render.com) and sign in with GitHub.
3. **Create Web Service:** Click **New +** and select **Web Service**.
4. **Select Repository:** Connect your backend GitHub repository.
5. **Configure Settings:** 
   - Choose your runtime (e.g., Node, Python).
   - **Build Command:** (e.g., `npm install` or `pip install -r requirements.txt`)
   - **Start Command:** (e.g., `npm start` or `uvicorn main:app --host 0.0.0.0`)
   - Select the **Free Instance Type**.
6. **Deploy:** Click **Create Web Service**. Your backend will build and start running.

> **Note:** Render's free tier spins down after 15 minutes of inactivity, so the first API request after a period of inactivity may take up to 50 seconds to process.

---

## 🛠️ How to Update the APK

When you release a new version of the xWavy Android app:
1. Replace the old APK in the `public/apk/` directory with the new `app-release.apk`.
2. Open `config.js` and update the `appVersion` and `apkSize` if necessary.
3. Commit and push the changes to GitHub. Vercel will automatically deploy the updated APK.

## 🖥️ Local Development

If you want to run this frontend locally:
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. View at `http://localhost:5173`
