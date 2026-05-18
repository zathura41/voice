# Shopify Reviews Manager App - Setup Guide

## Prerequisites

- Shopify Partner account (free at https://partners.shopify.com)
- Vercel account (for deployment)
- Supabase account (for database)

## Step 1: Create a Shopify App

1. Log in to [Shopify Partner Dashboard](https://partners.shopify.com)
2. Go to **Apps and sales channels** > **Apps**
3. Click **Create an app**
4. Choose **Create app manually**
5. Enter app name: **Reviews Manager**
6. Select environment: **Development**
7. Click **Create app**

## Step 2: Get Shopify API Credentials

After creating the app:

1. Go to **Configuration** tab
2. Under **Admin API access scopes**, select these scopes:
   - `read_products`
   - `read_orders`
   - `write_products`
3. Click **Save**
4. Navigate to **API credentials** section
5. Copy these values and save them:
   - **Client ID** (API Key)
   - **Client secret** (API Secret)

## Step 3: Configure Redirect URI

**IMPORTANT**: This is a common source of errors. The redirect URI MUST match exactly.

1. In Shopify Partner Dashboard, go to your app → **Configuration**
2. Scroll to **Admin API access scopes**
3. Find the **Redirect URIs** section
4. Add BOTH of these URLs (for development AND production):
   ```
   https://localhost:3000/api/auth/callback
   https://your-vercel-app.vercel.app/api/auth/callback
   ```
5. **Save** the changes

**Note**: Replace `your-vercel-app` with your actual Vercel project URL.

### If you see "The redirect_uri and application url must have matching hosts":
- ✅ Make sure both the Shopify dashboard AND your app code use the same URL
- ✅ Check for typos or extra slashes
- ✅ Don't include `/admin` or query parameters
- ✅ Use `https://` (not `http://`) for production

## Step 4: Set Up Environment Variables

In your Vercel project settings, add these environment variables:

```
NEXT_PUBLIC_SHOPIFY_API_KEY=your_client_id
SHOPIFY_API_SECRET=your_client_secret
SHOPIFY_APP_HANDLE=reviews-manager

# Optional: Specify redirect URI if different from current origin
NEXT_PUBLIC_SHOPIFY_REDIRECT_URI=https://your-vercel-app.vercel.app/api/auth/callback

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Important: 
- If you don't set `NEXT_PUBLIC_SHOPIFY_REDIRECT_URI`, the app uses the current domain
- For production, set it to your Vercel URL
- For local testing, it will use `http://localhost:3000/api/auth/callback`

### Getting Supabase Credentials:

1. Create a new Supabase project
2. Go to **Settings** > **API**
3. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Step 5: Install the App on Your Store

1. In Shopify Partner Dashboard, click **Test your app**
2. Select a development store
3. Click **Install app**
4. You'll be redirected to your app's login page
5. Enter your development store URL (e.g., `my-store.myshopify.com`)
6. Authorize the app
7. You'll be redirected to the admin dashboard

## Step 6: Manage Reviews

### Admin Dashboard Features:

- **View Reviews**: See all reviews from your store
- **Filter by Status**: Pending, Approved, or Rejected
- **Approve/Reject**: Change review status
- **Enable/Disable**: Toggle review visibility without deleting
- **Delete**: Permanently remove reviews
- **View Details**: Click on a review row to see the full text

### Add Review Form to Your Store:

To add the public review form to your store pages, use the `PublicReviewForm` component:

```tsx
import { PublicReviewForm } from '@/components/public-review-form'

export function ProductPage({ product }) {
  return (
    <div>
      {/* Your product content */}
      <PublicReviewForm
        shopId={process.env.NEXT_PUBLIC_SHOP_ID}
        productId={product.id}
        productTitle={product.title}
      />
    </div>
  )
}
```

## Step 7: Deploy to Production

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add all environment variables in Vercel project settings
4. Deploy!
5. Update the redirect URI in Shopify Partner Dashboard with your production URL

## Troubleshooting

### "The redirect_uri and application url must have matching hosts"

**Issue**: OAuth error when trying to authorize
**Solution**:
1. **Check Shopify Partner Dashboard**:
   - Go to your app → **Configuration**
   - Find **Redirect URIs** section
   - Add your callback URL: `https://your-app.vercel.app/api/auth/callback`
   - Click **Save**

2. **Verify Environment Variables**:
   - In Vercel, check that `NEXT_PUBLIC_SHOPIFY_REDIRECT_URI` is set correctly
   - If not set, update it to match your app's URL

3. **Common Mistakes**:
   - ❌ `http://` instead of `https://`
   - ❌ Extra slashes: `/api/auth/callback/`
   - ❌ Typos in domain name
   - ❌ Using localhost for production

### "Invalid token" error

**Issue**: Authentication fails with invalid token
**Solution**: 
- Verify your API credentials are correct
- Check that redirect URI matches exactly in Shopify Dashboard
- Ensure all environment variables are set

### "Failed to fetch reviews" error

**Issue**: Reviews not loading in dashboard
**Solution**:
- Check Supabase database connection
- Verify NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are correct
- Check that RLS policies are enabled in Supabase

### "Store URL not recognized"

**Issue**: Login form doesn't accept store URL
**Solution**:
- Use format: `my-store.myshopify.com` or just `my-store`
- Ensure the store exists in Shopify
- Try a development store from Partner Dashboard

### CORS errors

**Issue**: Frontend can't access API
**Solution**:
- Ensure NEXT_PUBLIC_SHOPIFY_API_KEY is set
- Verify the app is installed on the store
- Check that callback URL is configured correctly

## API Documentation

### Review Object

```typescript
{
  id: string              // UUID
  shop_id: string         // Shopify store identifier
  product_id: string      // Shopify product ID
  product_title: string   // Product name
  customer_name: string   // Reviewer name
  customer_email: string  // Reviewer email
  rating: number          // 1-5 stars
  title: string           // Review title
  body: string            // Review content
  source: 'public_form' | 'shopify_native'  // Where review came from
  status: 'pending' | 'approved' | 'rejected'  // Review status
  is_enabled: boolean     // Whether review is visible
  created_at: string      // ISO timestamp
  updated_at: string      // ISO timestamp
}
```

### Endpoints

#### Get Reviews
```
GET /api/reviews
Headers: Cookie: shopify_session=<token>
Response: { reviews: Review[] }
```

#### Update Review
```
PATCH /api/reviews/:id
Headers: Cookie: shopify_session=<token>
Body: { status: string, isEnabled: boolean }
Response: { review: Review }
```

#### Delete Review
```
DELETE /api/reviews/:id
Headers: Cookie: shopify_session=<token>
Response: { success: true }
```

#### Get Public Reviews
```
GET /api/public-reviews?shop_id=:shop&product_id=:product
Response: { reviews: PublicReview[] }
```

#### Submit Public Review
```
POST /api/public-reviews
Body: {
  shopId: string,
  productId: string,
  customerName: string,
  customerEmail: string,
  rating: number,
  title: string,
  body: string
}
Response: { review: PublicReview, status: 201 }
```

## Security

This app uses:

- **OAuth 2.0**: Secure authorization with Shopify
- **JWT Sessions**: 24-hour expiration for authenticated users
- **Row Level Security**: Each shop's data is isolated
- **HTTPS Only**: Cookies are secure in production
- **HMAC Verification**: Requests are validated

## Support

For issues:
1. Check Shopify Partner Dashboard for app logs
2. Review Vercel deployment logs
3. Verify Supabase database connection
4. Check environment variables are set correctly

## License

This app is provided as-is for use with Shopify stores.
