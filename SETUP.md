# Dairy Management System - Setup & Development Guide

## Overview
A complete, owner-centric dairy management system built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, **Redux**, **NextAuth**, **Prisma**, and **PostgreSQL**.

### Features
- ✅ **Role-Based Access**: Super Admin, Owner, Supplier, Customer
- ✅ **FAT-Based Pricing**: Auto-calculate payments based on milk FAT percentage
- ✅ **Milk Entry Management**: Owner records all milk entries
- ✅ **Automatic Billing**: Daily, weekly, monthly billing cycles
- ✅ **Payment Tracking**: Only owner can record payments
- ✅ **Read-Only Dashboards**: Suppliers & customers view their own data
- ✅ **State Management**: Redux for dairy operations
- ✅ **Authentication**: NextAuth with credentials provider
- ✅ **Modern UI**: Tailwind CSS with responsive design

---

## Installation & Setup

### 1. Clone and Install Dependencies
```bash
cd d:\My-Project\my-project
npm install
```

### 2. Set Up Environment
```bash
# Copy .env.example to .env and update
cp .env.example .env
```

Update `.env` with your values:
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/dairy_db?schema=public"
NEXTAUTH_SECRET="your-super-secret-key-at-least-32-characters"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Set Up PostgreSQL Database
```bash
# Create a new PostgreSQL database
createdb dairy_db
```

### 4. Run Prisma Migrations
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed demo data
npx prisma db seed
```

### 5. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Credentials

### Owner (Full Access)
- Email: `owner@dairy.com`
- Password: `password`

### Supplier (Read-Only)
- Email: `supplier@dairy.com`
- Password: `password`

### Customer (Read-Only)
- Email: `customer@dairy.com`
- Password: `password`

> ⚠️ Before first login, run the seed script or create users in your database.

---

## Project Structure

```
app/
├── auth/
│   ├── signin/page.tsx          # Login page
│   └── signup/page.tsx          # Registration page
├── api/
│   ├── auth/[...nextauth]/      # NextAuth API route
│   ├── users/route.ts           # User CRUD
│   ├── milk/route.ts            # Milk entries
│   ├── bills/route.ts           # Bill generation
│   ├── payments/route.ts        # Payment recording
│   └── pricing/route.ts         # Pricing management
├── dashboard/
│   ├── layout.tsx               # Dashboard layout with sidebar
│   ├── page.tsx                 # Home dashboard
│   ├── owner/page.tsx           # Owner dashboard (pricing, milk, bills, payments)
│   ├── supplier/page.tsx        # Supplier dashboard (read-only)
│   └── customer/page.tsx        # Customer dashboard (read-only)
├── components/
│   └── DashboardNavbar.tsx      # Top navbar with user info & logout
├── layout.tsx                   # Root layout with providers
├── providers.tsx                # Redux provider
└── page.tsx                     # Home page

lib/
├── prisma.ts                    # Prisma client singleton
├── auth-config.ts              # NextAuth configuration
├── auth.ts                      # Auth helpers (placeholder)
├── billing.ts                   # FAT calculation helpers
└── redux/
    ├── store.ts                 # Redux store
    └── slices/
        ├── authSlice.ts         # Auth reducer
        └── dairySlice.ts        # Dairy operations reducer

prisma/
└── schema.prisma                # Database schema

```

---

## Database Schema Overview

### Users
- `id`, `name`, `email`, `password`, `role` (SUPER_ADMIN, OWNER, SUPPLIER, CUSTOMER)

### Pricing
- `id`, `ownerId`, `fatRateMultiplier`, `basePricePerLiter`

### MilkEntry
- `id`, `ownerId`, `supplierId`, `customerId`, `date`, `liters`, `fat`, `amount`

### Bill
- `id`, `userId`, `ownerId`, `periodStart`, `periodEnd`, `totalAmount`, `billingCycle`, `status`

### Payment
- `id`, `billId`, `amount`, `method` (CASH, UPI, CARD), `paidById`, `paidAt`

---

## Key Features Explained

### 1. Role-Based Access Control
- **Owner**: Full dashboard with all operations
- **Supplier**: Read-only milk records & bills
- **Customer**: Read-only bills & payments
- **Super Admin**: System-wide access (future)

### 2. FAT-Based Pricing Calculation
```typescript
// Example: 50L milk @ 4.2% FAT, ₹0.5 per FAT%, ₹30 base/L
pricePerLiter = 30 + (4.2 * 0.5) = 32.1
totalAmount = 50 * 32.1 = ₹1,605
```

### 3. Automatic Billing
- Owner generates bills for period
- System sums milk entries for user
- Applies correct pricing formula

### 4. Payment Recording (Owner Only)
- Owner marks bills as PAID
- Records payment method & amount
- Updates bill status

---

## State Management (Redux)

### Auth Slice
```typescript
{
  user: { id, email, role },
  isLoading: boolean,
  isAuthenticated: boolean,
  error: string | null
}
```

### Dairy Slice
```typescript
{
  entries: MilkEntry[],
  isLoading: boolean,
  error: string | null
}
```

---

## Authentication Flow

1. **Sign In** → NextAuth validates credentials
2. **JWT Token** → Session created with user role
3. **Protected Routes** → Middleware redirects unauthenticated users
4. **Sign Out** → Clear session and redirect to login

---

## API Endpoints

### Users
- `POST /api/users` — Create user
- `GET /api/users?role=SUPPLIER` — List users by role

### Milk
- `GET /api/milk?email=owner@dairy.com` — Fetch milk entries
- `POST /api/milk` — Create entry (owner only)

### Bills
- `GET /api/bills?email=user@dairy.com` — Fetch bills
- `POST /api/bills` — Generate bill (owner only)

### Payments
- `PATCH /api/payments` — Mark payment (owner only)

### Pricing
- `GET /api/pricing?ownerEmail=owner@dairy.com` — Fetch pricing
- `POST /api/pricing` — Update pricing (owner only)

---

## Styling with Tailwind CSS

- **Responsive Grid**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- **Colors**: Blue (`bg-blue-600`), Green (`bg-green-600`), Purple, Yellow
- **Spacing**: Consistent with Tailwind scale
- **Shadows**: `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`
- **Transitions**: Smooth hover effects & state changes

---

## Development Tips

### Add a New Feature
1. Create API route in `app/api/`
2. Add Redux slice if needed in `lib/redux/slices/`
3. Create UI component in `app/dashboard/` or `app/components/`
4. Wire Redux dispatch in component

### Modify Database Schema
1. Update `prisma/schema.prisma`
2. Run: `npx prisma migrate dev --name description`
3. Push changes: `npx prisma db push`

### Add New Role
1. Update `Role` enum in `prisma/schema.prisma`
2. Add role check in middleware/API routes
3. Create dashboard page for new role

---

## Troubleshooting

### "user not found" on login
- Create user via sign-up page or database seed
- Check email matches exactly

### "DATABASE_URL not set"
- Ensure `.env` file exists with correct DATABASE_URL
- Restart dev server after adding .env

### Prisma errors
```bash
# Clear Prisma cache
rm -rf node_modules/.prisma
npx prisma generate
```

### NextAuth not working
- Check NEXTAUTH_SECRET is set (min 32 chars)
- Verify NEXTAUTH_URL matches your domain
- Clear browser cookies

---

## Production Deployment

### Railway / Vercel / Netlify
1. Push code to GitHub
2. Connect Git repo to hosting platform
3. Set environment variables in dashboard
4. Deploy!

### Self-Hosted
```bash
npm run build
npm run start
```

Set environment variables on server before running.

---

## Future Enhancements

- [ ] Email notifications for bills
- [ ] SMS payments reminder
- [ ] Analytics dashboard with charts
- [ ] Bulk bill generation
- [ ] Payment confirmations
- [ ] Audit logs
- [ ] Multi-language support
- [ ] Mobile app (React Native)

---

## Support & Contributing

For issues or feature requests, please create an issue or PR.

---

**Built with ❤️ for dairy farmers**
