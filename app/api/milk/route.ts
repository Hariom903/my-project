import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';
import { getUserFromRequest, requireRole } from '../../../lib/auth';

export async function GET(req: Request) {
  // list milk entries for the authenticated user (supplier/customer) or all for owner
  try {
    // TODO: wire real auth
    const url = new URL(req.url);
    const userEmail = url.searchParams.get('email');
    if (!userEmail) return NextResponse.json({ error: 'email query required' }, { status: 400 });

    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) return NextResponse.json({ error: 'user not found' }, { status: 404 });

    if (user.role === 'OWNER' || user.role === 'SUPER_ADMIN') {
      const entries = await prisma.milkEntry.findMany();
      return NextResponse.json(entries);
    }

    // supplier or customer: filter by their id
    const entries = await prisma.milkEntry.findMany({ where: { OR: [{ supplierId: user.id }, { customerId: user.id }] } });
    return NextResponse.json(entries);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  // Only owner should create milk entries via API in production — suppliers/customers are view-only.
  try {
    const body = await req.json();
    // body: { ownerEmail, supplierId?, customerId?, date, liters, fat }
    const owner = await prisma.user.findUnique({ where: { email: body.ownerEmail } });
    if (!owner || (owner.role !== 'OWNER' && owner.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'only owner can create milk entries' }, { status: 403 });
    }

    const entry = await prisma.milkEntry.create({ data: {
      ownerId: owner.id,
      supplierId: body.supplierId || null,
      customerId: body.customerId || null,
      date: new Date(body.date),
      liters: body.liters,
      fat: body.fat,
      amount: body.amount || null,
    }});

    return NextResponse.json(entry, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
