import { NextRequest, NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, title, message, website } = body;

    // Honeypot check - if 'website' field is filled, it's likely a bot
    if (website) {
      // Silently return success without sending email
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // Validate required fields
    if (!name || !email || !company || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Email configuration
    const toEmail = process.env.CONTACT_TO_EMAIL || "hr@enterprisebusinessdata.com";
    const fromEmail = process.env.SENDGRID_FROM_EMAIL || "no-reply@enterprisebusinessdata.com";

    // Construct email
    const emailContent = {
      to: toEmail,
      from: fromEmail,
      replyTo: email,
      subject: `New Contact Form Submission — ${company}`,
      text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Company: ${company}
Title: ${title || "Not provided"}

Message:
${message}

---
This message was sent from the Enterprise Business Data contact form.
      `.trim(),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2e066d;">New Contact Form Submission</h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p style="margin: 10px 0;"><strong>Company:</strong> ${company}</p>
            <p style="margin: 10px 0;"><strong>Title:</strong> ${title || "Not provided"}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Message:</strong></p>
            <div style="background-color: #ffffff; padding: 15px; border-left: 4px solid #2e066d; border-radius: 4px;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
          
          <p style="color: #666; font-size: 12px;">
            This message was sent from the Enterprise Business Data contact form.
          </p>
        </div>
      `,
    };

    // Send email
    await sgMail.send(emailContent);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("SendGrid error:", error);
    return NextResponse.json(
      { error: "Email failed to send" },
      { status: 500 }
    );
  }
}
