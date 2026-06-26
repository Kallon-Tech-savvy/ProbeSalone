import { NextResponse } from 'next/server';
import { resend } from '@/lib/resend';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // In a real scenario, you'd add the user to a Resend Audience or a database
    // For now, we'll send a welcome email if the API key was provided
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 'your-resend-api-key') {
      await resend.emails.send({
        from: 'Probe Salone <noreply@probesalone.com>',
        to: email,
        subject: 'Welcome to The Probe List',
        html: `
          <h1>Welcome to the Future!</h1>
          <p>Thank you for joining Probe Salone's newsletter. You'll now receive updates on:</p>
          <ul>
            <li>Youth leadership profiles</li>
            <li>Nomination calls</li>
            <li>Innovation challenges</li>
            <li>Exclusive resources</li>
          </ul>
          <p>Stay inspired,</p>
          <p>The Probe Salone Team</p>
        `,
      });
    } else {
      console.log('Skipping welcome email: RESEND_API_KEY not configured');
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Newsletter error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
