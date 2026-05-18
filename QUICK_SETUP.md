# Quick Shopify App Setup (5 Minutes)

## The OAuth Error (Most Common Issue)

**Error Message:**
```
Oauth error invalid_request: The redirect_uri and application url 
must have matching hosts
```

**Why it happens:** Your app URL and Shopify app settings don't match

**How to fix (3 steps):**

### 1. Get Your App URL
- If deployed to Vercel: `https://your-project.vercel.app`
- If local testing: `http://localhost:3000`

### 2. Add Redirect URI to Shopify
1. Go to **Shopify Partner Dashboard** → Your App → **Configuration**
2. Find **Redirect URIs** section
3. Click **Add URI**
4. Enter: `https://your-app-url/api/auth/callback` (use your actual URL)
5. Click **Save**

### 3. Set Environment Variables (if on Vercel)
Add to Vercel project settings:
```
NEXT_PUBLIC_SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
NEXT_PUBLIC_SHOPIFY_REDIRECT_URI=https://your-app-url/api/auth/callback
```

---

## Complete Shopify Setup

### A. Create Shopify App
1. Go to https://partners.shopify.com
2. Click **Apps** → **Create an app**
3. Choose **Create app manually**
4. Name: `Reviews Manager`
5. Click **Create app**

### B. Configure API Access
1. Go to **Configuration** tab
2. Under **Admin API access scopes**, enable:
   - `read_products`
   - `read_orders`
   - `write_products`
3. Click **Save**
4. Copy your **Client ID** and **Client secret**

### C. Set Redirect URIs
1. In **Configuration** tab, find **Redirect URIs**
2. Add:
   ```
   https://localhost:3000/api/auth/callback
   https://your-vercel-url.vercel.app/api/auth/callback
   ```
3. **Save**

### D. Set Environment Variables

**For local testing:**
```
NEXT_PUBLIC_SHOPIFY_API_KEY=your_client_id
SHOPIFY_API_SECRET=your_client_secret
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

**For Vercel deployment:**
Same as above, plus:
```
NEXT_PUBLIC_SHOPIFY_REDIRECT_URI=https://your-vercel-project.vercel.app/api/auth/callback
```

### E. Test the App
1. Go to your app's login page
2. Enter your store: `my-actual-store-shop.myshopify.com`
3. Click "Install App"
4. You should be redirected to Shopify to authorize
5. After approval, you'll see the admin dashboard

---

## Getting Credentials

### Shopify API Key & Secret
1. Partner Dashboard → Your App → **Configuration**
2. Scroll to **API credentials**
3. Copy:
   - **Client ID** = `NEXT_PUBLIC_SHOPIFY_API_KEY`
   - **Client secret** = `SHOPIFY_API_SECRET`

### Supabase URL & Key
1. Go to https://supabase.com
2. Open your project → **Settings** → **API**
3. Copy:
   - **Project URL** = `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** = `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Common Mistakes

| Mistake | Issue | Fix |
|---------|-------|-----|
| Missing redirect URI | OAuth fails | Add to Shopify dashboard |
| Typo in URL | Can't authenticate | Check for extra slashes or spaces |
| `http://` instead of `https://` | Security error | Use `https://` for production |
| Localhost on production | App won't work | Set proper Vercel URL |
| Wrong API credentials | Unauthorized | Copy from Shopify exactly |

---

## Testing Without Full Setup

Want to test locally without Vercel? Use **ngrok**:

```bash
# Install ngrok (https://ngrok.com)
ngrok http 3000

# You'll get: https://abc123.ngrok.io
# Use this as your redirect URI:
# https://abc123.ngrok.io/api/auth/callback
```

---

## Need Help?

1. **Verify Shopify Credentials**
   ```bash
   echo $NEXT_PUBLIC_SHOPIFY_API_KEY
   ```

2. **Check Environment Variables**
   - Vercel → Project Settings → Environment Variables
   - Confirm they're set correctly

3. **Read Full Setup Guide**
   - See `SHOPIFY_APP_SETUP.md` in project root

4. **Check Shopify Logs**
   - Partner Dashboard → Apps → Your App → **All logs**
