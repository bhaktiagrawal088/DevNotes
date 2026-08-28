import { NextResponse } from 'next/server';
import { DevNotesDB } from '@/lib/db';

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const deleted = await DevNotesDB.deleteTopic(params.id);
    if (!deleted) {
      return NextResponse.json({ error: 'Topic not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Topic deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting topic:', error);
    return NextResponse.json({ error: error?.message || 'Failed to delete topic' }, { status: 500 });
  }
}
