import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';
import { calculateSupplierAmount, calculateHouseholdAmount } from '../../../lib/billing';

export async function GET(req: Request) {
  // fetch bills by owner or user (query params)
  try {
    const url = new URL(req.url);
    const userEmail = url.searchParams.get('email');
    if (!userEmail) return NextResponse.json({ error: 'email query required' }, { status: 400 });
    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) return NextResponse.json({ error: 'user not found' }, { status: 404 });

    if (user.role === 'OWNER' || user.role === 'SUPER_ADMIN') {
      const bills = await prisma.bill.findMany();
      return NextResponse.json(bills);
    }

    const bills = await prisma.bill.findMany({ where: { userId: user.id } });
    return NextResponse.json(bills);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  // generate a bill for a user (owner action)
  try {
    const body = await req.json();
    // body: { ownerEmail, userId, periodStart, periodEnd, billingCycle }
    const owner = await prisma.user.findUnique({ where: { email: body.ownerEmail } });
    if (!owner || (owner.role !== 'OWNER' && owner.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'only owner can generate bills' }, { status: 403 });
    }

    // Gather milk entries in period for that user
    const entries = await prisma.milkEntry.findMany({ where: { ownerId: owner.id, AND: [ { date: { gte: new Date(body.periodStart) } }, { date: { lte: new Date(body.periodEnd) } }, { OR: [{ supplierId: body.userId }, { customerId: body.userId }] } ] } });

    // sum amounts; if amounts aren't present, attempt simple calculation using owner's pricing
    let total = 0;
    const pricing = await prisma.pricing.findUnique({ where: { ownerId: owner.id } });

    for (const e of entries) {
      if (e.amount) {
        total += Number((e.amount as any));
      } else if (e.supplierId) {
        if (pricing) {
          total += calculateSupplierAmount(Number(e.liters), e.fat, pricing.fatRateMultiplier || 0, Number(pricing.basePricePerLiter || 0));
        }
      } else if (e.customerId) {
        if (pricing && pricing.basePricePerLiter) {
          total += calculateHouseholdAmount(Number(e.liters), Number(pricing.basePricePerLiter));
        }
      }
    }

    const bill = await prisma.bill.create({ data: {
      userId: body.userId,
      ownerId: owner.id,
      periodStart: new Date(body.periodStart),
      periodEnd: new Date(body.periodEnd),
      totalAmount: total,
      billingCycle: body.billingCycle || 'MONTHLY'
    }});

    return NextResponse.json(bill, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
