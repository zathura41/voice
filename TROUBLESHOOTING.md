# Troubleshooting Guide - DNS_PROBE_FINISHED_NXDOMAIN Error

## Error: "This site can't be reached - DNS_PROBE_FINISHED_NXDOMAIN"

This error occurs during the login/OAuth redirect to Shopify. It means the domain you entered is **not recognized as a valid Shopify store**.

---

## Root Causes & Solutions

### ❌ Problem 1: Invalid Store Name Format

**What you might have entered:**
```
123456                          ❌ Store ID (not domain)
my-store-123                    ❌ Incomplete name
store                           ❌ Too generic
mystore.com                     ❌ Custom domain (not Shopify)
https://mystore.myshopify.com   ❌ Full URL with protocol
```

**How to fix:**
1. Open your Shopify Admin
2. Go to **Settings** → **General**
3. Look for **Store name** - it should be something like `my-awesome-store`
4. Enter ONLY the store name, or the full Shopify domain

**✅ Correct formats:**
```
my-awesome-store                           ✅ Just the name
my-awesome-store.myshopify.com             ✅ Full Shopify domain
```

---

### ❌ Problem 2: Spaces or Special Characters

**What you might have entered:**
```
My Store                        ❌ Has spaces
my-store!                       ❌ Has special characters
my_store                        ❌ Underscores not allowed in Shopify domains
```

**How to fix:**
- Shopify store names are **lowercase** and use **hyphens only** (no spaces, underscores, or special characters)
- The system now auto-converts to lowercase, but ensure no spaces
- Example: `my-store` (not `my store` or `My-Store`)

---

### ❌ Problem 3: API Key Not Configured

**Error message:** "Shopify API key is not configured"

**How to fix:**
1. Ask your administrator to verify these environment variables are set:
   - `NEXT_PUBLIC_SHOPIFY_API_KEY` ✅
   - `SHOPIFY_API_SECRET` ✅
   - `SHOPIFY_APP_HANDLE` ✅
2. Redeploy the app after adding variables

---

### ❌ Problem 4: Store Doesn't Actually Exist

**What you might have entered:**
```
fake-store.myshopify.com        ❌ Store never created
test-shop-xyz.myshopify.com     ❌ Store was deleted
```

**How to fix:**
- Verify the store actually exists by visiting `https://your-store-name.myshopify.com` in a browser
- If it redirects or shows an error, the store doesn't exist
- Create the store in Shopify Partner dashboard if needed

---

### ❌ Problem 5: Typos in Store Name

**What you might have entered:**
```
my-stor (missing 'e')           ❌ Typo
my-stroe.myshopify.com          ❌ Typo
```

**How to fix:**
- Double-check the store name letter by letter
- Copy-paste from your Shopify Admin settings instead of typing manually

---

## Step-by-Step Fix Guide

### Your Side (Client):

1. **Get your correct store name:**
   - Open Shopify Admin: https://admin.shopify.com
   - Click your store name in the top left
   - Go to **Settings** → **General**
   - Find your **Store name** field (e.g., `fantastic-shop`)
   - Copy the exact value

2. **Enter it correctly in the app:**
   - Visit the login page
   - Paste your store name as-is (e.g., `fantastic-shop`)
   - OR enter the full domain (e.g., `fantastic-shop.myshopify.com`)
   - Click "Install App"

3. **Check browser console for debugging:**
   - Press `F12` to open Developer Tools
   - Go to **Console** tab
   - Look for message like: `[v0] Redirecting to: https://fantastic-shop.myshopify.com/admin/oauth/authorize`
   - Verify the domain looks correct

### Server-Side Fixes (Developer):

If the above doesn't work, the developer should:

1. **Verify environment variables:**
   ```bash
   # Check that these are set in Vercel Settings → Environment Variables
   NEXT_PUBLIC_SHOPIFY_API_KEY=<your-api-key>
   SHOPIFY_API_SECRET=<your-secret>
   SHOPIFY_APP_HANDLE=<your-app-handle>
   ```

2. **Check the API key matches your Shopify app:**
   - Go to Shopify Partner dashboard
   - Select your app
   - Go to **Configuration**
   - Verify the **Client ID** matches `NEXT_PUBLIC_SHOPIFY_API_KEY`

3. **Verify redirect URI is registered:**
   - Shopify Admin App Setup → **Admin API credentials** → **Allowed redirect URLs**
   - Must include: `https://your-domain.vercel.app/api/auth/callback`
   - (or your custom domain if deployed elsewhere)

4. **Check logs in Vercel:**
   ```bash
   vercel logs <project-name>
   # Look for errors like "Invalid redirect_uri"
   ```

---

## Common Error Messages & Meanings

| Error | Meaning | Solution |
|-------|---------|----------|
| `DNS_PROBE_FINISHED_NXDOMAIN` | Domain doesn't exist | Check store name spelling |
| `Invalid redirect_uri` | Callback URL not in Shopify settings | Add to allowed URLs |
| `Shopify API key is not configured` | Missing environment variable | Set `NEXT_PUBLIC_SHOPIFY_API_KEY` |
| `access_denied` | User declined app permission | Retry and grant permission |
| `invalid_request` | Missing required OAuth parameter | Check API key & scopes |

---

## Testing Checklist

- [ ] Store name is lowercase
- [ ] Store name has no spaces or special characters (only hyphens)
- [ ] Store name is not a typo (compare with Shopify Admin)
- [ ] You're using format: `store-name` or `store-name.myshopify.com`
- [ ] Environment variables are set on server
- [ ] Redirect URL is registered in Shopify app settings
- [ ] Browser cookies are enabled
- [ ] You're not using a VPN or proxy blocking Shopify

---

## Still Having Issues?

1. **Check the browser console** (F12 → Console tab)
2. **Check server logs** (Vercel dashboard → Deployments → Logs)
3. **Verify with Shopify Support** that your store is active
4. **Contact the developer** with:
   - Exact store name you're trying
   - Screenshot of the error
   - Browser console errors
   - Server logs
