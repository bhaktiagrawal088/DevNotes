import { NextResponse } from 'next/server';
import { DevNotesDB } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const topicSlug = searchParams.get('topic') || undefined;
    const status = (searchParams.get('status') as 'published' | 'draft' | 'all') || 'published';
    const search = searchParams.get('search') || undefined;

    const notes = await DevNotesDB.getNotes({ topicSlug, status, search });
    return NextResponse.json(notes);
  } catch (error: any) {
    console.error('Error fetching notes:', error);
    return NextResponse.json({ error: error?.message || 'Failed to fetch notes' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newNote = await DevNotesDB.createNote(body);
    return NextResponse.json(newNote, { status: 201 });
  } catch (error: any) {
    console.error('Error creating note in POST /api/notes:', error);
    return NextResponse.json({ error: error?.message || 'Failed to create note' }, { status: 500 });
  }
}

