import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    // This is a placeholder for actual authentication logic (e.g., Supabase/Firebase)
    // For now, we simulate a successful login
    if (!email || !password) {
      return NextResponse.json({ error: 'Missing email or password' }, { status: 400 });
    }

    // Simulate user retrieval
    const user = {
      id: 'mock-user-id',
      email,
      username: email.split('@')[0],
      credibilityScore: 100,
    };

    return NextResponse.json({ user, token: 'mock-jwt-token' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
