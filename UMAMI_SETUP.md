# Umami Analytics Setup Guide for Simple Web App

## Current Status
✅ Umami tracking script has been added to all HTML pages
⚠️ **Next Steps Required:**

## Step 1: Get Your Website ID from Umami

1. **Open Umami Dashboard:** http://localhost:3000
2. **Click "Websites"** in the left menu
3. **Click "Add website"** button
4. **Fill in the form:**
   - **Name:** `Simple Web App`
   - **Domain:** `localhost:3001` (for local testing) or the public URL from VS Code when you forward the port
5. **Click "Save"**
6. You'll see a popup with your **Website ID** (looks like: `a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6`)
7. **Copy the Website ID**

## Step 2: Update the Tracking Script

Once you have your Website ID, update these files with the actual ID:

### Files to update:
- `/home/yuvaraj/Projects/simple-web-app/public/index.html`
- `/home/yuvaraj/Projects/simple-web-app/public/signin.html`
- `/home/yuvaraj/Projects/simple-web-app/public/signup.html`
- `/home/yuvaraj/Projects/simple-web-app/public/dashboard.html`

### Find this line:
```html
<script async src="http://localhost:3000/script.js" data-website-id=""></script>
```

### Replace with (example):
```html
<script async src="http://localhost:3000/script.js" data-website-id="a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6"></script>
```

## Step 3: Forward Port 3001 (Optional but recommended)

1. In VS Code, click **"Forward a Port"** button
2. Enter port `3001`
3. VS Code will generate a public URL
4. Add this URL to Umami as a separate website if you want to track the public version

## Step 4: Start Tracking

1. Visit http://localhost:3001 (or your public URL)
2. Navigate through pages
3. Go to Umami dashboard to see the analytics!

---

**Note:** The tracking script is currently set up to track page views. All your page visits will be recorded in Umami.
