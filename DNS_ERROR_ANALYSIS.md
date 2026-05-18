# DNS_PROBE_FINISHED_NXDOMAIN Error - Complete Analysis

## The Error

```
This site can't be reached
Check if there is a typo in https.
DNS_PROBE_FINISHED_NXDOMAIN
```

---

## What's Happening (Technical Explanation)

### The Flow:
1. You enter store name → Login form
2. Form builds URL: `https://{your-input}.myshopify.com/admin/oauth/authorize`
3. Browser tries to access that URL
4. **DNS lookup fails** → Domain doesn't exist
5. Browser shows `DNS_PROBE_FINISHED_NXDOMAIN`

### Why DNS Fails:

The domain you provided is **not a registered Shopify store**.

**Examples:**
```
Input: 123456                   → Domain: 123456.myshopify.com          ❌ Invalid
Input: my-store-test           → Domain: my-store-test.myshopify.com    ❌ Typo or doesn't exist
Input: store.com               → Domain: store.com.myshopify.com         ❌ Wrong format
Input: https://mystore.com     → Domain: https://mystore.com.com        ❌ Malformed
```

---

## Root Causes (What You Might Be Doing Wrong)

| Cause | Example | Why It Fails |
|-------|---------|------------|
| **Entering Store ID instead of Name** | `12345` | Not a domain |
| **Typo in Store Name** | `my-sotre` instead of `my-store` | Domain doesn't exist |
| **Using Custom Domain** | `mystore.com` | Not on Shopify's servers |
| **Including Protocol** | `https://mystore.myshopify.com` | Becomes `https://https://...` |
| **Store Doesn't Exist** | `fake-store.myshopify.com` | Never created in Shopify |
| **Using Spaces** | `my store` | Invalid domain character |
| **Uppercase Letters** | `My-Store` | Gets normalized but might be wrong store |

---

## Solutions

### **YOUR SIDE (Client):**

#### Step 1: Find Your Correct Store Name
1. Open [Shopify Admin](https://admin.shopify.com)
2. Click your **store name** in top left
3. Go to **Settings** → **General**
4. Under "Store name", you'll see something like:
   ```
   my-awesome-store
   my-awesome-store.myshopify.com
   ```
5. **Copy the exact store name** (the first one)

#### Step 2: Enter It Correctly
- **Option A:** Just the store name
  ```
  Input: my-awesome-store
  ```
- **Option B:** Full Shopify domain
  ```
  Input: my-awesome-store.myshopify.com
  ```

#### Step 3: Verify Before Submitting
- Is it **lowercase**? ✅
- Are there **no spaces**? ✅
- Does it match your **Shopify Admin settings exactly**? ✅

---

### **SERVER SIDE (Developer):**

If the above doesn't work, the developer needs to verify:

#### 1. Environment Variables are Set
```bash
# In Vercel dashboard: Settings → Environment Variables
NEXT_PUBLIC_SHOPIFY_API_KEY        = your-api-key
SHOPIFY_API_SECRET                 = your-secret
SHOPIFY_APP_HANDLE                 = your-app-handle
```

#### 2. Shopify App Configuration
```
Shopify Partner Dashboard
  → Your App
    → Configuration
      → Admin API credentials
        ✓ Client ID matches NEXT_PUBLIC_SHOPIFY_API_KEY
        ✓ Allowed redirect URLs includes:
          https://your-app.vercel.app/api/auth/callback
```

#### 3. Input Validation
The improved login form now:
- ✅ Validates store name format
- ✅ Provides helpful error messages
- ✅ Shows correct examples
- ✅ Suggests where to find store name
- ✅ Normalizes input (removes spaces, fixes casing)

#### 4. Code Changes Made
**File:** `/app/auth/login/page.tsx`

**Improvements:**
- Added comprehensive input validation
- Better error messages for each case
- Examples of valid formats
- Instructions where to find store name
- Auto-normalization of input
- Better UX with help text

---

## Testing Checklist for You

- [ ] Opened Shopify Admin
- [ ] Navigated to Settings → General
- [ ] Found your store name
- [ ] Copied it exactly (with hyphens, no spaces)
- [ ] Pasted into the login form
- [ ] No typos
- [ ] Store name is lowercase
- [ ] No special characters (only letters, numbers, hyphens)
- [ ] Clicked "Install App"

---

## Common Input Mistakes

### ❌ You Entered:
```
123456
```
### ✅ You Should Enter:
```
my-store-name (or look up actual name in Shopify Admin)
```

---

### ❌ You Entered:
```
My Store
```
### ✅ You Should Enter:
```
my-store (no spaces, lowercase, hyphens only)
```

---

### ❌ You Entered:
```
mystore.com
```
### ✅ You Should Enter:
```
mystore (just the name) 
OR
mystore.myshopify.com (if using full domain)
```

---

### ❌ You Entered:
```
https://mystore.myshopify.com
```
### ✅ You Should Enter:
```
mystore.myshopify.com (without the https://)
OR
mystore (just the name)
```

---

## How to Debug (Advanced)

### Check Browser Console:
1. Press `F12` → **Console** tab
2. Try logging in again
3. Look for messages like:
   - ✅ `Invalid Shopify store URL format...` (our validation caught it)
   - ❌ `DNS_PROBE_FINISHED_NXDOMAIN` (domain doesn't exist)

### Check Server Logs (Vercel):
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to **Deployments** → **View Details**
4. Go to **Logs** tab
5. Look for auth errors

---

## Updated Features

✅ **Better Input Validation** - Catches common mistakes before sending to Shopify  
✅ **Clear Error Messages** - Tells you exactly what's wrong  
✅ **Format Examples** - Shows valid and invalid formats  
✅ **Auto-normalization** - Removes spaces, fixes casing automatically  
✅ **Helpful Instructions** - Points you to Shopify Admin to find store name  

---

## If It Still Doesn't Work

1. **Verify store exists:** Visit `https://your-store-name.myshopify.com` in browser
2. **Check API key:** Make sure env variables are set correctly
3. **Test DNS manually:** Run `ping your-store-name.myshopify.com` on your computer
4. **Contact support:** Provide:
   - The exact store name you're trying
   - Screenshot of error
   - Browser console output
   - Server logs from Vercel
