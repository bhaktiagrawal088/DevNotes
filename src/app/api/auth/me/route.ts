import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/auth';

export async function GET() {
  const session = AuthService.getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, user: session });
}
