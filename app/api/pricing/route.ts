import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const ownerEmail = url.searchParams.get('ownerEmail');
    if (!ownerEmail) return NextResponse.json({ error: 'ownerEmail query required' }, { status: 400 });

    const owner = await prisma.user.findUnique({ where: { email: ownerEmail } });
    if (!owner) return NextResponse.json({ error: 'owner not found' }, { status: 404 });

    const pricing = await prisma.pricing.findUnique({ where: { ownerId: owner.id } });
    return NextResponse.json(pricing || { fatRateMultiplier: 0, basePricePerLiter: 0 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { ownerEmail, fatRateMultiplier, basePricePerLiter } = body;

    const owner = await prisma.user.findUnique({ where: { email: ownerEmail } });
    if (!owner || (owner.role !== 'OWNER' && owner.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'only owner can set pricing' }, { status: 403 });
    }

    const pricing = await prisma.pricing.upsert({
      where: { ownerId: owner.id },
      update: { fatRateMultiplier, basePricePerLiter },
      create: { ownerId: owner.id, fatRateMultiplier, basePricePerLiter },
    });

    return NextResponse.json(pricing, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
