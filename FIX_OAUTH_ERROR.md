# Fix: "Redirect URI and application url must have matching hosts"

## Problem Summary

When installing the Shopify app, you get this error:

```
Oops, something went wrong.

What happened?
Oauth error invalid_request: The redirect_uri and application url 
must have matching hosts

What can I do?
Press the back button on your browser.
Return to your admin dashboard.
```

This means **Shopify received a redirect URL that doesn't match what's configured in the app settings**.

---

## Root Cause

Shopify OAuth requires exact matching between:

1. **Where Shopify sends users back to** (redirect_uri in the request)
2. **What's registered in Shopify app settings** (Redirect URIs)

Example of mismatch:
- Your app sends: `https://localhost:3000/api/auth/callback` ❌
- Shopify expects: `https://my-app.vercel.app/api/auth/callback` ❌
- Result: **Error**

---

## Solution (Step by Step)

### Step 1: Determine Your App's URL

**For Vercel Deployment:**
```
https://your-vercel-project.vercel.app
```
Get this from: Vercel Dashboard → Project → Domains

**For Local Testing:**
```
http://localhost:3000
```

**For v0 Preview:**
Copy your preview URL from the top of this editor

### Step 2: Add Redirect URIs to Shopify Partner Dashboard

1. Go to **https://partners.shopify.com**
2. Click **Apps & sales channels** → **Apps**
3. Click your **Reviews Manager** app
4. Go to **Configuration** tab
5. Scroll down to **Redirect URIs** section
6. Click **Add URI**
7. Enter your callback URL:
   ```
   https://your-actual-app-url/api/auth/callback
   ```
   Replace `your-actual-app-url` with your real URL

8. **IMPORTANT:** Also add the localhost URL for local development:
   ```
   http://localhost:3000/api/auth/callback
   ```

9. Click **Save** at the top

### Step 3: Set Environment Variables

**If using Vercel:**
1. Go to **Vercel Dashboard** → Your Project
2. Go to **Settings** → **Environment Variables**
3. Add:
   ```
   NEXT_PUBLIC_SHOPIFY_REDIRECT_URI=https://your-vercel-app.vercel.app/api/auth/callback
   ```

**If using v0:**
The app will automatically use your preview URL.

### Step 4: Test

1. Go to your app's login page
2. Enter store name: `my-actual-store-shop`
3. Click "Install App"
4. You should be redirected to Shopify (no error!)

---

## Detailed Checklist

### In Shopify Partner Dashboard:

- [ ] Go to your app → **Configuration**
- [ ] Find **Redirect URIs** section
- [ ] Add: `https://your-app-url/api/auth/callback`
- [ ] Add: `http://localhost:3000/api/auth/callback` (for local testing)
- [ ] Click **Save** button
- [ ] Verify both URLs are listed

### In Vercel (if deployed):

- [ ] Go to project → **Settings** → **Environment Variables**
- [ ] Add: `NEXT_PUBLIC_SHOPIFY_REDIRECT_URI`
- [ ] Set to: `https://your-vercel-app.vercel.app/api/auth/callback`
- [ ] Redeploy the app

### Locally:

- [ ] App should work with `http://localhost:3000/api/auth/callback`
- [ ] This URL must be in Shopify's redirect URIs list

---

## Common Mistakes

### ❌ Using Wrong Domain

**Problem:** Registered in Shopify: `https://app.example.com`
But app is deployed to: `https://my-app.vercel.app`

**Solution:** Make sure the URL matches exactly. Update Shopify's settings OR update your environment variables.

### ❌ Missing Path

**Problem:** Registered: `https://my-app.vercel.app`
Should be: `https://my-app.vercel.app/api/auth/callback`

**Solution:** Always include the full path `/api/auth/callback`

### ❌ Extra Slashes

**Problem:** Registered: `https://my-app.vercel.app/api/auth/callback/`
Should be: `https://my-app.vercel.app/api/auth/callback`

**Solution:** Remove trailing slashes

### ❌ Wrong Protocol

**Problem:** Using `http://` for production
Should use: `https://`

**Solution:** Always use `https://` for production URLs

### ❌ Not Saving Changes

**Problem:** Added redirect URI but didn't click Save

**Solution:** Click the **Save** button in Shopify Partner Dashboard

---

## Verification Steps

### 1. Check Shopify Configuration

```
Shopify Partner Dashboard
  → Your App
  → Configuration
  → Redirect URIs section
```

You should see your URLs listed. Example:
```
✓ https://my-app.vercel.app/api/auth/callback
✓ http://localhost:3000/api/auth/callback
```

### 2. Check Environment Variables

If using Vercel, run:
```bash
# Check if variable is set (in Vercel dashboard)
Settings → Environment Variables → NEXT_PUBLIC_SHOPIFY_REDIRECT_URI
```

Should show: `https://your-app.vercel.app/api/auth/callback`

### 3. Test the Login Flow

1. Open your app login page
2. Enter: `my-actual-store-shop`
3. Click "Install App"
4. You should be redirected to Shopify's authorization page
5. Click "Install" to authorize
6. You should be redirected back to the app dashboard

---

## Still Getting Error?

### Debug Checklist

1. **Is the URL public/accessible?**
   - Open `https://your-app-url/api/auth/callback` in browser
   - Should show error or success message (not connection refused)

2. **Did you save in Shopify?**
   - Check Partner Dashboard again
   - Verify the URL is there
   - Try refreshing the page

3. **Did you redeploy?**
   - If using Vercel, did you redeploy after changing env vars?
   - Vercel doesn't auto-redeploy for env var changes

4. **Is the spelling exact?**
   - Compare character by character
   - No typos, extra spaces, or special characters

5. **Are you using the right Shopify app?**
   - Make sure you're editing the right app in Partner Dashboard
   - Not mixing up staging vs production

---

## For "Anyone Can Install" Without Errors

### Requirements for Public Shopify App:

1. **Redirect URIs configured** ✓ (This step)
2. **SSL certificate** ✓ (Automatic with Vercel HTTPS)
3. **API scopes defined** ✓ (Already set in app)
4. **Valid store name input** ✓ (App validates)
5. **Production environment** - Deploy to Vercel (not localhost)

### To Make App Publicly Installable:

1. Deploy to Vercel (not localhost)
2. Update all OAuth configuration
3. Use production Shopify app (not development)
4. Test with multiple stores

---

## Support

If error persists:

1. **Check Shopify logs:**
   - Partner Dashboard → Apps → Your App → All logs

2. **Check Vercel logs:**
   - Vercel Dashboard → Your Project → Deployments → Logs

3. **Verify all credentials:**
   - API Key matches
   - API Secret matches
   - Redirect URIs match exactly

4. **Try fresh browser session:**
   - Clear cookies
   - Open in incognito window
   - Try different browser
