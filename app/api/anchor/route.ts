import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log('[VALORAIPLUS-API] Received anchor payload:', data);
    return NextResponse.json({ status: 'success', received: true });
  } catch (error) {
    console.error('[VALORAIPLUS-API] Error processing anchor payload:', error);
    return NextResponse.json({ status: 'error', message: 'Invalid payload' }, { status: 400 });
  }
}
