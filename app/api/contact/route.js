// import { NextResponse } from 'next/server';
// import nodemailer from 'nodemailer';

// export async function POST(request) {
//   try {
//     const body = await request.json();
//     const { firstname, lastname, emailaddress, phonenumber, message } = body;

//     console.log('Received contact form submission:', {
//       firstname,
//       lastname,
//       emailaddress,
//       phonenumber,
//       messageLength: message?.length
//     });

//     // Validate required fields
//     if (!firstname || !lastname || !emailaddress || !message) {
//       console.error('Missing required fields');
//       return NextResponse.json(
//         { 
//           status: 'Error', 
//           message: 'Missing required fields' 
//         },
//         { status: 400 }
//       );
//     }

//     // Check if environment variables are set
//     if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
//       console.error('Email credentials not configured');
//       return NextResponse.json(
//         { 
//           status: 'Error', 
//           message: 'Email service not configured' 
//         },
//         { status: 500 }
//       );
//     }

//     // Create transporter
//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//         user: process.env.GMAIL_USER,
//         pass: process.env.GMAIL_PASS,
//       },
//     });

//     // Verify transporter configuration
//     try {
//       await transporter.verify();
//       console.log('Email transporter verified successfully');
//     } catch (verifyError) {
//       console.error('Email transporter verification failed:', verifyError);
//       return NextResponse.json(
//         { 
//           status: 'Error', 
//           message: 'Email service configuration error' 
//         },
//         { status: 500 }
//       );
//     }

//     // Email content
//     const mailOptions = {
//       from: process.env.GMAIL_USER,
//       to: 'shashinjain81@gmail.com', // Change this to your receiving email
//       replyTo: emailaddress,
//       subject: `New Contact Form Submission from ${firstname} ${lastname}`,
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//           <h2 style="color: #333; border-bottom: 2px solid #F71735; padding-bottom: 10px;">
//             New Contact Form Submission
//           </h2>
          
//           <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
//             <h3 style="color: #555; margin-top: 0;">Contact Information:</h3>
            
//             <table style="width: 100%; border-collapse: collapse;">
//               <tr>
//                 <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 120px; font-weight: bold;">Name:</td>
//                 <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${firstname} ${lastname}</td>
//               </tr>
//               <tr>
//                 <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
//                 <td style="padding: 8px 0; border-bottom: 1px solid #eee;">
//                   <a href="mailto:${emailaddress}" style="color: #F71735; text-decoration: none;">${emailaddress}</a>
//                 </td>
//               </tr>
//               <tr>
//                 <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Phone:</td>
//                 <td style="padding: 8px 0; border-bottom: 1px solid #eee;">
//                   <a href="tel:${phonenumber}" style="color: #F71735; text-decoration: none;">${phonenumber || 'Not provided'}</a>
//                 </td>
//               </tr>
//             </table>
//           </div>

//           <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
//             <h3 style="color: #555; margin-top: 0;">Message:</h3>
//             <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${message}</p>
//           </div>

//           <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
//             <p style="color: #666; font-size: 12px;">
//               This email was sent from the contact form on i11labs.com
//             </p>
//           </div>
//         </div>
//       `,
//       text: `
// New Contact Form Submission

// Contact Information:
// Name: ${firstname} ${lastname}
// Email: ${emailaddress}
// Phone: ${phonenumber || 'Not provided'}

// Message:
// ${message}

// ---
// Sent from i11labs.com contact form
//       `,
//     };

//     // Send email
//     console.log('Attempting to send email...');
//     const emailResult = await transporter.sendMail(mailOptions);
//     console.log('Email sent successfully:', emailResult.messageId);

//     return NextResponse.json(
//       { 
//         status: 'Ok', 
//         message: 'Email sent successfully',
//         messageId: emailResult.messageId
//       },
//       { status: 200 }
//     );

//   } catch (error) {
//     console.error('Email sending error:', error);
    
//     return NextResponse.json(
//       { 
//         status: 'Error', 
//         message: 'Failed to send email: ' + error.message 
//       },
//       { status: 500 }
//     );
//   }
// }

// // Handle OPTIONS request for CORS
// export async function OPTIONS() {
//   return new NextResponse(null, {
//     status: 200,
//     headers: {
//       'Access-Control-Allow-Origin': '*',
//       'Access-Control-Allow-Methods': 'POST, OPTIONS',
//       'Access-Control-Allow-Headers': 'Content-Type',
//     },
//   });
// }



import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  let emailResult;
  
  try {
    const body = await request.json();
    const { firstname, lastname, emailaddress, phonenumber, message } = body;

    console.log('=== DEVELOPMENT CONTACT FORM ===');
    console.log('Environment:', process.env.NODE_ENV);
    console.log('Form data:', { firstname, lastname, emailaddress, phonenumber, messageLength: message?.length });

    // Validate required fields
    if (!firstname || !lastname || !emailaddress || !message) {
      console.error('❌ Missing required fields');
      return NextResponse.json(
        { 
          status: 'Error', 
          message: 'All fields are required' 
        },
        { status: 400 }
      );
    }

    // Check environment variables
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      console.error('❌ Email credentials not configured in environment variables');
      console.log('GMAIL_USER:', process.env.GMAIL_USER ? 'Set' : 'Not set');
      console.log('GMAIL_PASS:', process.env.GMAIL_PASS ? 'Set' : 'Not set');
      
      return NextResponse.json(
        { 
          status: 'Error', 
          message: 'Development: Email credentials not configured. Check .env.local file.' 
        },
        { status: 500 }
      );
    }

    // Development-specific email settings
    const isDevelopment = process.env.NODE_ENV === 'development';
    const recipientEmail = isDevelopment 
      ? (process.env.DEV_EMAIL_RECIPIENT || process.env.GMAIL_USER) // Use dev recipient or fallback to GMAIL_USER
      : 'shashinjain81@gmail.com'; // Production email

    console.log('📧 Email recipient:', recipientEmail);
    console.log('🔧 Development mode:', isDevelopment);

    // Create email transporter with development-friendly settings
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // Use TLS
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
      // Development-specific settings
      debug: isDevelopment, // Enable debug output
      logger: isDevelopment, // Enable logger
      tls: {
        rejectUnauthorized: false // Allow self-signed certificates in development
      }
    });

    // Verify transporter configuration
    try {
      console.log('🔍 Verifying SMTP connection...');
      await transporter.verify();
      console.log('✅ SMTP connection verified successfully');
    } catch (verifyError) {
      console.error('❌ SMTP verification failed:', verifyError);
      
      return NextResponse.json(
        { 
          status: 'Error', 
          message: `Development: SMTP connection failed - ${verifyError.message}` 
        },
        { status: 503 }
      );
    }

    // Enhanced email content with development info
    const emailSubject = isDevelopment 
      ? `[DEV] New Contact: ${firstname} ${lastname}` 
      : `New Contact: ${firstname} ${lastname}`;

    const mailOptions = {
      from: `"i11Labs Dev" <${process.env.GMAIL_USER}>`,
      to: recipientEmail,
      replyTo: emailaddress,
      subject: emailSubject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #F71735; border-bottom: 2px solid #F71735; padding-bottom: 10px;">
            ${isDevelopment ? '🚧 DEVELOPMENT - ' : ''}New Contact Form Submission
          </h2>
          
          ${isDevelopment ? `
          <div style="background: #fff3cd; color: #856404; padding: 12px; border-radius: 4px; margin-bottom: 16px; border: 1px solid #ffeaa7;">
            <strong>⚠️ DEVELOPMENT MODE</strong> - This is a test email from the development server.
          </div>
          ` : ''}
          
          <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 16px 0;">
            <h3 style="color: #333; margin-top: 0;">Contact Information</h3>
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
                  ${phonenumber || 'Not provided'}
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Environment:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">
                  <strong>${process.env.NODE_ENV}</strong>
                </td>
              </tr>
            </table>
          </div>

          <div style="background: #f0f8ff; padding: 20px; border-radius: 8px;">
            <h3 style="color: #333; margin-top: 0;">Message</h3>
            <p style="color: #333; line-height: 1.6; white-space: pre-wrap; margin: 0;">${message}</p>
          </div>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
            <p style="color: #666; font-size: 12px;">
              This email was sent from the ${isDevelopment ? 'DEVELOPMENT ' : ''}contact form on i11labs.com
              <br>Timestamp: ${new Date().toLocaleString()}
            </p>
          </div>
        </div>
      `,
      text: `
${isDevelopment ? 'DEVELOPMENT MODE - ' : ''}New Contact Form Submission

Contact Information:
Name: ${firstname} ${lastname}
Email: ${emailaddress}
Phone: ${phonenumber || 'Not provided'}
Environment: ${process.env.NODE_ENV}

Message:
${message}

---
Sent from ${isDevelopment ? 'DEVELOPMENT ' : ''}i11labs.com contact form
Timestamp: ${new Date().toLocaleString()}
      `
    };

    // Send email
    console.log('📤 Attempting to send email...');
    emailResult = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully!');
    console.log('📨 Message ID:', emailResult.messageId);
    console.log('👤 Recipient:', recipientEmail);
    console.log('✅ Response:', emailResult.response);

    return NextResponse.json(
      { 
        status: 'Ok', 
        message: 'Development: Message sent successfully! Check your email and console for details.',
        details: isDevelopment ? {
          messageId: emailResult.messageId,
          recipient: recipientEmail,
          environment: process.env.NODE_ENV
        } : undefined
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('❌ Email sending failed:');
    console.error('Error name:', error.name);
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    console.error('Full error:', error);
    
    // Development-specific error details
    let userMessage = 'Failed to send message. Please try again.';
    let errorDetails = null;
    
    if (process.env.NODE_ENV === 'development') {
      userMessage = `Development Error: ${error.message}`;
      errorDetails = {
        code: error.code,
        name: error.name,
        stack: error.stack
      };
    } else if (error.code === 'EAUTH') {
      userMessage = 'Email authentication failed. Please contact support.';
    } else if (error.code === 'ECONNECTION') {
      userMessage = 'Connection error. Please check your internet connection.';
    }
    
    return NextResponse.json(
      { 
        status: 'Error', 
        message: userMessage,
        details: errorDetails
      },
      { status: 500 }
    );
  }
}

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