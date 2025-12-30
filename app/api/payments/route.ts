import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function PATCH(req: Request) {
  // mark a bill as paid — only owner can do this
  try {
    const body = await req.json();
    // body: { ownerEmail, billId, method, amount }
    const owner = await prisma.user.findUnique({ where: { email: body.ownerEmail } });
    if (!owner || (owner.role !== 'OWNER' && owner.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'only owner can mark payments' }, { status: 403 });
    }

    const bill = await prisma.bill.findUnique({ where: { id: body.billId } });
    if (!bill) return NextResponse.json({ error: 'bill not found' }, { status: 404 });

    const payment = await prisma.payment.create({ data: {
      billId: bill.id,
      amount: body.amount,
      method: body.method,
      paidById: owner.id,
    }});

    await prisma.bill.update({ where: { id: bill.id }, data: { status: 'PAID' } });

    return NextResponse.json(payment);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
