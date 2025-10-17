import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstname, lastname, emailaddress, phonenumber, message } = body;

    console.log('Received contact form submission:', {
      firstname,
      lastname,
      emailaddress,
      phonenumber,
      messageLength: message?.length
    });

    // Validate required fields
    if (!firstname || !lastname || !emailaddress || !message) {
      console.error('Missing required fields');
      return NextResponse.json(
        { 
          status: 'Error', 
          message: 'Missing required fields' 
        },
        { status: 400 }
      );
    }

    // Check if environment variables are set
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      console.error('Email credentials not configured');
      return NextResponse.json(
        { 
          status: 'Error', 
          message: 'Email service not configured' 
        },
        { status: 500 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Verify transporter configuration
    try {
      await transporter.verify();
      console.log('Email transporter verified successfully');
    } catch (verifyError) {
      console.error('Email transporter verification failed:', verifyError);
      return NextResponse.json(
        { 
          status: 'Error', 
          message: 'Email service configuration error' 
        },
        { status: 500 }
      );
    }

    // Email content
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: 'shashinjain81@gmail.com', // Change this to your receiving email
      replyTo: emailaddress,
      subject: `New Contact Form Submission from ${firstname} ${lastname}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #F71735; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #555; margin-top: 0;">Contact Information:</h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 120px; font-weight: bold;">Name:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${firstname} ${lastname}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">
                  <a href="mailto:${emailaddress}" style="color: #F71735; text-decoration: none;">${emailaddress}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Phone:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">
                  <a href="tel:${phonenumber}" style="color: #F71735; text-decoration: none;">${phonenumber || 'Not provided'}</a>
                </td>
              </tr>
            </table>
          </div>

          <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #555; margin-top: 0;">Message:</h3>
            <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
            <p style="color: #666; font-size: 12px;">
              This email was sent from the contact form on i11labs.com
            </p>
          </div>
        </div>
      `,
      text: `
New Contact Form Submission

Contact Information:
Name: ${firstname} ${lastname}
Email: ${emailaddress}
Phone: ${phonenumber || 'Not provided'}

Message:
${message}

---
Sent from i11labs.com contact form
      `,
    };

    // Send email
    console.log('Attempting to send email...');
    const emailResult = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', emailResult.messageId);

    return NextResponse.json(
      { 
        status: 'Ok', 
        message: 'Email sent successfully',
        messageId: emailResult.messageId
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Email sending error:', error);
    
    return NextResponse.json(
      { 
        status: 'Error', 
        message: 'Failed to send email: ' + error.message 
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}