Dairy Management System — scaffolding

What I added:
- `prisma/schema.prisma` — DB schema for users, pricing, milk entries, bills, payments
- `lib/prisma.ts` — Prisma client singleton
- `lib/auth.ts` — simple auth placeholders (replace with real auth)
- `lib/billing.ts` — billing calculation helpers
- API routes under `app/api/` for milk, bills, payments
- dashboards under `app/dashboard/` for `owner`, `supplier`, and `customer`
- `.env.example` with `DATABASE_URL` placeholder

Next steps:
1. Install dependencies:

```bash
npm install prisma @prisma/client
# optionally next-auth or your auth provider
```

2. Set `DATABASE_URL` in `.env` and run Prisma migrate:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

3. Wire authentication (NextAuth/Clerk) and replace `lib/auth.ts` helpers.
4. Implement UI components and protect routes with server-side auth.

If you want, I can:
- run `npx prisma migrate` and wire a sample owner/user seed script
- add NextAuth scaffolding and example env vars
- create Owner UI forms for pricing and milk entry

Tell me which next step to take.