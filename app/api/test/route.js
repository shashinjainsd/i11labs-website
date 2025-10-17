import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'Development Test',
    environment: process.env.NODE_ENV,
    gmailUser: process.env.GMAIL_USER ? '✅ Configured' : '❌ Missing',
    gmailPass: process.env.GMAIL_PASS ? '✅ Configured' : '❌ Missing',
    devRecipient: process.env.DEV_EMAIL_RECIPIENT || 'Not set (using GMAIL_USER)',
    serverTime: new Date().toISOString()
  });
}