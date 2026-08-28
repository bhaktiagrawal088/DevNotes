import { NextResponse } from 'next/server';
import { DevNotesDB } from '@/lib/db';

export async function POST() {
  try {
    await DevNotesDB.resetToSeedData();
    return NextResponse.json({ success: true, message: 'Database reset to initial production seeds' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to reset seed data' }, { status: 500 });
  }
}
