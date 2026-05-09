import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
const ADMIN_EMAIL = Deno.env.get('ADMIN_EMAIL') || 'admin@tiyltd.com'

serve(async (req) => {
  const { record, old_record, type } = await req.json()

  // Handle INSERT: New payment submission
  if (type === 'INSERT') {
    // 1. Send Admin Notification
    await sendEmail({
      to: ADMIN_EMAIL,
      subject: 'New payment confirmation from TIY LTD Forex Mastery website',
      html: `
        <h1>New Payment Received</h1>
        <p><strong>Customer:</strong> ${record.full_name}</p>
        <p><strong>Email:</strong> ${record.email}</p>
        <p><strong>Method:</strong> ${record.payment_method}</p>
        <p><strong>Transaction ID:</strong> ${record.transaction_id}</p>
        <p>Please log in to the admin dashboard to verify.</p>
      `
    })

    // 2. Send Customer Confirmation
    await sendEmail({
      to: record.email,
      subject: 'Payment Received – TIY LTD Forex Mastery',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #2563eb;">Thank you for your payment confirmation!</h2>
          <p>Hello ${record.full_name},</p>
          <p>We have received your payment details for the TIY LTD Forex Mastery Private Channel.</p>
          <p><strong>Status:</strong> Under Verification</p>
          <p>We are verifying your payment now. Once confirmed, your private channel access link will be sent to this email address.</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="font-size: 12px; color: #64748b;">© 2024 TIY LTD Forex Mastery. All rights reserved.</p>
        </div>
      `
    })
  }

  // Handle UPDATE: Payment verified
  if (type === 'UPDATE' && record.status === 'verified' && old_record.status !== 'verified') {
    await sendEmail({
      to: record.email,
      subject: 'Welcome to TIY LTD Forex Mastery - Payment Confirmed',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #10b981;">Your Payment Has Been Verified!</h2>
          <p>Hello ${record.full_name},</p>
          <p>Welcome to TIY LTD Forex Mastery. Your payment has been successfully confirmed.</p>
          <p>You can now join our exclusive private channel using the link below:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://t.me/your_private_channel_link" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">JOIN PRIVATE CHANNEL</a>
          </div>
          <p>If you have any questions, feel free to contact our support team.</p>
          <p>Happy Trading!</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="font-size: 12px; color: #64748b;">© 2024 TIY LTD Forex Mastery. All rights reserved.</p>
        </div>
      `
    })
  }

  return new Response(JSON.stringify({ success: true }), { headers: { "Content-Type": "application/json" } })
})

async function sendEmail({ to, subject, html }: { to: string, subject: string, html: string }) {
  if (!RESEND_API_KEY) {
    console.error('RESEND_API_KEY not set')
    return
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${RESEND_API_KEY}`
    },
    body: JSON.stringify({
      from: 'TIY LTD Forex Mastery <noreply@tiyltd.com>',
      to,
      subject,
      html
    })
  })

  return await res.json()
}