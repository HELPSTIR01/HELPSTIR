import { NextResponse } from 'next/server';
import getDb from '@/utils/mongo';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDb();
    const res = await db.collection('users').insertOne(body);
    return NextResponse.json({ insertedId: res.insertedId }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
