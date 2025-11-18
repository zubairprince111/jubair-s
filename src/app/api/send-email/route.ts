
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

const resendApiKey = process.env.RESEND_API_KEY;
// Set your email address directly here
const yourEmail = "jubairprince.cse@gmail.com";

const emailSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  projectType: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  if (!resendApiKey) {
    console.error('Missing environment variable: RESEND_API_KEY');
    return NextResponse.json(
      { message: 'Server configuration error. API key is missing.' },
      { status: 500 }
    );
  }
  
  const resend = new Resend(resendApiKey);

  try {
    const body = await request.json();
    const parsed = emailSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ message: 'Invalid form data' }, { status: 400 });
    }

    const { name, email, projectType, message } = parsed.data;

    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact Form <onboarding@resend.dev>', // This must be a verified domain on Resend. 'onboarding@resend.dev' is for testing.
      to: [yourEmail],
      subject: `New Portfolio Message from ${name}`,
      reply_to: email,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6;">
          <h2>New Message via Portfolio Contact Form</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${projectType ? `<p><strong>Project Type:</strong> ${projectType}</p>` : ''}
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <h3>Message:</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend API error:', error);
      return NextResponse.json({ message: 'Error sending email', error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Email sent successfully!', data });

  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
