import { NextResponse } from 'next/server';
import { DevNotesDB } from '@/lib/db';

export async function GET() {
  try {
    const topics = await DevNotesDB.getTopics();
    return NextResponse.json(topics);
  } catch (error: any) {
    console.error('Error fetching topics:', error);
    return NextResponse.json({ error: error?.message || 'Failed to fetch topics' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newTopic = await DevNotesDB.createTopic(body);
    return NextResponse.json(newTopic, { status: 201 });
  } catch (error: any) {
    console.error('Error creating topic in POST /api/topics:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to create topic' },
      { status: 500 }
    );
  }
}

