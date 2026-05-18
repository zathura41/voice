# Shopify Reviews Manager - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Browser                          │
├─────────────────────────────────────────────────────────────┤
│  - Home Page (/)                                            │
│  - Login Page (/auth/login)                                 │
│  - Admin Dashboard (/admin)                                 │
│  - Public Review Form (embedded on product pages)           │
└──────────────────────────┬──────────────────────────────────┘
                           │
                    HTTP/HTTPS (Next.js)
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
    ┌────▼────┐        ┌───▼────┐      ┌───▼────┐
    │ Auth API│        │Reviews │      │Public  │
    │ Callback│        │  CRUD  │      │Reviews │
    │         │        │        │      │        │
    └────┬────┘        └───┬────┘      └───┬────┘
         │                 │                │
         └─────────────────┼────────────────┘
                           │
                    Supabase (PostgreSQL)
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
    ┌────▼────────┐  ┌────▼─────┐  ┌──────▼──┐
    │   reviews   │  │shop_tokens│  │ public_ │
    │   (RLS)     │  │ (RLS)     │  │ reviews │
    │             │  │           │  │ (RLS)   │
    └─────────────┘  └───────────┘  └─────────┘
```

## Data Flow

### 1. Authentication Flow

```
User Browser
    │
    ├─→ GET /auth/login (shows form)
    │
    ├─→ User enters shop URL
    │
    ├─→ POST /auth/login → redirects to Shopify OAuth
    │
    ├─→ User authorizes app on Shopify
    │
    ├─→ Shopify redirects to GET /api/auth/callback?code=XXX
    │
    ├─→ Backend: Exchange code for access token
    │
    ├─→ Backend: Store token in Supabase (shop_tokens table)
    │
    ├─→ Backend: Create JWT session token
    │
    ├─→ Set HTTP-only cookie with session token
    │
    └─→ Redirect to /admin dashboard
```

### 2. Review Management Flow

```
Admin Dashboard
    │
    ├─→ Client Component (ReviewsTable)
    │
    ├─→ fetch GET /api/reviews
    │   (includes shopify_session cookie)
    │
    ├─→ Backend validates session token
    │
    ├─→ Extract shop_id from token
    │
    ├─→ Query Supabase: SELECT * FROM reviews WHERE shop_id = ?
    │   (RLS policy enforces shop isolation)
    │
    ├─→ Return reviews for that shop
    │
    └─→ Display in DataTable with actions:
        ├─ Update status (PATCH /api/reviews/:id)
        ├─ Toggle enabled (PATCH /api/reviews/:id)
        └─ Delete (DELETE /api/reviews/:id)
```

### 3. Public Review Submission

```
Customer on Store
    │
    ├─→ PublicReviewForm component
    │
    ├─→ User fills form (name, email, rating, title, body)
    │
    ├─→ POST /api/public-reviews
    │   {
    │     shopId: "store.myshopify.com",
    │     productId: "123456",
    │     customerName: "John Doe",
    │     customerEmail: "john@example.com",
    │     rating: 5,
    │     title: "Great product!",
    │     body: "..."
    │   }
    │
    ├─→ Backend inserts into public_reviews table
    │   (status = 'pending', is_enabled = false by default)
    │
    ├─→ Merchant receives review in admin dashboard
    │
    ├─→ Merchant approves and enables
    │
    └─→ Review becomes visible to customers
```

## Database Schema

### reviews table
```sql
id (UUID, PK)
shop_id (TEXT, indexed)
product_id (TEXT, indexed)
product_title (TEXT)
customer_name (TEXT)
customer_email (TEXT)
rating (INT, 1-5)
title (TEXT)
body (TEXT)
source (ENUM: public_form | shopify_native)
status (ENUM: pending | approved | rejected)
is_enabled (BOOLEAN)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)

Indexes: shop_id, product_id, created_at
RLS: Each shop can only access its own reviews
```

### shop_tokens table
```sql
id (UUID, PK)
shop_id (TEXT, UNIQUE)
access_token (TEXT)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)

RLS: Service-level access only
```

### public_reviews table
```sql
id (UUID, PK)
shop_id (TEXT, indexed)
product_id (TEXT, indexed)
customer_name (TEXT)
customer_email (TEXT)
rating (INT, 1-5)
title (TEXT)
body (TEXT)
status (ENUM: pending | approved | rejected)
is_enabled (BOOLEAN)
created_at (TIMESTAMP)

Indexes: shop_id, product_id
RLS: Each shop can only access its own reviews
```

## Key Files

### Frontend
- `/app/page.tsx` - Home/landing page
- `/app/auth/login/page.tsx` - Shopify OAuth login
- `/app/admin/page.tsx` - Review management dashboard
- `/components/reviews-table.tsx` - Reviews DataTable UI
- `/components/public-review-form.tsx` - Public review submission form

### Backend
- `/app/api/auth/callback/route.ts` - OAuth callback handler
- `/app/api/reviews/route.ts` - Review CRUD operations (GET, POST)
- `/app/api/reviews/[id]/route.ts` - Single review operations (PATCH, DELETE)
- `/app/api/public-reviews/route.ts` - Public review submissions

### Utilities
- `/lib/supabase/client.ts` - Browser Supabase client
- `/lib/supabase/server.ts` - Server Supabase client
- `/lib/shopify-auth.ts` - OAuth and JWT utilities
- `/types/review.ts` - TypeScript interfaces

### Security
- `/middleware.ts` - Auth middleware protecting /admin routes

## Authentication & Authorization

### Session Flow
```
JWT Token (stored in HTTP-only cookie)
├─ shop: "store.myshopify.com"
├─ accessToken: "<shopify-oauth-token>"
└─ expiresIn: "24h"
```

### RLS Policies
```sql
-- For each shop's data isolation:
WHERE shop_id = current_setting('app.shop_id')

-- Set when processing authenticated requests:
SELECT set_app_shop_id('store.myshopify.com')
```

## Security Considerations

1. **Authentication**
   - OAuth 2.0 with Shopify
   - JWT sessions with 24-hour expiration
   - HTTP-only, Secure cookies in production

2. **Database**
   - Row-Level Security (RLS) for data isolation
   - Each shop can only access its own reviews
   - Parameterized queries prevent SQL injection

3. **API Protection**
   - Session validation on all protected endpoints
   - HMAC verification for Shopify requests
   - CORS headers configured

4. **Deployment**
   - Environment variables for sensitive data
   - HTTPS only in production
   - Secure redirect URIs

## Performance Optimization

- **Indexes**: Created on shop_id, product_id, created_at for fast queries
- **Pagination**: Can be added to GET /api/reviews for large datasets
- **Caching**: Session tokens cached in cookies
- **Database**: PostgreSQL with optimized RLS policies

## Scalability

- **Multi-tenant**: Supports unlimited shops with data isolation
- **Review Storage**: PostgreSQL handles millions of reviews
- **Concurrent Users**: Each shop has independent sessions
- **API Rate Limiting**: Can be added via Middleware or Upstash

## Error Handling

- **Auth Errors**: 401 (Unauthorized), 403 (Forbidden)
- **Validation Errors**: 400 (Bad Request)
- **Database Errors**: 500 (Internal Server Error)
- **User Feedback**: Toast notifications in UI

## Future Enhancements

- Email notifications for new reviews
- Review analytics dashboard
- Bulk review actions
- Review filtering/search
- Integration with Shopify moderation API
- Review reminder emails to customers
- AI-powered review sentiment analysis
