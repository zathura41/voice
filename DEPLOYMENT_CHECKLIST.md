# Deployment Checklist

Follow this checklist to deploy your Shopify Reviews Manager app to production.

## Pre-Deployment Setup

### 1. Shopify Partner Setup
- [ ] Create Shopify Partner account at https://partners.shopify.com
- [ ] Create a new app in Partner Dashboard
- [ ] Select "Create app manually"
- [ ] Copy API Key (Client ID)
- [ ] Copy API Secret (Client Secret)
- [ ] Note your App Handle
- [ ] Create a development store for testing

### 2. Supabase Setup
- [ ] Create Supabase project at https://supabase.com
- [ ] Wait for database to be created
- [ ] Go to SQL Editor
- [ ] Run the migration to create tables (already prepared in code)
- [ ] Copy Project URL
- [ ] Copy anon public key
- [ ] Verify tables created: reviews, shop_tokens, public_reviews
- [ ] Verify RLS policies are enabled

### 3. GitHub Repository
- [ ] Create new repository on GitHub
- [ ] Clone this project
- [ ] Update README with your info
- [ ] Create .gitignore (for node_modules, .env.local, etc.)
- [ ] Commit initial code
- [ ] Push to main branch

## Vercel Deployment

### 4. Connect to Vercel
- [ ] Go to vercel.com and sign in
- [ ] Click "Add New..." > "Project"
- [ ] Import GitHub repository
- [ ] Select your Shopify app repo
- [ ] Click "Import"

### 5. Environment Variables in Vercel
In your Vercel project settings, go to "Settings" > "Environment Variables":

Add the following variables:

```
NEXT_PUBLIC_SHOPIFY_API_KEY = <your_client_id>
SHOPIFY_API_SECRET = <your_client_secret>
SHOPIFY_APP_HANDLE = <your_app_handle>

NEXT_PUBLIC_SUPABASE_URL = <your_supabase_url>
NEXT_PUBLIC_SUPABASE_ANON_KEY = <your_supabase_anon_key>
```

- [ ] Set all variables
- [ ] Save changes

### 6. Deploy
- [ ] Click "Deploy" button
- [ ] Wait for build to complete (~5 minutes)
- [ ] View deployment URL (e.g., https://reviews-manager.vercel.app)
- [ ] Test landing page loads correctly

## Shopify Configuration

### 7. Configure Redirect URI
In Shopify Partner Dashboard:
- [ ] Go to your app
- [ ] Go to "Configuration" tab
- [ ] Find "Redirect URIs" section
- [ ] Add: `https://your-vercel-app.vercel.app/api/auth/callback`
- [ ] Replace with actual Vercel URL
- [ ] Save configuration

### 8. API Scopes
In Shopify Partner Dashboard, under Admin API access scopes:
- [ ] Enable: `read_products`
- [ ] Enable: `read_orders`
- [ ] Enable: `write_products`
- [ ] Save

## Testing in Production

### 9. Test Authentication Flow
- [ ] Visit https://your-vercel-app.vercel.app
- [ ] Click "Install App"
- [ ] Enter development store URL
- [ ] Click "Install App"
- [ ] You should be redirected to Shopify OAuth
- [ ] Authorize the app
- [ ] You should be redirected to admin dashboard

### 10. Test Admin Dashboard
- [ ] Verify admin dashboard loads
- [ ] Verify you can see any existing reviews
- [ ] Click on a review to see details
- [ ] Test filtering by status
- [ ] Test changing review status
- [ ] Test enabling/disabling a review
- [ ] Test deleting a review (confirm on delete)

### 11. Test Public Review Form
Add the review form to a test product:

```tsx
import { PublicReviewForm } from '@/components/public-review-form'

// In your product page:
<PublicReviewForm
  shopId="your-store.myshopify.com"
  productId="123456789"
  productTitle="Product Name"
/>
```

Then:
- [ ] Submit a test review
- [ ] Verify it appears in admin dashboard with "pending" status
- [ ] Approve and enable it
- [ ] Test it appears in public reviews

### 12. Test Error Handling
- [ ] Try accessing /admin without authentication (should redirect)
- [ ] Try submitting incomplete review form
- [ ] Test with invalid store URL
- [ ] Verify error messages display correctly

## Production Checklist

### 13. Security Review
- [ ] All environment variables are set
- [ ] No secrets in code or git history
- [ ] HTTPS is enforced on production
- [ ] Cookies are HTTP-only and Secure
- [ ] RLS policies are enabled in Supabase
- [ ] Session token expiration is 24 hours

### 14. Performance Optimization
- [ ] Build completes without warnings
- [ ] Page load time is acceptable
- [ ] Database queries are indexed
- [ ] No console errors in browser dev tools
- [ ] Images are optimized (if applicable)

### 15. Monitoring Setup (Optional)
- [ ] Set up Vercel Analytics
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure Supabase monitoring
- [ ] Set up alerting for deployment failures

## Post-Deployment

### 16. Documentation
- [ ] Update README with deployment URL
- [ ] Create user documentation for merchants
- [ ] Document API for any custom integrations
- [ ] Set up support email/channel

### 17. Backup & Disaster Recovery
- [ ] Enable Supabase automated backups
- [ ] Test backup restoration procedure
- [ ] Document recovery steps
- [ ] Set up redundancy if needed

### 18. Installation Instructions
Provide merchants with:
- [ ] Installation URL (your app URL)
- [ ] Steps to install the app
- [ ] How to use the admin dashboard
- [ ] FAQ and troubleshooting guide
- [ ] Support contact information

## Monitoring & Maintenance

### 19. Post-Launch Monitoring (First Week)
- [ ] Check Vercel deployment logs daily
- [ ] Monitor Supabase dashboard
- [ ] Watch for error spikes
- [ ] Gather user feedback
- [ ] Fix critical issues immediately

### 20. Ongoing Maintenance
- [ ] Review logs weekly
- [ ] Update dependencies monthly
- [ ] Monitor security advisories
- [ ] Optimize slow queries
- [ ] Plan feature enhancements

## Scaling Checklist

### 21. As App Grows
- [ ] Monitor database query performance
- [ ] Consider adding query caching
- [ ] Implement pagination for large review lists
- [ ] Add rate limiting to API endpoints
- [ ] Consider CDN for static assets
- [ ] Plan for multi-region deployment if needed

## Rollback Plan

If something goes wrong:
- [ ] Revert Vercel deployment to previous version
- [ ] Restore Supabase database from backup
- [ ] Verify all systems back online
- [ ] Communicate with users
- [ ] Root cause analysis

## Troubleshooting Common Issues

### "Invalid API Key" Error
- [ ] Verify API Key in environment variables
- [ ] Check Key isn't expired
- [ ] Confirm Key is for correct app

### "Callback URL mismatch"
- [ ] Verify redirect URI matches exactly in Shopify
- [ ] No trailing slashes
- [ ] Must match production URL

### "Database connection failed"
- [ ] Check Supabase URL
- [ ] Check anon key
- [ ] Verify database is running
- [ ] Check network connectivity

### "OAuth token invalid"
- [ ] Verify OAuth scope includes required permissions
- [ ] Check token hasn't expired
- [ ] Re-authorize app

### "Reviews not loading"
- [ ] Check Supabase RLS policies
- [ ] Verify shop_id is being set correctly
- [ ] Check browser console for errors
- [ ] Verify API response in Network tab

## Sign-Off

- [ ] App is deployed to production
- [ ] All tests pass
- [ ] Security checklist complete
- [ ] Documentation complete
- [ ] Team is trained
- [ ] Ready for merchant users

---

**Deployment Date**: ___________
**Deployed By**: ___________
**Version**: ___________
**Notes**: 

