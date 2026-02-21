import { NextRequest, NextResponse } from 'next/server';

const WEEK_IN_MS = 7 * 24 * 60 * 60 * 1000;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, projectData } = body;

    // Check last submission time (mock check)
    const lastSubmission = new Date(); // Simulate fetch from DB
    lastSubmission.setDate(lastSubmission.getDate() - 8); // Simulate > 7 days ago

    const timeSinceLastPost = Date.now() - lastSubmission.getTime();

    if (timeSinceLastPost < WEEK_IN_MS) {
      const timeLeft = Math.ceil((WEEK_IN_MS - timeSinceLastPost) / (1000 * 60 * 60));
      return NextResponse.json({ error: `Cooldown active. Time remaining: ${timeLeft} hours` }, { status: 403 });
    }

    // Process submission logic here

    return NextResponse.json({ success: true, message: 'Project submitted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
