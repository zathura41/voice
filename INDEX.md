# Shopify Reviews Manager - Documentation Index

Welcome! This document helps you navigate the Shopify Reviews Manager app documentation.

## Quick Start

1. **First time here?** → Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
2. **Ready to deploy?** → Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
3. **Need setup help?** → Check [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md)
4. **Want architecture details?** → See [ARCHITECTURE.md](ARCHITECTURE.md)

## Documentation Files

### Core Documentation

#### [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
Complete overview of what was built. Covers:
- Feature list with ✅ checkmarks
- Technology stack
- Database schema
- API endpoints
- User flows
- Deployment instructions

**Read this first to understand the project.**

#### [README.md](README.md)
General project information and quick reference. Includes:
- Feature overview
- Tech stack
- Database schema
- API endpoints
- Setup instructions
- Project structure
- Development commands

**Start here for quick reference.**

#### [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md)
Step-by-step Shopify configuration guide. Covers:
- Creating a Shopify app
- Getting API credentials
- Configuring redirect URIs
- Setting environment variables
- Installing the app on your store
- Managing reviews
- Troubleshooting common issues
- API documentation
- Security details

**Follow this to configure Shopify properly.**

#### [ARCHITECTURE.md](ARCHITECTURE.md)
Technical deep-dive into the system design. Includes:
- System architecture diagram
- Data flow diagrams
- Database schema details
- Key files and their purposes
- Authentication flow
- RLS policies
- Security considerations
- Performance optimization
- Scalability notes

**Read this to understand how everything works together.**

#### [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
Production deployment checklist. Covers:
- Pre-deployment setup
- Vercel configuration
- Shopify configuration
- Testing procedures
- Security review
- Performance optimization
- Monitoring setup
- Post-deployment steps
- Troubleshooting guide

**Follow this step-by-step to deploy to production.**

## Directory Structure

### Application Code

```
app/
├── api/
│   ├── auth/callback/          # OAuth callback handler
│   ├── reviews/                # Review CRUD endpoints
│   └── public-reviews/         # Public form submissions
├── admin/                       # Review management dashboard
├── auth/login/                 # Shopify OAuth login page
├── page.tsx                    # Landing page
└── layout.tsx                  # Root layout

components/
├── reviews-table.tsx           # Reviews DataTable component
└── public-review-form.tsx      # Public review submission form

lib/
├── supabase/
│   ├── client.ts              # Browser Supabase client
│   └── server.ts              # Server Supabase client
└── shopify-auth.ts            # OAuth & JWT utilities

types/
└── review.ts                  # TypeScript interfaces

middleware.ts                  # Auth protection
```

### Documentation

```
README.md                      # Quick start guide
PROJECT_SUMMARY.md            # Project overview
ARCHITECTURE.md               # Technical design
SHOPIFY_APP_SETUP.md         # Shopify configuration
DEPLOYMENT_CHECKLIST.md      # Deployment guide
INDEX.md                      # This file
```

## Feature Overview

### For Merchants
- ✅ View all customer reviews in admin dashboard
- ✅ Filter reviews by status (pending/approved/rejected)
- ✅ Approve or reject reviews
- ✅ Enable/disable review visibility
- ✅ Delete reviews permanently
- ✅ View review details and full text
- ✅ See review statistics (total, pending, approved, rejected)

### For Customers
- ✅ Submit reviews via public form
- ✅ Rate products 1-5 stars
- ✅ Write review title and detailed feedback
- ✅ Provide name and email
- ✅ Get confirmation message on submission

### For Developers
- ✅ Shopify OAuth integration
- ✅ JWT session management
- ✅ Supabase PostgreSQL database
- ✅ Row-Level Security (RLS) for data isolation
- ✅ TypeScript for type safety
- ✅ Clean, documented code
- ✅ Production-ready architecture

## Technology Stack at a Glance

| Component | Technology |
|-----------|-----------|
| Frontend | Next.js 16 + React 19 + TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase PostgreSQL |
| Auth | Shopify OAuth + JWT |
| Hosting | Vercel |
| Package Manager | pnpm |

## Getting Started Paths

### Path 1: I want to understand the project
1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 5 min
2. Look at [ARCHITECTURE.md](ARCHITECTURE.md) - 10 min
3. Explore the code in `/app` and `/components` - 10 min

**Total time: ~25 minutes**

### Path 2: I want to deploy it
1. Read [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md) - 15 min
2. Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - 30 min
3. Test all features - 20 min

**Total time: ~65 minutes**

### Path 3: I want to modify/extend it
1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 5 min
2. Read [ARCHITECTURE.md](ARCHITECTURE.md) - 10 min
3. Review [README.md](README.md) for structure - 5 min
4. Look at relevant code files - 15 min
5. Make your changes - varies

**Total time: 35+ minutes**

### Path 4: I want to understand the database
1. Check schema section in [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 5 min
2. Read database section in [ARCHITECTURE.md](ARCHITECTURE.md) - 10 min
3. Look at `/app/api` for query examples - 10 min
4. Test queries in Supabase SQL editor - 10 min

**Total time: ~35 minutes**

## Key Files to Know

### Most Important
- `app/admin/page.tsx` - Main review management dashboard
- `app/api/reviews/route.ts` - Review fetch and create logic
- `app/api/auth/callback/route.ts` - OAuth handling
- `lib/shopify-auth.ts` - Authentication utilities

### Important for Setup
- `.env.local` - Environment variables (create this)
- `app/layout.tsx` - Root layout with metadata
- `middleware.ts` - Route protection

### Important for Understanding
- `components/reviews-table.tsx` - UI component for reviews
- `lib/supabase/server.ts` - Database client
- `types/review.ts` - Data types

## Common Tasks

### "How do I...?"

**...install the app?**
→ See [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md), Step 6

**...deploy to production?**
→ Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

**...understand the database?**
→ Read [ARCHITECTURE.md](ARCHITECTURE.md) > Database Schema

**...add a new feature?**
→ Check existing patterns in `app/api/` and `components/`

**...debug authentication?**
→ See [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md) > Troubleshooting

**...check API endpoints?**
→ See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) > API Endpoints

**...understand the data flow?**
→ Read [ARCHITECTURE.md](ARCHITECTURE.md) > Data Flow

**...change the styling?**
→ Edit Tailwind classes in `/components` and `/app`

**...add email notifications?**
→ Create new route in `/app/api` and integrate email service

**...scale to production?**
→ Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) > Scaling

## Environment Variables Needed

```
NEXT_PUBLIC_SHOPIFY_API_KEY=<from Shopify Partner Dashboard>
SHOPIFY_API_SECRET=<from Shopify Partner Dashboard>
SHOPIFY_APP_HANDLE=<your app name>

NEXT_PUBLIC_SUPABASE_URL=<from Supabase project settings>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<from Supabase project settings>
```

Get values:
- Shopify credentials: [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md) > Step 2
- Supabase credentials: [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md) > Step 4

## Support Resources

| Question | Resource |
|----------|----------|
| How do I start? | [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) |
| How do I deploy? | [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) |
| How does it work? | [ARCHITECTURE.md](ARCHITECTURE.md) |
| How do I set up Shopify? | [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md) |
| How do I use it? | [README.md](README.md) |
| What's in this repo? | [INDEX.md](INDEX.md) (this file) |

## Development Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting (if configured)
pnpm lint
```

## API Quick Reference

### Admin Endpoints (requires auth)
```
GET  /api/reviews                    # Get all reviews
POST /api/reviews                    # Create review
PATCH /api/reviews/:id               # Update review
DELETE /api/reviews/:id              # Delete review
```

### Public Endpoints (no auth needed)
```
GET  /api/public-reviews?shop_id=X&product_id=Y
POST /api/public-reviews
```

### Auth Endpoints
```
POST /api/auth/callback              # OAuth callback
```

## Architecture at a Glance

```
Browser
  ↓
Next.js Frontend (React Components)
  ↓
Next.js API Routes
  ↓
Supabase PostgreSQL Database
  ↓
With Row-Level Security (RLS)
```

## Security Features

- ✅ Shopify OAuth 2.0
- ✅ JWT sessions (24h expiration)
- ✅ HTTP-only cookies
- ✅ Row-Level Security (RLS)
- ✅ Shop data isolation
- ✅ Parameterized queries
- ✅ Environment variable protection

## Next Steps

**New to the project?**
→ Start with [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

**Ready to deploy?**
→ Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

**Need detailed setup?**
→ Check [SHOPIFY_APP_SETUP.md](SHOPIFY_APP_SETUP.md)

**Want to understand everything?**
→ Read [ARCHITECTURE.md](ARCHITECTURE.md)

---

**Last Updated**: May 2026
**Version**: 1.0.0
**Status**: Production Ready ✅
