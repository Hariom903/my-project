import { NextRequest, NextResponse } from 'next/server';
import prisma from './prisma';

// Placeholder helpers — integrate with your auth (NextAuth, Clerk, etc.)
export async function getUserFromRequest(req: NextRequest) {
  // TODO: replace with real auth lookup
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return null;
  const email = authHeader.replace('Bearer ', '');
  const user = await prisma.user.findUnique({ where: { email } });
  return user;
}

export function requireRole(user: any, roles: string[]) {
  if (!user) return false;
  return roles.includes(user.role);
}
