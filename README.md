# Shopify Reviews Manager App

A comprehensive review management system for Shopify stores. Merchants can view, approve, reject, and delete reviews from a centralized admin dashboard.

## Features

- **Dual Review Sources**: Support for both public form submissions and Shopify native reviews
- **Admin Dashboard**: Centralized interface to manage all reviews
- **Review Moderation**: Approve, reject, or delete reviews
- **Visibility Control**: Enable/disable reviews without deleting them
- **Secure Authentication**: OAuth integration with Shopify App Bridge
- **Real-time Updates**: View customer reviews as they arrive
- **Shop Data Isolation**: Each shop can only access its own reviews (via RLS)

## Tech Stack

- **Frontend**: Next.js 16 with React
- **Database**: Supabase PostgreSQL with Row-Level Security
- **Authentication**: Shopify OAuth + JWT session tokens
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Database Schema

### Tables

1. **reviews** - Shopify native and custom reviews
   - id, shop_id, product_id, product_title, customer_name, customer_email
   - rating (1-5), title, body, source (public_form/shopify_native)
   - status (pending/approved/rejected), is_enabled, created_at, updated_at

2. **shop_tokens** - OAuth tokens for Shopify shops
   - id, shop_id (unique), access_token, created_at, updated_at

3. **public_reviews** - Public form submissions
   - id, shop_id, product_id, customer_name, customer_email
   - rating, title, body, status, is_enabled, created_at

## API Endpoints

### Authentication
- `POST /api/auth/callback` - Shopify OAuth callback

### Reviews Management
- `GET /api/reviews` - Fetch all reviews for authenticated shop
- `POST /api/reviews` - Create a new review (from Shopify)
- `PATCH /api/reviews/[id]` - Update review status/visibility
- `DELETE /api/reviews/[id]` - Delete a review

### Public Reviews
- `GET /api/public-reviews` - Fetch enabled reviews for a product
- `POST /api/public-reviews` - Submit a new public review

## Setup Instructions

### 1. Create Shopify App

1. Go to [Shopify Partner Dashboard](https://partners.shopify.com)
2. Create a new app (or use existing)
3. Set API credentials in your environment variables

### 2. Environment Variables

Add to your `.env.local`:

```
NEXT_PUBLIC_SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
SHOPIFY_APP_HANDLE=your_app_handle

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Database Setup

The database schema is automatically created via Supabase migrations:
- Tables: reviews, shop_tokens, public_reviews
- Enums: review_source (public_form, shopify_native), review_status (pending, approved, rejected)
- RLS policies ensure each shop can only access its own data

### 4. Deploy

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel project settings
4. Deploy!

## Usage

### For Merchants

1. Visit the app and click "Install App"
2. Enter your Shopify store URL
3. Authorize the app with Shopify
4. Access your admin dashboard at `/admin`
5. Manage reviews: view, approve/reject, enable/disable, delete

### For Customers

1. Visit a product page with the review form
2. Submit a star rating (1-5 stars)
3. Enter name, email, title, and detailed review
4. Submit the review (pending merchant approval)

## Security

- **RLS Policies**: Each shop can only access its own reviews
- **Session Tokens**: JWT-based authentication with 24-hour expiration
- **HMAC Verification**: Shopify requests are verified
- **Environment Variables**: Sensitive data stored securely
- **HTTPS Only**: Cookies are secure in production

## Project Structure

```
app/
  api/
    auth/callback/       - OAuth callback handler
    reviews/            - Review CRUD operations
    public-reviews/     - Public form submissions
  admin/                - Admin dashboard
  auth/login/          - Login page
  page.tsx             - Home page
  layout.tsx           - Root layout

components/
  reviews-table.tsx    - Reviews data table UI
  public-review-form.tsx - Public review submission form

lib/
  supabase/
    client.ts          - Browser Supabase client
    server.ts          - Server Supabase client
  shopify-auth.ts      - Shopify auth utilities

types/
  review.ts            - TypeScript types

middleware.ts          - Auth middleware
```

## Development

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build
```

## Support

For issues or questions, contact your Shopify app support team.
